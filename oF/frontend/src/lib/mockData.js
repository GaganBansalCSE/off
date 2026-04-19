// Mock data for the oForge product demo

export const currentUser = {
  id: "u_001",
  name: "Aarav Mehta",
  handle: "aarav.m",
  college: "IIT Bombay",
  year: "3rd Year",
  branch: "Computer Science",
  bio: "Systems-leaning backend engineer. I like distributed things, Go, and Rust. Currently interested in consensus algorithms and low-latency infra.",
  avatar:
    "https://images.unsplash.com/photo-1544717305-2782549b5136?crop=entropy&cs=srgb&fm=jpg&w=256&q=80",
  skills: ["Go", "Rust", "PostgreSQL", "Kubernetes", "gRPC", "Redis", "System Design"],
  isPro: false,
  projectsCreated: 1,
  projectsJoined: 1,
  github: "github.com/aaravm",
};

export const projects = [
  {
    id: "p_001",
    title: "Distributed KV Store with Raft",
    owner: "Aarav Mehta",
    ownerAvatar:
      "https://images.unsplash.com/photo-1544717305-2782549b5136?crop=entropy&cs=srgb&fm=jpg&w=128&q=80",
    ownerCollege: "IIT Bombay",
    status: "in_progress",
    description:
      "Building a Go-based sharded key-value store with Raft consensus, linearizable reads, and a custom binary wire protocol. We already have the single-node engine; next we need a cluster coordinator and a Python load-test harness.",
    techStack: ["Go", "Raft", "gRPC", "etcd", "LevelDB"],
    rolesOpen: ["Distributed Systems Engineer", "Load-testing / Python"],
    teamSize: 3,
    maxTeam: 5,
    github: "github.com/aaravm/raft-kv",
    featured: true,
    milestones: [
      { title: "Single-node storage engine", done: true },
      { title: "Raft leader election", done: true },
      { title: "Log replication + snapshots", done: false },
      { title: "Sharding layer", done: false },
    ],
    createdAt: "2 days ago",
    proposals: 7,
  },
  {
    id: "p_002",
    title: "WebRTC Low-latency Video Sync",
    owner: "Ishita Rao",
    ownerAvatar:
      "https://images.unsplash.com/photo-1529068755536-a5ade0dcb4e8?crop=entropy&cs=srgb&fm=jpg&w=128&q=80",
    ownerCollege: "BITS Pilani",
    status: "idea",
    description:
      "A browser-native watch-party layer with frame-accurate sync across peers using WebRTC data channels. Looking for someone who has touched the WebRTC stack or DSP.",
    techStack: ["TypeScript", "WebRTC", "Rust (WASM)", "React"],
    rolesOpen: ["WebRTC Engineer", "Frontend (React + Canvas)"],
    teamSize: 1,
    maxTeam: 3,
    github: null,
    featured: false,
    milestones: [
      { title: "Spec + latency budget", done: true },
      { title: "Peer mesh signaling", done: false },
      { title: "Frame-accurate clock sync", done: false },
    ],
    createdAt: "5 hours ago",
    proposals: 2,
  },
  {
    id: "p_003",
    title: "Self-hosted OpenTelemetry Collector (Rust)",
    owner: "Rohan Singh",
    ownerAvatar:
      "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?crop=entropy&cs=srgb&fm=jpg&w=128&q=80",
    ownerCollege: "NIT Trichy",
    status: "in_progress",
    description:
      "Rewriting a minimal OTel collector in Rust with pluggable exporters (Prom, Jaeger, Loki). Focus on zero-copy parsing and back-pressure-aware batching.",
    techStack: ["Rust", "Tokio", "OpenTelemetry", "Prometheus"],
    rolesOpen: ["Rust Systems Engineer"],
    teamSize: 2,
    maxTeam: 4,
    github: "github.com/rohan/otel-rs",
    featured: false,
    milestones: [
      { title: "OTLP gRPC receiver", done: true },
      { title: "Prom exporter", done: true },
      { title: "Back-pressure & batching", done: false },
    ],
    createdAt: "1 week ago",
    proposals: 4,
  },
  {
    id: "p_004",
    title: "Compiler for a Typed-Lisp on LLVM",
    owner: "Meera Iyer",
    ownerAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=srgb&fm=jpg&w=128&q=80",
    ownerCollege: "IIIT Hyderabad",
    status: "idea",
    description:
      "Small statically-typed Lisp dialect with Hindley–Milner inference, algebraic data types, and pattern matching. Backend targets LLVM IR.",
    techStack: ["OCaml", "LLVM", "Type Theory"],
    rolesOpen: ["Type System Co-designer", "LLVM IR / Codegen"],
    teamSize: 1,
    maxTeam: 3,
    github: null,
    featured: true,
    milestones: [
      { title: "Lexer + parser", done: true },
      { title: "Type inference core", done: false },
      { title: "LLVM codegen", done: false },
    ],
    createdAt: "3 days ago",
    proposals: 5,
  },
  {
    id: "p_005",
    title: "Vector DB for On-device RAG (C++/Metal)",
    owner: "Kabir Shah",
    ownerAvatar:
      "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?crop=entropy&cs=srgb&fm=jpg&w=128&q=80",
    ownerCollege: "IIT Delhi",
    status: "in_progress",
    description:
      "HNSW-based vector index with quantized vectors, targeting Apple Silicon Metal for mobile RAG. Already have a scalar search baseline.",
    techStack: ["C++", "Metal", "HNSW", "SIMD"],
    rolesOpen: ["C++ Engineer", "ML / Quantization"],
    teamSize: 2,
    maxTeam: 4,
    github: "github.com/kabir/mvdb",
    featured: false,
    milestones: [
      { title: "Scalar HNSW index", done: true },
      { title: "8-bit quantization", done: false },
      { title: "Metal kernels", done: false },
    ],
    createdAt: "4 days ago",
    proposals: 3,
  },
  {
    id: "p_006",
    title: "Static Site CMS for Markdown-first Blogs",
    owner: "Priya Nair",
    ownerAvatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=srgb&fm=jpg&w=128&q=80",
    ownerCollege: "VIT Vellore",
    status: "completed",
    description:
      "Finished. A git-backed CMS that compiles markdown into a static SSG with RSS and search. Open to maintainers who want to keep shipping.",
    techStack: ["TypeScript", "Vite", "MDX", "Cloudflare Workers"],
    rolesOpen: [],
    teamSize: 4,
    maxTeam: 4,
    github: "github.com/priya/penink",
    featured: false,
    milestones: [
      { title: "MDX compile pipeline", done: true },
      { title: "Incremental builds", done: true },
      { title: "Launch v1", done: true },
    ],
    createdAt: "3 weeks ago",
    proposals: 12,
  },
];

