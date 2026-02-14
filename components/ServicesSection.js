const services = [
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
    title: "GMB Suspension Recovery",
    description:
      "Our primary service. We handle all types of suspensions including policy violations, verification issues, and complex cases. We've recovered 500+ profiles with a proven track record.",
    features: [
      "Policy violation removals",
      "Hard suspension appeals",
      "Account reinstatement",
      "Expert escalation with Google",
    ],
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
        />
      </svg>
    ),
    title: "Video Verification Support",
    description:
      "Specialized assistance for businesses struggling with video verification, especially those in serviced offices or shared spaces. We guide you through the entire process.",
    features: [
      "Video recording guidance",
      "Serviced office strategies",
      "Documentation requirements",
      "Google compliance checks",
    ],
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
        />
      </svg>
    ),
    title: "Profile Creation & Optimization",
    description:
      "Brand new Google My Business profile setup with proper verification and optimization. Perfect for new businesses or those starting fresh after issues.",
    features: [
      "New profile creation",
      "Proper verification setup",
      "Category optimization",
      "Best practices implementation",
    ],
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
    ),
    title: "Monthly Management",
    description:
      "Ongoing GMB profile management to keep your business visible and compliant. Regular updates, posts, and monitoring to prevent future issues.",
    features: [
      "Regular profile monitoring",
      "Weekly post updates",
      "Review management",
      "Compliance checks",
    ],
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="bg-base-100">
      <div className="py-24 px-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-6">
            Our Services
          </h2>
          <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
            Comprehensive Google My Business solutions backed by 5+ years of
            experience and 500+ successful profile recoveries.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="card bg-base-200 shadow-xl hover:shadow-2xl transition-shadow"
            >
              <div className="card-body">
                {/* Icon */}
                <div className="w-16 h-16 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="card-title text-2xl mb-3">{service.title}</h3>

                {/* Description */}
                <p className="text-base-content/70 mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <svg
                        className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="mt-24">
          <h3 className="text-3xl font-bold text-center mb-12">
            How We Work
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-content flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h4 className="font-bold mb-2">Submit Request</h4>
              <p className="text-sm text-base-content/70">
                Fill out our intake form with your business details and
                suspension information
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-content flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h4 className="font-bold mb-2">Comprehensive Audit</h4>
              <p className="text-sm text-base-content/70">
                We analyze your case and documentation. If anything is missing,
                we'll reach out
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-content flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h4 className="font-bold mb-2">Payment & Start</h4>
              <p className="text-sm text-base-content/70">
                Once you approve, we send an invoice. After payment, we
                immediately start recovery
              </p>
            </div>

            {/* Step 4 */}
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-success text-success-content flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                ✓
              </div>
              <h4 className="font-bold mb-2">Profile Restored</h4>
              <p className="text-sm text-base-content/70">
                Your profile is back online and verified, typically within 20-30
                days
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a href="#contact-form" className="btn btn-primary btn-lg">
            Start Your Recovery Today
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
