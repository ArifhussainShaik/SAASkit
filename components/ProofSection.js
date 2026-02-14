const ProofSection = () => {
  const caseStudies = [
    {
      title: "Fletcher Law, NYC",
      description:
        "Hard suspension due to serviced office location. Recovered with proper documentation in 7 days.",
      timeline: "7 Days",
    },
    {
      title: "Front Tech",
      description:
        "Service area business with video verification issues. Successfully escalated and verified.",
      timeline: "24 Hours",
    },
    {
      title: "Erect It Scaffolding Services Ltd",
      description:
        "Licensed service policy violation. Recovered with compliance documentation and fresh account setup.",
      timeline: "7 Days",
    },
    {
      title: "Liquid Liner",
      description:
        "Duplicate profile issue causing quality violation. Merged profiles and reinstated successfully.",
      timeline: "3 Days",
    },
  ];

  return (
    <section id="proof" className="py-24 bg-slate-900 text-white px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            Results Speak Louder
          </h2>
          <p className="text-slate-400 text-lg">
            From "Suspended" to "Verified" in record time. Here are recent wins
            from my 500+ successful cases.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="bg-slate-800/50 border border-slate-700 rounded-3xl p-6 md:p-8 hover:bg-slate-800 transition-colors group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="h-0.5 flex-1 bg-slate-700 group-hover:bg-green-500/50 transition-colors"></div>
                <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">{study.title}</h3>
              <p className="text-slate-400 text-sm mb-4">
                {study.description}
              </p>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-green-400 bg-green-400/10 px-3 py-1 rounded-full">
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>{" "}
                Time: {study.timeline}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProofSection;
