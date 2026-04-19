import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import os from "os";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Check if we're in development mode
const isDevServer = process.env.NODE_ENV !== "production";

// Environment variable overrides
const config = {
  enableHealthCheck: process.env.ENABLE_HEALTH_CHECK === "true",
};

// Vite plugin that replaces the webpack health check plugin
function viteHealthPlugin() {
  const status = {
    state: "idle",
    errors: [],
    warnings: [],
    lastCompileTime: null,
    lastSuccessTime: null,
    compileDuration: 0,
    totalCompiles: 0,
    firstCompileTime: null,
  };

  function getStatus() {
    return {
      ...status,
      isHealthy: status.state === "success",
      errorCount: status.errors.length,
      warningCount: status.warnings.length,
      hasCompiled: status.totalCompiles > 0,
    };
  }

  function getSimpleStatus() {
    return {
      state: status.state,
      isHealthy: status.state === "success",
      errorCount: status.errors.length,
      warningCount: status.warnings.length,
    };
  }

  const SERVER_START_TIME = Date.now();

  function formatBytes(bytes) {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  }

  function formatDuration(ms) {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    if (hours > 0) return `${hours}h ${minutes % 60}m ${seconds % 60}s`;
    if (minutes > 0) return `${minutes}m ${seconds % 60}s`;
    return `${seconds}s`;
  }

  return {
    name: "vite-health-plugin",
    buildStart() {
      const now = Date.now();
      status.state = "compiling";
      status.lastCompileTime = now;
      if (!status.firstCompileTime) status.firstCompileTime = now;
    },
    buildEnd(err) {
      status.totalCompiles++;
      status.compileDuration = Date.now() - status.lastCompileTime;
      if (err) {
        status.state = "failed";
        status.errors = [{ message: err.message, stack: err.stack }];
      } else {
        status.state = "success";
        status.lastSuccessTime = Date.now();
        status.errors = [];
        status.warnings = [];
      }
    },
    configureServer(server) {
      // Mark as success once Vite's initial build is ready
      server.httpServer?.once("listening", () => {
        if (status.state !== "success") {
          status.state = "success";
          status.lastSuccessTime = Date.now();
          status.totalCompiles++;
        }
      });

      // Track HMR recompile events
      server.watcher.on("change", () => {
        const now = Date.now();
        if (status.state !== "compiling") {
          status.state = "compiling";
          status.lastCompileTime = now;
          if (!status.firstCompileTime) status.firstCompileTime = now;
        }
      });

      server.middlewares.use("/health/simple", (req, res, next) => {
        if (req.method !== "GET") return next();
        const s = getSimpleStatus();
        res.setHeader("Content-Type", "text/plain");
        if (s.state === "success") { res.statusCode = 200; res.end("OK"); }
        else if (s.state === "compiling") { res.statusCode = 200; res.end("COMPILING"); }
        else if (s.state === "idle") { res.statusCode = 200; res.end("IDLE"); }
        else { res.statusCode = 503; res.end("ERROR"); }
      });

      server.middlewares.use("/health/ready", (req, res, next) => {
        if (req.method !== "GET") return next();
        const s = getSimpleStatus();
        res.setHeader("Content-Type", "application/json");
        if (s.state === "success") {
          res.statusCode = 200;
          res.end(JSON.stringify({ ready: true, state: s.state }));
        } else {
          res.statusCode = 503;
          res.end(JSON.stringify({ ready: false, state: s.state, reason: s.state === "compiling" ? "Compilation in progress" : "Compilation failed" }));
        }
      });

      server.middlewares.use("/health/live", (req, res, next) => {
        if (req.method !== "GET") return next();
        res.setHeader("Content-Type", "application/json");
        res.statusCode = 200;
        res.end(JSON.stringify({ alive: true, timestamp: new Date().toISOString() }));
      });

      server.middlewares.use("/health/errors", (req, res, next) => {
        if (req.method !== "GET") return next();
        const s = getStatus();
        res.setHeader("Content-Type", "application/json");
        res.statusCode = 200;
        res.end(JSON.stringify({ errorCount: s.errorCount, warningCount: s.warningCount, errors: s.errors, warnings: s.warnings, state: s.state }));
      });

      server.middlewares.use("/health/stats", (req, res, next) => {
        if (req.method !== "GET") return next();
        const s = getStatus();
        const uptime = Date.now() - SERVER_START_TIME;
        res.setHeader("Content-Type", "application/json");
        res.statusCode = 200;
        res.end(JSON.stringify({
          totalCompiles: s.totalCompiles,
          averageCompileTime: s.totalCompiles > 0 ? `${Math.round(uptime / s.totalCompiles)}ms` : null,
          lastCompileDuration: s.compileDuration ? `${s.compileDuration}ms` : null,
          firstCompileTime: s.firstCompileTime ? new Date(s.firstCompileTime).toISOString() : null,
          serverUptime: formatDuration(uptime),
        }));
      });

      server.middlewares.use("/health", (req, res, next) => {
        if (req.method !== "GET") return next();
        const s = getStatus();
        const uptime = Date.now() - SERVER_START_TIME;
        const memUsage = process.memoryUsage();
        res.setHeader("Content-Type", "application/json");
        res.statusCode = 200;
        res.end(JSON.stringify({
          status: s.isHealthy ? "healthy" : "unhealthy",
          timestamp: new Date().toISOString(),
          uptime: { seconds: Math.floor(uptime / 1000), formatted: formatDuration(uptime) },
          vite: {
            state: s.state,
            isHealthy: s.isHealthy,
            hasCompiled: s.hasCompiled,
            errors: s.errorCount,
            warnings: s.warningCount,
            lastCompileTime: s.lastCompileTime ? new Date(s.lastCompileTime).toISOString() : null,
            lastSuccessTime: s.lastSuccessTime ? new Date(s.lastSuccessTime).toISOString() : null,
            compileDuration: s.compileDuration ? `${s.compileDuration}ms` : null,
            totalCompiles: s.totalCompiles,
            firstCompileTime: s.firstCompileTime ? new Date(s.firstCompileTime).toISOString() : null,
          },
          server: {
            nodeVersion: process.version,
            platform: os.platform(),
            arch: os.arch(),
            cpus: os.cpus().length,
            memory: {
              heapUsed: formatBytes(memUsage.heapUsed),
              heapTotal: formatBytes(memUsage.heapTotal),
              rss: formatBytes(memUsage.rss),
              external: formatBytes(memUsage.external),
            },
            systemMemory: {
              total: formatBytes(os.totalmem()),
              free: formatBytes(os.freemem()),
              used: formatBytes(os.totalmem() - os.freemem()),
            },
          },
          environment: process.env.NODE_ENV || "development",
        }));
      });

      console.log("[Health Check] ✓ Health endpoints ready:");
      console.log("  • GET /health         - Detailed status");
      console.log("  • GET /health/simple  - Simple OK/ERROR");
      console.log("  • GET /health/ready   - Readiness check");
      console.log("  • GET /health/live    - Liveness check");
      console.log("  • GET /health/errors  - Error details");
      console.log("  • GET /health/stats   - Statistics");
    },
  };
}

// Build the plugin list
const plugins = [react()];

if (config.enableHealthCheck) {
  plugins.push(viteHealthPlugin());
}

// Attempt to load visual-edits Vite integration in dev mode
if (isDevServer) {
  try {
    const { withVisualEdits } = await import("@emergentbase/visual-edits/vite");
    plugins.push(withVisualEdits());
  } catch (err) {
    if (err.code === "MODULE_NOT_FOUND" || err.message?.includes("@emergentbase/visual-edits/vite")) {
      console.warn(
        "[visual-edits] @emergentbase/visual-edits Vite plugin not available — visual editing disabled."
      );
    } else {
      throw err;
    }
  }
}

export default defineConfig({
  plugins,
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  server: {
    port: 3000,
    open: false,
  },
});
