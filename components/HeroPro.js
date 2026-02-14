"use client";

import Image from "next/image";

const HeroPro = () => {
  return (
    <header className="relative pt-32 pb-20 px-6 overflow-hidden bg-slate-50">
      {/* Background Decor */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
      <div className="absolute -top-[20%] left-[20%] w-[600px] h-[600px] bg-indigo-100/50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold uppercase tracking-wide mb-6">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          Accepting New Cases
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6 leading-[1.1]">
          Your Business Is{" "}
          <span className="inline-block animate-fade-out">Invisible</span>.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-green-600 animate-glow-pulse">
            Let's Put It Back on the Map.
          </span>
        </h1>

        <style jsx>{`
          @keyframes fadeOut {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.3; }
          }

          @keyframes glowPulse {
            0%, 100% {
              filter: drop-shadow(0 0 8px rgba(16, 185, 129, 0.4));
            }
            50% {
              filter: drop-shadow(0 0 20px rgba(16, 185, 129, 0.8)) drop-shadow(0 0 30px rgba(16, 185, 129, 0.4));
            }
          }

          .animate-fade-out {
            animation: fadeOut 3s ease-in-out infinite;
          }

          .animate-glow-pulse {
            animation: glowPulse 3s ease-in-out infinite;
          }
        `}</style>

        <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Google My Business Reinstatement Expert with{" "}
          <span className="text-slate-900 font-semibold">
            500+ recovered profiles
          </span>
          . I navigate the complex Google support system so you don't have to.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#audit-form"
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-xl text-base font-semibold hover:from-emerald-700 hover:to-green-700 transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-2"
          >
            Start Free Assessment
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </a>

          <div className="flex items-center gap-4 px-6 py-4 bg-white border border-slate-200 rounded-xl shadow-sm">
            {/* Stock Image */}
            <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gradient-to-br from-emerald-50 to-green-50 flex items-center justify-center">
              <svg className="w-6 h-6 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <div className="text-xs text-slate-500 font-medium">
                Average Recovery
              </div>
              <div className="text-sm font-bold text-slate-900">5-7 Days</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeroPro;
