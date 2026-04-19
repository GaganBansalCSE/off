import React from "react";
import { Link } from "react-router-dom";
import { Github, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-zinc-200 bg-white mt-24" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <Link to="/" className="flex items-baseline gap-0.5">
              <span className="font-serif text-3xl italic text-zinc-900">o</span>
              <span className="font-serif text-3xl text-zinc-900 -ml-1.5">
                Forge
              </span>
            </Link>
            <p className="mt-4 text-sm text-zinc-600 leading-relaxed max-w-sm">
              A collaboration workspace built for engineering students who want
              to ship real, non-trivial projects together. Free forever. Made
              by students, for students.
            </p>
            <div className="mt-6 flex items-center gap-1">
              <a
                href="#"
                aria-label="GitHub"
                className="h-9 w-9 inline-flex items-center justify-center text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 rounded-md transition"
                data-testid="footer-github-link"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="h-9 w-9 inline-flex items-center justify-center text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 rounded-md transition"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="h-9 w-9 inline-flex items-center justify-center text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 rounded-md transition"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
              Product
            </div>
            <ul className="space-y-2.5 text-sm text-zinc-700">
              <li><Link to="/feed" className="hover:text-zinc-900 link-underline">Project feed</Link></li>
              <li><Link to="/create" className="hover:text-zinc-900 link-underline">Create project</Link></li>
              <li><Link to="/hub" className="hover:text-zinc-900 link-underline">Learning hub</Link></li>
              <li><Link to="/pro" className="hover:text-zinc-900 link-underline">Free Pro</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
              For Colleges
            </div>
            <ul className="space-y-2.5 text-sm text-zinc-700">
              <li><Link to="/university" className="hover:text-zinc-900 link-underline">B2B overview</Link></li>
              <li><a href="#" className="hover:text-zinc-900 link-underline">Admin dashboard</a></li>
              <li><a href="#" className="hover:text-zinc-900 link-underline">Case study</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
              Manifesto
            </div>
            <p className="text-sm text-zinc-600 leading-relaxed italic font-serif">
              “No more todo apps. No spam joins. No paywalls. Just serious
              engineering students building serious things, together.”
            </p>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-zinc-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="font-mono text-xs text-zinc-500">
            © 2025 oForge. Made in India.
          </div>
          <div className="flex items-center gap-5 text-xs text-zinc-500">
            <a href="#" className="hover:text-zinc-800">Privacy</a>
            <a href="#" className="hover:text-zinc-800">Terms</a>
            <a href="#" className="hover:text-zinc-800">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
