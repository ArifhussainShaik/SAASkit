"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Logo from "@/components/Logo";
import config from "@/config";

const HeaderPro = () => {
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [searchParams]);

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-xl tracking-tight text-slate-900"
        >
          <Logo className="w-8 h-8" />
          {config.appName}
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a
            href="#process"
            className="hover:text-indigo-600 transition-colors"
          >
            Process
          </a>
          <a href="#proof" className="hover:text-indigo-600 transition-colors">
            Success Stories
          </a>
          <a href="#blog" className="hover:text-indigo-600 transition-colors">
            Blog
          </a>
        </div>

        <a
          href="#audit-form"
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-lg shadow-indigo-500/20"
        >
          Start Recovery
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2"
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 shadow-lg">
          <div className="px-6 py-4 space-y-3">
            <a
              href="#process"
              className="block py-2 text-slate-600 hover:text-indigo-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Process
            </a>
            <a
              href="#proof"
              className="block py-2 text-slate-600 hover:text-indigo-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Success Stories
            </a>
            <a
              href="#blog"
              className="block py-2 text-slate-600 hover:text-indigo-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Blog
            </a>
            <a
              href="#audit-form"
              className="block w-full py-2 px-4 bg-indigo-600 text-white text-center rounded-lg hover:bg-indigo-700 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Start Recovery
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default HeaderPro;