export const proposals = [
  {
    id: "pr_001",
    projectId: "p_001",
    projectTitle: "Distributed KV Store with Raft",
    applicant: "Siddharth Kapoor",
    applicantAvatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=srgb&fm=jpg&w=128&q=80",
    college: "IIT Kanpur",
    year: "4th Year",
    skills: ["Go", "Distributed Systems", "gRPC"],
    message:
      "I shipped a small Paxos implementation last semester as part of a course project and wrote a blog on linearizable reads. I'd love to own the snapshot + log compaction layer.",
    status: "pending",
    submittedAt: "2h ago",
  },
  {
    id: "pr_002",
    projectId: "p_001",
    projectTitle: "Distributed KV Store with Raft",
    applicant: "Neha Verma",
    applicantAvatar:
      "https://images.unsplash.com/photo-1554151228-14d9def656e4?crop=entropy&cs=srgb&fm=jpg&w=128&q=80",
    college: "DTU Delhi",
    year: "3rd Year",
    skills: ["Python", "Benchmarking", "Go"],
    message:
      "Happy to own the load-test harness. I've used wrk2 and k6 for HTTP; comfortable writing a custom gRPC benchmark. Can also help with metrics dashboards.",
    status: "pending",
    submittedAt: "6h ago",
  },
  {
    id: "pr_003",
    projectId: "p_001",
    projectTitle: "Distributed KV Store with Raft",
    applicant: "Arjun Bhatia",
    applicantAvatar:
      "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?crop=entropy&cs=srgb&fm=jpg&w=128&q=80",
    college: "IIIT Bangalore",
    year: "2nd Year",
    skills: ["C++", "Networking"],
    message:
      "Interested in learning Go through this. Haven't shipped distributed systems code yet but read the Raft paper twice.",
    status: "pending",
    submittedAt: "1d ago",
  },
];

