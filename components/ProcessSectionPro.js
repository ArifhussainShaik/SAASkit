const ProcessSectionPro = () => {
  return (
    <section id="process" className="py-24 px-6 max-w-6xl mx-auto bg-slate-50">
      <div className="mb-16 md:flex justify-between items-end">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            How I Recover Your Business
          </h2>
          <p className="text-lg text-slate-500">
            Reinstatement isn't luck. It's about presenting the right evidence
            to Google's compliance team in the exact format they require.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Step 1 */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6">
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
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-3">1. Root Cause Analysis</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            I analyze your profile, edits history, and website to find exactly
            why the bot or human reviewer suspended you (Hard vs. Soft
            suspension).
          </p>
        </div>

        {/* Step 2 */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 mb-6">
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
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-3">2. Evidence Compilation</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            I structure your business registration, utility bills, and signage
            photos into a compelling legal-style case file that proves
            legitimacy.
          </p>
        </div>

        {/* Step 3 */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600 mb-6">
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
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-3">3. Appeal & Negotiation</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            I submit the reinstatement request using internal terminology. If
            rejected, I handle the escalation with Google Support until
            verified.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProcessSectionPro;
