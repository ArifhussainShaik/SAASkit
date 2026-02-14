"use client";

import Link from "next/link";
import Image from "next/image";

const HeroRecoverFast = () => {
  return (
    <section className="max-w-7xl mx-auto bg-base-100 flex flex-col lg:flex-row items-center justify-center gap-16 lg:gap-20 px-8 py-8 lg:py-20">
      <div className="flex flex-col gap-10 lg:gap-14 items-center justify-center text-center lg:text-left lg:items-start lg:w-1/2">
        {/* Trust Badge */}
        <div className="badge badge-primary badge-lg">
          ✓ 500+ Profiles Recovered | 5+ Years Experience
        </div>

        {/* Main Headline */}
        <h1 className="font-extrabold text-4xl lg:text-6xl tracking-tight md:-mb-4">
          Get Your <span className="text-primary">Google My Business</span>{" "}
          Profile Back Online
        </h1>

        {/* Subheadline */}
        <p className="text-lg opacity-80 leading-relaxed">
          Expert GMB reinstatement services for suspended profiles. We've
          successfully recovered over 500 profiles for local businesses and
          agencies worldwide. No matter how complex your case is, we can help.
        </p>

        {/* Key Benefits */}
        <ul className="text-left space-y-3">
          <li className="flex items-start gap-3">
            <svg
              className="w-6 h-6 text-primary flex-shrink-0 mt-0.5"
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
            <span>
              <strong>Suspension Recovery:</strong> Policy violations,
              verification issues, and complex cases
            </span>
          </li>
          <li className="flex items-start gap-3">
            <svg
              className="w-6 h-6 text-primary flex-shrink-0 mt-0.5"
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
            <span>
              <strong>Video Verification Support:</strong> Guidance for
              serviced offices and shared spaces
            </span>
          </li>
          <li className="flex items-start gap-3">
            <svg
              className="w-6 h-6 text-primary flex-shrink-0 mt-0.5"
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
            <span>
              <strong>Fast Turnaround:</strong> Most profiles recovered within
              20-30 days
            </span>
          </li>
        </ul>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link
            href="#contact-form"
            className="btn btn-primary btn-lg btn-wide"
          >
            Get Your Profile Back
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
          </Link>
          <Link
            href="#testimonials"
            className="btn btn-outline btn-lg btn-wide"
          >
            See Success Stories
          </Link>
        </div>

        {/* Social Proof */}
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex -space-x-4">
            <div className="w-12 h-12 rounded-full bg-primary text-primary-content flex items-center justify-center font-bold border-2 border-base-100">
              GF
            </div>
            <div className="w-12 h-12 rounded-full bg-secondary text-secondary-content flex items-center justify-center font-bold border-2 border-base-100">
              JT
            </div>
            <div className="w-12 h-12 rounded-full bg-accent text-accent-content flex items-center justify-center font-bold border-2 border-base-100">
              KK
            </div>
            <div className="w-12 h-12 rounded-full bg-info text-info-content flex items-center justify-center font-bold border-2 border-base-100">
              DM
            </div>
          </div>
          <div className="text-left">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-5 h-5 text-warning fill-warning"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
              ))}
            </div>
            <p className="text-sm opacity-70 mt-1">
              Trusted by 500+ businesses worldwide
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Image/Visual */}
      <div className="lg:w-1/2">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-3xl"></div>
          <div className="relative bg-base-200 rounded-3xl p-8 shadow-2xl">
            <div className="space-y-4">
              {/* Mock GMB Dashboard */}
              <div className="flex items-center gap-3 p-4 bg-base-100 rounded-xl">
                <div className="w-12 h-12 rounded-full bg-error/10 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-error"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-error">
                    Profile Suspended
                  </div>
                  <div className="text-sm opacity-60">Policy Violation</div>
                </div>
              </div>

              <div className="flex items-center justify-center py-4">
                <svg
                  className="w-8 h-8 text-primary"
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
              </div>

              <div className="flex items-center gap-3 p-4 bg-base-100 rounded-xl">
                <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-success"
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
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-success">
                    Profile Restored
                  </div>
                  <div className="text-sm opacity-60">
                    Live & Verified ✓
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl text-center">
                <div className="text-2xl font-bold">20-30 Days</div>
                <div className="text-sm opacity-70">Average Recovery Time</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroRecoverFast;