export const blogs = [
  {
    id: "b_001",
    title: "Why Linearizability Is Not What You Think",
    excerpt:
      "A careful walk through quorum reads, read index, and the real-world gap between linearizable and serializable guarantees — with diagrams.",
    author: "Aarav Mehta",
    readTime: "11 min",
    category: "Distributed Systems",
    date: "Nov 28, 2025",
    featured: true,
    image:
      "https://images.pexels.com/photos/3137072/pexels-photo-3137072.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    id: "b_002",
    title: "A Minimal HNSW From Scratch in 300 Lines of C++",
    excerpt:
      "The core graph construction, layer sampling, and a careful look at the hyperparameters that actually matter.",
    author: "Kabir Shah",
    readTime: "18 min",
    category: "Vector Search",
    date: "Nov 24, 2025",
    featured: false,
  },
  {
    id: "b_003",
    title: "Type Inference: The Two-Phase Algorithm W",
    excerpt:
      "Implementing Hindley–Milner without tears. Constraint generation, unification, and the let-generalization trap.",
    author: "Meera Iyer",
    readTime: "22 min",
    category: "Compilers",
    date: "Nov 21, 2025",
    featured: false,
  },
  {
    id: "b_004",
    title: "Back-pressure in Tokio: A Practical Field Guide",
    excerpt:
      "Bounded channels, semaphores, and shutdown. How to design a pipeline that doesn't melt under load.",
    author: "Rohan Singh",
    readTime: "9 min",
    category: "Rust",
    date: "Nov 17, 2025",
    featured: false,
  },
  {
    id: "b_005",
    title: "A Reading List for Modern Systems Engineers",
    excerpt:
      "Papers, blogs, and books I wish I had read in second year. Sorted by difficulty and time commitment.",
    author: "Priya Nair",
    readTime: "6 min",
    category: "Career",
    date: "Nov 12, 2025",
    featured: false,
  },
  {
    id: "b_006",
    title: "Writing Your First LLVM IR Pass",
    excerpt:
      "Set up, build, and test a toy dead-code elimination pass. Toolchain details that the docs skip over.",
    author: "Meera Iyer",
    readTime: "14 min",
    category: "Compilers",
    date: "Nov 05, 2025",
    featured: false,
  },
];

export const kanbanColumns = [
  {
    id: "todo",
    title: "Backlog",
    cards: [
      { id: "t1", title: "Snapshot-based log compaction", assignee: "Aarav", tag: "storage" },
      { id: "t2", title: "Quorum read implementation", assignee: "Siddharth", tag: "consensus" },
      { id: "t3", title: "gRPC benchmark scenarios", assignee: "Neha", tag: "testing" },
    ],
  },
  {
    id: "progress",
    title: "In progress",
    cards: [
      { id: "t4", title: "Leader election timing fixes", assignee: "Aarav", tag: "consensus" },
      { id: "t5", title: "Wire protocol v2", assignee: "Siddharth", tag: "proto" },
    ],
  },
  {
    id: "review",
    title: "Review",
    cards: [
      { id: "t6", title: "AppendEntries batching", assignee: "Aarav", tag: "consensus" },
    ],
  },
  {
    id: "done",
    title: "Done",
    cards: [
      { id: "t7", title: "Storage engine MVP", assignee: "Aarav", tag: "storage" },
      { id: "t8", title: "Initial cluster bootstrap", assignee: "Aarav", tag: "infra" },
    ],
  },
];

export const chatMessages = [
  {
    id: "m1",
    author: "Aarav Mehta",
    role: "owner",
    avatar:
      "https://images.unsplash.com/photo-1544717305-2782549b5136?crop=entropy&cs=srgb&fm=jpg&w=128&q=80",
    time: "10:42",
    text: "Pushed the new leader-election branch. CI passes but one flaky test on snapshots — can someone take a look?",
  },
  {
    id: "m2",
    author: "Siddharth Kapoor",
    role: "member",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=srgb&fm=jpg&w=128&q=80",
    time: "10:45",
    text: "Looking. I think the snapshot test assumes a clean tmp dir — race in CI.",
  },
  {
    id: "m3",
    author: "Neha Verma",
    role: "member",
    avatar:
      "https://images.unsplash.com/photo-1554151228-14d9def656e4?crop=entropy&cs=srgb&fm=jpg&w=128&q=80",
    time: "10:51",
    text: "Got the k6 scripts running against 3 nodes. p99 is 18ms at 8k rps, no leader churn. Report in the repo.",
  },
  {
    id: "m4",
    author: "Aarav Mehta",
    role: "owner",
    avatar:
      "https://images.unsplash.com/photo-1544717305-2782549b5136?crop=entropy&cs=srgb&fm=jpg&w=128&q=80",
    time: "10:52",
    text: "Beautiful. Let's set milestone 3 target for Dec 20.",
  },
];

export const universityStats = {
  name: "VIT Vellore — CS Batch 2025",
  students: 80,
  teamsFormed: 18,
  activeProjects: 22,
  completed: 4,
  participation: 92,
  topProjects: [
    { title: "Campus Mesh Network (LoRa)", members: 4, progress: 62 },
    { title: "Real-time Traffic Classifier", members: 3, progress: 48 },
    { title: "Privacy-first Chat (Signal-like)", members: 5, progress: 71 },
    { title: "Edge Inference for Farm Drones", members: 4, progress: 35 },
    { title: "Type-safe SQL Builder (TS)", members: 3, progress: 80 },
  ],
};

export function statusLabel(status) {
  if (status === "idea") return "Idea";
  if (status === "in_progress") return "In progress";
  if (status === "completed") return "Completed";
  return status;
}

export function statusClasses(status) {
  if (status === "idea")
    return "bg-blue-50 text-blue-700 border-blue-200";
  if (status === "in_progress")
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (status === "completed")
    return "bg-zinc-100 text-zinc-700 border-zinc-200";
  return "bg-zinc-50 text-zinc-700 border-zinc-200";
}
