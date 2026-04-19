import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Bell, Search, Menu, X } from "lucide-react";
import { currentUser } from "../lib/mockData";

const navLinks = [
  { to: "/feed", label: "Feed" },
  { to: "/hub", label: "Hub" },
  { to: "/pro", label: "Pro" },
  { to: "/university", label: "For Colleges" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isLanding = location.pathname === "/";

  return (
    <header
      className="sticky top-0 z-40 w-full bg-white/85 backdrop-blur-md border-b border-zinc-200"
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link
          to="/"
          className="flex items-baseline gap-1.5 group"
          data-testid="logo-link"
        >
          <span className="font-serif text-2xl tracking-tight text-zinc-900 italic">
            o
          </span>
          <span className="font-serif text-2xl tracking-tight text-zinc-900 -ml-1.5">
            Forge
          </span>
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400 ml-2 pt-1">
            v0.1 · beta
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              data-testid={`nav-${l.label.toLowerCase().replace(/\s/g, "-")}`}
              className={({ isActive }) =>
                `px-3 py-1.5 text-sm font-medium transition-colors rounded-md ${
                  isActive
                    ? "text-zinc-900 bg-zinc-100"
                    : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {isLanding ? (
            <>
              <Link
                to="/feed"
                className="hidden sm:inline-flex text-sm font-medium text-zinc-700 hover:text-zinc-900 px-3 py-1.5 rounded-md hover:bg-zinc-50 transition"
                data-testid="sign-in-link"
              >
                Sign in
              </Link>
              <Link
                to="/feed"
                className="inline-flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-medium px-3.5 py-1.5 rounded-md transition"
                data-testid="get-started-btn"
              >
                Open app
              </Link>
            </>
          ) : (
            <>
              <button
                aria-label="Search"
                className="hidden sm:inline-flex items-center justify-center h-9 w-9 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 rounded-md transition"
                data-testid="navbar-search-btn"
              >
                <Search className="w-4 h-4" />
              </button>
              <button
                aria-label="Notifications"
                className="relative inline-flex items-center justify-center h-9 w-9 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 rounded-md transition"
                data-testid="navbar-notifications-btn"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-emerald-600 rounded-full" />
              </button>
              <Link
                to="/profile"
                className="flex items-center gap-2 pl-1.5 pr-2 py-1 rounded-md hover:bg-zinc-50 transition"
                data-testid="navbar-profile-link"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-7 h-7 rounded-full object-cover border border-zinc-200"
                />
                <span className="hidden md:inline text-sm font-medium text-zinc-800">
                  {currentUser.name.split(" ")[0]}
                </span>
              </Link>
              <Link
                to="/create"
                className="hidden sm:inline-flex items-center bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-3.5 py-1.5 rounded-md transition"
                data-testid="navbar-new-project-btn"
              >
                New project
              </Link>
            </>
          )}
          <button
            className="md:hidden inline-flex items-center justify-center h-9 w-9 text-zinc-700 hover:bg-zinc-50 rounded-md"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            data-testid="mobile-menu-toggle"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-zinc-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-2 py-2.5 text-sm font-medium text-zinc-700 hover:text-zinc-900"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/create"
              onClick={() => setOpen(false)}
              className="mt-2 bg-emerald-600 text-white text-sm font-medium px-3.5 py-2 rounded-md text-center"
            >
              New project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
