"use client";

import { useState } from "react";
import apiClient from "@/libs/api";
import config from "@/config";

const GMBIntakeForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    // Basic Contact Info
    fullName: "",
    email: "",
    phone: "",

    // Business Information
    businessName: "",
    businessAddress: "",
    isServiceArea: "no",
    businessWebsite: "",

    // Suspension Details
    whenSuspended: "",
    hasAppealed: "no",
    appealDetails: "",

    // Additional Information
    additionalInfo: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Send form data to API endpoint
      const response = await apiClient.post("/gmb-intake", formData);

      if (response.status === 200) {
        setIsSuccess(true);
        // Reset form
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          businessName: "",
          businessAddress: "",
          isServiceArea: "no",
          businessWebsite: "",
          whenSuspended: "",
          hasAppealed: "no",
          appealDetails: "",
          additionalInfo: "",
        });

        // Scroll to success message
        setTimeout(() => {
          document
            .getElementById("form-success")
            ?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    } catch (error) {
      console.error("Form submission error:", error);
      alert(
        `There was an error submitting your form. Please try again or contact us directly at ${config.resend.supportEmail}`
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <section id="contact-form" className="bg-base-200">
        <div className="py-24 px-8 max-w-4xl mx-auto">
          <div
            id="form-success"
            className="card bg-base-100 shadow-2xl border-2 border-success"
          >
            <div className="card-body items-center text-center">
              <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mb-4">
                <svg
                  className="w-12 h-12 text-success"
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
              <h2 className="card-title text-3xl mb-4">
                Thank You for Reaching Out!
              </h2>
              <p className="text-base-content/70 mb-6 max-w-xl">
                We've received your GMB reinstatement request. Our team will
                review your case and conduct a comprehensive audit of your
                business information within 24-48 hours.
              </p>
              <div className="alert alert-info">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  className="stroke-current shrink-0 w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
                <div className="text-left">
                  <h3 className="font-bold">What happens next?</h3>
                  <ul className="text-sm mt-2 space-y-1">
                    <li>
                      ✓ We'll analyze your business documentation and suspension
                      details
                    </li>
                    <li>
                      ✓ If any information is missing, we'll reach out via email
                    </li>
                    <li>
                      ✓ Once we have everything, we'll send you an invoice for
                      $799
                    </li>
                    <li>✓ After payment, we start the recovery process</li>
                  </ul>
                </div>
              </div>
              <button
                onClick={() => setIsSuccess(false)}
                className="btn btn-outline mt-6"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact-form" className="bg-base-200">
      <div className="py-24 px-8 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-6">
            Get Your Profile Back Online
          </h2>
          <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
            Fill out the form below with your business details. We'll review
            your case, conduct a comprehensive audit, and send you an invoice to
            get started.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-primary/10 rounded-lg">
            <svg
              className="w-6 h-6 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="font-semibold">Fixed Price: $799 USD</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="card bg-base-100 shadow-2xl">
          <div className="card-body">
            {/* Contact Information Section */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-content flex items-center justify-center text-sm font-bold">
                  1
                </span>
                Contact Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">
                      Full Name <span className="text-error">*</span>
                    </span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="input input-bordered"
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">
                      Email Address <span className="text-error">*</span>
                    </span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="input input-bordered"
                    required
                  />
                </div>

                <div className="form-control md:col-span-2">
                  <label className="label">
                    <span className="label-text font-semibold">
                      Phone Number <span className="text-error">*</span>
                    </span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 123-4567"
                    className="input input-bordered"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="divider"></div>

            {/* Business Information Section */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-content flex items-center justify-center text-sm font-bold">
                  2
                </span>
                Business Information
              </h3>

              <div className="grid grid-cols-1 gap-6">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">
                      Business Name <span className="text-error">*</span>
                    </span>
                  </label>
                  <input
                    type="text"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleChange}
                    placeholder="ABC Company Inc."
                    className="input input-bordered"
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">
                      Business Address / Service Area{" "}
                      <span className="text-error">*</span>
                    </span>
                  </label>
                  <textarea
                    name="businessAddress"
                    value={formData.businessAddress}
                    onChange={handleChange}
                    placeholder="123 Main Street, Suite 100, New York, NY 10001"
                    className="textarea textarea-bordered h-24"
                    required
                  />
                  <label className="label">
                    <span className="label-text-alt text-base-content/60">
                      Provide your physical address or service area cities
                    </span>
                  </label>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">
                      Is this a Service Area Business (SAB)?{" "}
                      <span className="text-error">*</span>
                    </span>
                  </label>
                  <select
                    name="isServiceArea"
                    value={formData.isServiceArea}
                    onChange={handleChange}
                    className="select select-bordered"
                    required
                  >
                    <option value="no">No - Physical Location</option>
                    <option value="yes">Yes - Service Area Business</option>
                  </select>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">
                      Business Website
                    </span>
                  </label>
                  <input
                    type="url"
                    name="businessWebsite"
                    value={formData.businessWebsite}
                    onChange={handleChange}
                    placeholder="https://www.example.com"
                    className="input input-bordered"
                  />
                  <label className="label">
                    <span className="label-text-alt text-base-content/60">
                      Optional, but helpful for verification
                    </span>
                  </label>
                </div>
              </div>
            </div>

            <div className="divider"></div>

            {/* Suspension Details Section */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-content flex items-center justify-center text-sm font-bold">
                  3
                </span>
                Suspension Details
              </h3>

              <div className="grid grid-cols-1 gap-6">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">
                      When was your profile suspended?{" "}
                      <span className="text-error">*</span>
                    </span>
                  </label>
                  <input
                    type="text"
                    name="whenSuspended"
                    value={formData.whenSuspended}
                    onChange={handleChange}
                    placeholder="e.g., October 2025, 2 weeks ago, last month"
                    className="input input-bordered"
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">
                      Have you already appealed to Google Support?{" "}
                      <span className="text-error">*</span>
                    </span>
                  </label>
                  <select
                    name="hasAppealed"
                    value={formData.hasAppealed}
                    onChange={handleChange}
                    className="select select-bordered"
                    required
                  >
                    <option value="no">No - First time</option>
                    <option value="yes">Yes - I've already appealed</option>
                  </select>
                </div>

                {formData.hasAppealed === "yes" && (
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">
                        Appeal Details
                      </span>
                    </label>
                    <textarea
                      name="appealDetails"
                      value={formData.appealDetails}
                      onChange={handleChange}
                      placeholder="Tell us about your previous appeal attempts, when you appealed, and what Google's response was..."
                      className="textarea textarea-bordered h-32"
                    />
                  </div>
                )}

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">
                      Additional Information
                    </span>
                  </label>
                  <textarea
                    name="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={handleChange}
                    placeholder="Any other details about your suspension, business type, or special circumstances that might help us..."
                    className="textarea textarea-bordered h-32"
                  />
                  <label className="label">
                    <span className="label-text-alt text-base-content/60">
                      Examples: serviced office, video verification issues,
                      policy violations, etc.
                    </span>
                  </label>
                </div>
              </div>
            </div>

            {/* Privacy Notice */}
            <div className="alert alert-info">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="stroke-current shrink-0 w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
              <div className="text-sm">
                <p>
                  Your information is secure and will only be used to assist
                  with your GMB profile recovery. We will not share your details
                  with any third parties.
                </p>
              </div>
            </div>

            {/* Submit Button */}
            <div className="card-actions justify-center mt-8">
              <button
                type="submit"
                className="btn btn-primary btn-lg btn-wide"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Request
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
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default GMBIntakeForm;
