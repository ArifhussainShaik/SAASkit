import Image from "next/image";

// Real testimonials from your clients
const list = [
  {
    name: "Gage Fletcher",
    company: "Fletcher Law (NYC)",
    text: "Great progress! Successfully removed the suspension and policy violations. Google Support confirmed Fletcher Law is now approved. The profile is live and verified despite the challenges with our serviced office location.",
    industry: "Law Firm",
    location: "New York City",
    timeline: "20 days",
    amount: "$250",
    rating: 5,
  },
  {
    name: "Kregg Kish",
    company: "Front Porch Solutions",
    text: "Profile recovery is complete. The profile is live and fully operational. Even after multiple video verification rejections, Arif escalated with Google and got it approved. Professional service from start to finish.",
    industry: "Service Area Business",
    location: "West Chester",
    timeline: "29 days",
    amount: "$500",
    rating: 5,
  },
  {
    name: "David M",
    company: "LV Psychic Reading Lounge",
    text: "Your profile is live and verified. Psychic Reading Lounge is back on Google. The suspension removal was handled professionally with proper licensing compliance. Highly recommend for complex cases.",
    industry: "Licensed Services",
    location: "Las Vegas",
    timeline: "29 days",
    amount: "$300",
    rating: 5,
  },
];

// Star rating component
const StarRating = ({ rating }) => {
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${
            i < rating
              ? "text-warning fill-warning"
              : "text-base-300 fill-base-300"
          }`}
          viewBox="0 0 20 20"
        >
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
        </svg>
      ))}
    </div>
  );
};

// A single testimonial card
const TestimonialCard = ({ testimonial }) => {
  if (!testimonial) return null;

  // Get initials for avatar
  const initials = testimonial.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <div className="card bg-base-200 shadow-xl h-full">
      <div className="card-body">
        {/* Rating */}
        <div className="mb-4">
          <StarRating rating={testimonial.rating} />
        </div>

        {/* Testimonial Text */}
        <blockquote className="text-base-content/80 leading-relaxed mb-6">
          &quot;{testimonial.text}&quot;
        </blockquote>

        {/* Client Info */}
        <div className="flex items-start gap-4 mt-auto pt-6 border-t border-base-content/10">
          {/* Avatar */}
          <div className="avatar placeholder">
            <div className="bg-primary text-primary-content rounded-full w-14">
              <span className="text-lg font-semibold">{initials}</span>
            </div>
          </div>

          {/* Details */}
          <div className="flex-1">
            <div className="font-semibold text-base-content">
              {testimonial.name}
            </div>
            <div className="text-sm text-base-content/70">
              {testimonial.company}
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="badge badge-sm badge-primary">
                {testimonial.industry}
              </span>
              <span className="badge badge-sm badge-outline">
                {testimonial.location}
              </span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-base-content/10">
          <div className="text-center">
            <div className="text-sm opacity-60">Timeline</div>
            <div className="font-semibold text-primary">
              {testimonial.timeline}
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm opacity-60">Investment</div>
            <div className="font-semibold text-success">
              {testimonial.amount}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TestimonialsRecoverFast = () => {
  return (
    <section id="testimonials" className="bg-base-100">
      <div className="py-24 px-8 max-w-7xl mx-auto">
        <div className="flex flex-col text-center w-full mb-20">
          <div className="mb-8">
            <h2 className="sm:text-5xl text-4xl font-extrabold text-base-content">
              Real Results from Real Clients
            </h2>
          </div>
          <p className="lg:w-2/3 mx-auto leading-relaxed text-base text-base-content/80">
            We've successfully recovered over 500 Google My Business profiles.
            Here's what our clients have to say about working with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {list.map((testimonial, i) => (
            <TestimonialCard key={i} testimonial={testimonial} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex flex-col gap-4 items-center p-8 bg-base-200 rounded-2xl">
            <p className="text-lg font-semibold">
              Ready to get your profile back online?
            </p>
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
            <p className="text-sm opacity-60">
              Most profiles recovered within 20-30 days
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsRecoverFast;
