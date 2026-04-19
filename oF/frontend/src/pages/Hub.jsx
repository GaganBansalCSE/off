import React, { useState } from "react";
import { BookOpen, Clock, ArrowUpRight } from "lucide-react";
import { blogs } from "../lib/mockData";

const categories = ["All", "Distributed Systems", "Vector Search", "Compilers", "Rust", "Career"];

const Hub = () => {
  const [cat, setCat] = useState("All");
  const featured = blogs.find((b) => b.featured);
  const rest = blogs.filter((b) => !b.featured);
  const filtered = cat === "All" ? rest : rest.filter((b) => b.category === cat);

  return (
    <main className="bg-white min-h-screen" data-testid="hub-page">
      <section className="border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
            The learning hub · 128 articles
          </div>
          <h1 className="font-serif text-5xl md:text-6xl tracking-tight text-zinc-900 leading-[1.02] max-w-3xl">
            Field notes from <em>builders</em>, not bloggers.
          </h1>
          <p className="mt-5 text-lg text-zinc-600 max-w-2xl leading-relaxed">
            System design, compilers, DSA, DevOps, and the unglamorous parts of
            shipping software. Written by students, reviewed for quality.
          </p>
        </div>
      </section>

      {/* Featured */}
      {featured && (
        <section className="border-b border-zinc-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-80 object-cover rounded-md border border-zinc-200 grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="lg:col-span-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-700 mb-4">
                  Featured · {featured.category}
                </div>
                <h2 className="font-serif text-4xl md:text-5xl text-zinc-900 leading-[1.05] tracking-tight">
                  {featured.title}
                </h2>
                <p className="mt-5 text-lg text-zinc-600 leading-relaxed">
                  {featured.excerpt}
                </p>
                <div className="mt-8 flex items-center gap-4 text-sm text-zinc-600 font-mono">
                  <span>{featured.author}</span>
                  <span className="text-zinc-300">·</span>
                  <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {featured.readTime} read</span>
                  <span className="text-zinc-300">·</span>
                  <span>{featured.date}</span>
                </div>
                <button className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-zinc-900 link-underline">
                  <BookOpen className="w-4 h-4" /> Read the essay
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Categories */}
      <section className="border-b border-zinc-200 sticky top-16 bg-white/85 backdrop-blur-md z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 flex-wrap">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              data-testid={`hub-cat-${c.replace(/\s/g, "-")}`}
              className={`px-3 py-1.5 text-sm font-medium rounded-full transition ${
                cat === c
                  ? "bg-zinc-900 text-white"
                  : "bg-white text-zinc-700 border border-zinc-200 hover:border-zinc-900"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((b) => (
            <article
              key={b.id}
              className="group block border border-zinc-200 hover:border-zinc-900 transition-colors rounded-md p-6 bg-white"
              data-testid={`blog-${b.id}`}
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-700 mb-4">
                {b.category}
              </div>
              <h3 className="font-serif text-2xl text-zinc-900 leading-snug group-hover:text-emerald-700 transition-colors">
                {b.title}
              </h3>
              <p className="mt-3 text-sm text-zinc-600 leading-relaxed line-clamp-3">
                {b.excerpt}
              </p>
              <div className="mt-8 pt-5 border-t border-zinc-200 flex items-center justify-between text-xs text-zinc-500 font-mono">
                <div className="flex items-center gap-3">
                  <span>{b.author}</span>
                  <span className="text-zinc-300">·</span>
                  <span>{b.readTime}</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-emerald-700 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </article>
          ))}
        </div>

        {/* Submit callout */}
        <div className="mt-16 border border-dashed border-emerald-300 bg-emerald-50/40 rounded-md p-10 text-center">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-800 mb-3">
            Write for the hub · earn Pro
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-zinc-900 leading-tight max-w-2xl mx-auto">
            Published writers become Pro, automatically.
          </h2>
          <p className="mt-4 text-zinc-700 max-w-xl mx-auto">
            Submit your best writeup. If it ships on the hub, your account is
            upgraded to Pro — forever.
          </p>
          <a
            href="/pro"
            className="mt-6 inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-medium px-5 py-2.5 rounded-md transition"
          >
            Submit a writeup
          </a>
        </div>
      </section>
    </main>
  );
};

export default Hub;
