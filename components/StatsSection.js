const StatsSection = () => {
  return (
    <section className="py-12 border-y border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="text-center md:text-left">
          <h3 className="text-3xl font-bold text-slate-900 mb-1">
            500<span className="text-emerald-600">+</span>
          </h3>
          <p className="text-sm font-medium text-slate-500">
            Profiles Recovered
          </p>
        </div>
        <div className="text-center md:text-left">
          <h3 className="text-3xl font-bold text-slate-900 mb-1">
            5<span className="text-emerald-600">+</span> Years
          </h3>
          <p className="text-sm font-medium text-slate-500">
            Specialized Experience
          </p>
        </div>
        <div className="text-center md:text-left">
          <h3 className="text-3xl font-bold text-slate-900 mb-1">98%</h3>
          <p className="text-sm font-medium text-slate-500">Success Rate</p>
        </div>
        <div className="text-center md:text-left">
          <h3 className="text-3xl font-bold text-slate-900 mb-1">Top Rated</h3>
          <p className="text-sm font-medium text-slate-500">
            Upwork & Fiverr Expert
          </p>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
