"use client";

import { useState } from "react";
import apiClient from "@/libs/api";

const GMBIntakeFormPro = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    businessName: "",
    businessWebsite: "",
    businessAddress: "",
    businessType: "storefront",
    dateSuspended: "",
    caseId: "",
    previousAppeal: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    urgency: "standard",
    hasBusinessRegistration: false,
    hasUtilityBill: false,
    hasTaxDocuments: false,
    hasSignagePhotos: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await apiClient.post("/gmb-intake", formData);

      if (response.status === 200) {
        setIsSuccess(true);
        setTimeout(() => {
          document
            .getElementById("form-success")
            ?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    } catch (error) {
      console.error("Form submission error:", error);
      alert(
        "There was an error submitting your form. Please try again or contact us directly."
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <section
        id="audit-form"
        className="py-24 px-6 bg-gradient-to-b from-indigo-50 to-white relative"
      >
        <div className="max-w-3xl mx-auto">
          <div
            id="form-success"
            className="glass-panel p-10 rounded-3xl shadow-xl text-center"
          >
            <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-12 h-12 text-green-600"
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
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Thank You for Reaching Out!
            </h2>
            <p className="text-slate-600 mb-6 max-w-xl mx-auto">
              I've received your GMB reinstatement request. I'll review your
              case and send you a detailed assessment with custom quote within 24 hours.
            </p>
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 text-left">
              <h3 className="font-bold text-slate-900 mb-3">
                What happens next?
              </h3>
              <ul className="text-sm text-slate-600 space-y-2">
                <li className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5"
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
                  I'll analyze your documentation, suspension type, and case complexity
                </li>
                <li className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5"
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
                  You'll receive a detailed assessment and custom quote based on your specific situation
                </li>
                <li className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5"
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
                  If any information is missing, I'll reach out via email or phone
                </li>
                <li className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5"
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
                  Once you approve the quote and payment is received, I start the recovery process immediately
                </li>
              </ul>
            </div>
            <button
              onClick={() => setIsSuccess(false)}
              className="mt-8 px-6 py-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="audit-form"
      className="py-24 px-6 bg-gradient-to-b from-indigo-50 to-white relative"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Start Your Recovery Assessment
          </h2>
          <p className="text-slate-600">
            Please provide the details below. This data allows me to review your
            case before our first conversation.
          </p>
        </div>

        <div className="glass-panel p-8 md:p-10 rounded-3xl shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Section 1: Business Basics */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
                <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-bold">
                  1
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  Business Details
                </h3>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Business Name (As on GMB)
                  </label>
                  <input
                    type="text"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleChange}
                    placeholder="e.g. Acme Plumbing Co."
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Business Website
                  </label>
                  <input
                    type="url"
                    name="businessWebsite"
                    value={formData.businessWebsite}
                    onChange={handleChange}
                    placeholder="https://"
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Full Business Address / Service Area
                </label>
                <input
                  type="text"
                  name="businessAddress"
                  value={formData.businessAddress}
                  onChange={handleChange}
                  placeholder="Street, City, State, Zip"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                  required
                />
              </div>

              {/* Business Type Selection */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-slate-700">
                  Business Type
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="cursor-pointer relative">
                    <input
                      type="radio"
                      name="businessType"
                      value="storefront"
                      checked={formData.businessType === "storefront"}
                      onChange={handleChange}
                      className="custom-radio peer sr-only"
                    />
                    <div className="p-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-all flex items-start gap-3">
                      <div className="radio-circle w-5 h-5 rounded-full border border-slate-300 mt-0.5 shrink-0"></div>
                      <div>
                        <span className="block font-semibold text-sm">
                          Storefront
                        </span>
                        <span className="block text-xs text-slate-500 mt-1">
                          Customers visit you (Cafe, Clinic)
                        </span>
                        <div className="mt-2 text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded inline-block">
                          Requires: Signage Photos
                        </div>
                      </div>
                    </div>
                  </label>
                  <label className="cursor-pointer relative">
                    <input
                      type="radio"
                      name="businessType"
                      value="service-area"
                      checked={formData.businessType === "service-area"}
                      onChange={handleChange}
                      className="custom-radio peer sr-only"
                    />
                    <div className="p-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-all flex items-start gap-3">
                      <div className="radio-circle w-5 h-5 rounded-full border border-slate-300 mt-0.5 shrink-0"></div>
                      <div>
                        <span className="block font-semibold text-sm">
                          Service Area Business
                        </span>
                        <span className="block text-xs text-slate-500 mt-1">
                          You visit customers (Plumber, Locksmith)
                        </span>
                        <div className="mt-2 text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded inline-block">
                          Requires: Vehicle/Tool Photos
                        </div>
                      </div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Section 2: Suspension Details */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
                <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-bold">
                  2
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  The Problem
                </h3>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Date Suspended (Approx)
                  </label>
                  <input
                    type="date"
                    name="dateSuspended"
                    value={formData.dateSuspended}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Case ID (If appealed already)
                  </label>
                  <input
                    type="text"
                    name="caseId"
                    value={formData.caseId}
                    onChange={handleChange}
                    placeholder="e.g. 8-2342000032"
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Previous Appeal Response?
                </label>
                <textarea
                  name="previousAppeal"
                  value={formData.previousAppeal}
                  onChange={handleChange}
                  rows={3}
                  placeholder="If you already appealed, what did Google say? Did they reject it? Paste details here."
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all resize-none"
                />
              </div>
            </div>

            {/* Section 3: Documentation Check */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
                <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-bold">
                  3
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  Documents Available
                </h3>
              </div>

              <p className="text-sm text-slate-500">
                Please check which documents you currently possess. Do not worry
                if you are missing some, we can discuss alternatives.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">
                  <input
                    type="checkbox"
                    name="hasBusinessRegistration"
                    checked={formData.hasBusinessRegistration}
                    onChange={handleChange}
                    className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 border-gray-300"
                  />
                  <span className="text-sm font-medium">
                    Business Registration/License
                  </span>
                </label>
                <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">
                  <input
                    type="checkbox"
                    name="hasUtilityBill"
                    checked={formData.hasUtilityBill}
                    onChange={handleChange}
                    className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 border-gray-300"
                  />
                  <span className="text-sm font-medium">
                    Utility Bill (Electric/Water)
                  </span>
                </label>
                <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">
                  <input
                    type="checkbox"
                    name="hasTaxDocuments"
                    checked={formData.hasTaxDocuments}
                    onChange={handleChange}
                    className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 border-gray-300"
                  />
                  <span className="text-sm font-medium">Tax Documents</span>
                </label>
                <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">
                  <input
                    type="checkbox"
                    name="hasSignagePhotos"
                    checked={formData.hasSignagePhotos}
                    onChange={handleChange}
                    className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 border-gray-300"
                  />
                  <span className="text-sm font-medium">
                    Storefront Signage / Vehicle Photos
                  </span>
                </label>
              </div>
            </div>

            {/* Section 4: Contact */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
                <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-bold">
                  4
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  Your Contact Info
                </h3>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Phone Number <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 123-4567"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                />
                <p className="text-xs text-slate-500">For urgent case updates and follow-up questions</p>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-indigo-600 text-white text-lg font-bold rounded-xl hover:bg-indigo-700 transform hover:scale-[1.01] transition-all shadow-lg shadow-indigo-500/30 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <span className="loading loading-spinner loading-sm"></span>
                  Submitting...
                </>
              ) : (
                <>
                  Submit for Analysis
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
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </>
              )}
            </button>
            <p className="text-center text-xs text-slate-400">
              Your data is secure. I will reply within 24 hours.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default GMBIntakeFormPro;
