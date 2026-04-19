import React, { useState } from "react";
import { Sparkles, Check, ArrowRight, Upload, BookOpen, GitBranch, MessageSquare, BarChart3, Shield } from "lucide-react";
import { toast } from "sonner";

const proBenefits = [
  { icon: GitBranch, title: "Unlimited projects", body: "Create & join without the 2-cap." },
  { icon: MessageSquare, title: "Direct-message owners", body: "Skip proposals. Start conversations faster." },
  { icon: Sparkles, title: "Featured placement", body: "Your projects rise to the top of the feed." },
  { icon: BarChart3, title: "Project analytics", body: "Views, clicks, proposal conversion — all visible." },
  { icon: BookOpen, title: "Early access to new hub essays", body: "First dibs on long-form deep dives." },
  { icon: Shield, title: "Priority support", body: "Real humans, usually in under 6 hours." },
];

const Pro = () => {
  const [title, setTitle] = useState("");
  const [cat, setCat] = useState("Distributed Systems");
  const [body, setBody] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (title.length < 10 || body.length < 200) {
      toast.error("Title ≥ 10 chars, body ≥ 200 chars.");
      return;
    }
    setSubmitted(true);
    toast.success("Submission received. Review within 48h.");
  };

  return (
    <main className="bg-white min-h-screen" data-testid="pro-page">
      {/* Hero */}
      <section className="border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 border border-emerald-300 bg-emerald-50 rounded-full px-3 py-1 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-800">
                The Pro flywheel
              </span>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl tracking-tight text-zinc-900 leading-[1.02]">
              Pro is earned, not <em className="line-through text-zinc-300 not-italic">purchased</em>.
            </h1>
            <p className="mt-6 text-lg text-zinc-600 leading-relaxed max-w-2xl">
              Submit a blog, a deep-dive, a system design writeup, or a project
              case study. If it's good enough to live on the Learning Hub,
              your account is upgraded — forever, free.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-b border-zinc-200 bg-zinc-50/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
            Three steps · no money involved
          </div>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-zinc-900 leading-tight max-w-3xl">
            Contribute once. Benefit forever.
          </h2>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200 rounded-md overflow-hidden">
            {[
              {
                step: "01",
                title: "You write & submit",
                body: "A blog, a writeup, a code walkthrough, or a real project case study.",
              },
              {
                step: "02",
                title: "We review (+ AI)",
                body: "Our editors and an AI layer check for technical accuracy, originality, and depth.",
              },
              {
                step: "03",
                title: "Pro is unlocked",
                body: "Accepted → your account flips to Pro, instantly. Your work lives on the Hub.",
              },
            ].map((s) => (
              <div key={s.step} className="bg-white p-10">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-700">
                  Step {s.step}
                </span>
                <h3 className="mt-5 font-serif text-3xl text-zinc-900 leading-tight">
                  {s.title}
                </h3>
                <p className="mt-3 text-zinc-600 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
                What you unlock
              </div>
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-zinc-900 leading-tight">
                The Pro surface.
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {proBenefits.map((b) => (
              <div key={b.title} className="border border-zinc-200 rounded-md p-6 hover:border-zinc-900 transition">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-md border border-emerald-200 bg-emerald-50 flex items-center justify-center">
                    <b.icon className="w-4 h-4 text-emerald-700" />
                  </div>
                  <Check className="w-4 h-4 text-emerald-600" />
                </div>
                <h3 className="font-serif text-xl text-zinc-900">{b.title}</h3>
                <p className="mt-1.5 text-sm text-zinc-600 leading-relaxed">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submit form */}
      <section className="border-b border-zinc-200 bg-zinc-50/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-3">
            Submit for review
          </div>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-zinc-900 leading-tight">
            Write what you wish existed.
          </h2>
          <p className="mt-4 text-zinc-600 max-w-xl">
            Draft here, or paste from your editor. Markdown supported. We review
            within 48 hours — no ghosting.
          </p>

          {submitted ? (
            <div className="mt-10 p-8 bg-white border border-emerald-200 rounded-md">
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-emerald-600 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-serif text-2xl text-zinc-900">
                    Submitted for review.
                  </div>
                  <p className="mt-2 text-zinc-600">
                    Our editors will email you within 48 hours. If accepted,
                    your account is upgraded to Pro immediately.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-10 space-y-6">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Why Linearizability Is Not What You Think"
                  className="w-full px-4 py-3 font-serif text-xl bg-white border border-zinc-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
                  data-testid="pro-title-input"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
                  Category
                </label>
                <div className="flex gap-1.5 flex-wrap">
                  {["Distributed Systems", "Compilers", "Vector Search", "Rust", "DSA", "DevOps", "Career"].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCat(c)}
                      className={`font-mono text-[11px] px-2.5 py-1 rounded border transition ${
                        cat === c
                          ? "bg-emerald-600 border-emerald-600 text-white"
                          : "bg-white text-zinc-700 border-zinc-200 hover:border-zinc-900"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
                  Body (Markdown)
                </label>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  rows={14}
                  placeholder="## The core idea&#10;&#10;A short paragraph introducing the problem. Then a section per concept. Real code, real diagrams (link via imgur). Aim for 1500-3000 words."
                  className="w-full px-4 py-3 text-sm font-mono bg-white border border-zinc-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition resize-none"
                  data-testid="pro-body-input"
                />
                <div className="font-mono text-[11px] text-zinc-500 mt-1.5">
                  {body.length} chars · min 200
                </div>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-zinc-200">
                <div className="inline-flex items-center gap-2 text-xs text-zinc-500">
                  <Upload className="w-3.5 h-3.5" />
                  Reviewed within 48h · No ghosting
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-5 py-2.5 rounded-md transition"
                  data-testid="pro-submit-btn"
                >
                  Submit for review <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  );
};

export default Pro;
