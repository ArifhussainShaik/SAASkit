import Link from "next/link";
import { getSEOTags } from "@/libs/seo";
import config from "@/config";

// CHATGPT PROMPT TO GENERATE YOUR PRIVACY POLICY — replace with your own data 👇

// 1. Go to https://chat.openai.com/
// 2. Copy paste bellow
// 3. Replace the data with your own (if needed)
// 4. Paste the answer from ChatGPT directly in the <pre> tag below

// You are an excellent lawyer.

// I need your help to write a simple privacy policy for my website. Here is some context:
// - Website: https://shipfa.st
// - Name: ShipFast
// - Description: A JavaScript code boilerplate to help entrepreneurs launch their startups faster
// - User data collected: name, email and payment information
// - Non-personal data collection: web cookies
// - Purpose of Data Collection: Order processing
// - Data sharing: we do not share the data with any other parties
// - Children's Privacy: we do not collect any data from children
// - Updates to the Privacy Policy: users will be updated by email
// - Contact information: marc@shipfa.st

// Please write a simple privacy policy for my site. Add the current date.  Do not add or explain your reasoning. Answer:

export const metadata = getSEOTags({
  title: `Privacy Policy | ${config.appName}`,
  canonicalUrlRelative: "/privacy-policy",
});

const PrivacyPolicy = () => {
  return (
    <main className="max-w-xl mx-auto">
      <div className="p-5">
        <Link href="/" className="btn btn-ghost">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-5 h-5"
          >
            <path
              fillRule="evenodd"
              d="M15 10a.75.75 0 01-.75.75H7.612l2.158 1.96a.75.75 0 11-1.04 1.08l-3.5-3.25a.75.75 0 010-1.08l3.5-3.25a.75.75 0 111.04 1.08L7.612 9.25h6.638A.75.75 0 0115 10z"
              clipRule="evenodd"
            />
          </svg>{" "}
          Back
        </Link>
        <h1 className="text-3xl font-extrabold pb-6">
          Privacy Policy for {config.appName}
        </h1>

        <pre
          className="leading-relaxed whitespace-pre-wrap"
          style={{ fontFamily: "sans-serif" }}
        >
          {`Last Updated: November 30, 2025

Thank you for visiting gmbrescue.com ("we," "us," or "our"). This Privacy Policy outlines how we collect, use, and protect your personal and non-personal information when you use our website located at https://gmbrescue.com (the "Website") and our Google My Business reinstatement services.

By accessing or using the Website or our services, you agree to the terms of this Privacy Policy. If you do not agree with the practices described in this policy, please do not use the Website or our services.

1. Information We Collect

1.1 Personal Data

We collect the following personal information from you:

Name: We collect your name to personalize your experience and communicate with you effectively.
Email Address: We collect your email address to send you important information regarding your service requests, suspension updates, appeal status, and general communication.
Phone Number: We may collect your phone number for urgent communications related to your GMB reinstatement case.
Business Information: We collect details about your business including business name, address, GMB profile URL, industry type, and suspension details.
Business Documentation: We collect and store business documents you provide for reinstatement purposes, including business licenses, utility bills, tax documents, lease agreements, insurance certificates, and photos of your business location.
Payment Information: We collect payment details to process your service fees securely. However, we do not store your complete payment information on our servers. Payments are processed by trusted third-party payment processors.

1.2 Non-Personal Data

We may use web cookies and similar technologies to collect non-personal information such as your IP address, browser type, device information, browsing patterns, and pages visited. This information helps us to enhance your browsing experience, analyze website traffic, and improve our services.

2. Purpose of Data Collection

We collect and use your personal data for the following purposes:
- Service Delivery: To provide GMB reinstatement services, including case analysis, documentation preparation, appeal submission, and communication with Google support
- Case Management: To track your reinstatement case progress and maintain records
- Communication: To send you updates about your case, respond to inquiries, and provide customer support
- Improvement: To analyze and improve our services, website functionality, and customer experience
- Legal Compliance: To comply with applicable laws and regulations
- Marketing: To send you blog updates, tips, and service announcements (you may opt-out at any time)

3. Data Sharing

We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
- With Google: We share necessary business information and documentation with Google support as part of the reinstatement appeal process
- With Payment Processors: We share payment information with trusted payment processors to complete transactions
- With Legal Authorities: We may disclose information if required by law, court order, or government regulation
- With Service Providers: We may share data with trusted third-party service providers who assist us in operating our website and providing services (all bound by confidentiality agreements)

4. Data Security

We implement industry-standard security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. This includes:
- Encrypted data transmission (SSL/TLS)
- Secure servers and databases
- Access controls limiting who can view your data
- Regular security audits

However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.

5. Data Retention

We retain your personal data for as long as necessary to provide our services and comply with legal obligations. Typically:
- Active case data: Retained during service delivery and for 6 months after case completion
- Business documents: Retained for 1 year after service completion for quality assurance purposes
- Payment records: Retained for 7 years for tax and accounting purposes
- Marketing communications: Retained until you opt-out

You may request deletion of your data at any time by contacting us.

6. Your Rights

You have the right to:
- Access: Request a copy of the personal data we hold about you
- Correction: Request correction of inaccurate or incomplete data
- Deletion: Request deletion of your personal data (subject to legal retention requirements)
- Objection: Object to processing of your data for marketing purposes
- Portability: Request transfer of your data to another service provider
- Withdrawal: Withdraw consent for data processing at any time

To exercise these rights, please contact us at contact@gmbrescue.com.

7. Children's Privacy

GMB Rescue services are intended for business owners and professionals over the age of 18. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe that your child has provided us with personal information, please contact us immediately.

8. Cookies and Tracking

We use cookies and similar tracking technologies to:
- Remember your preferences
- Analyze website traffic and user behavior
- Improve website functionality
- Provide personalized content

You can control cookies through your browser settings. However, disabling cookies may affect website functionality.

9. Third-Party Links

Our Website may contain links to third-party websites (such as Google, Unsplash for blog images). We are not responsible for the privacy practices of these external sites. We encourage you to read their privacy policies.

10. International Data Transfer

Your information may be transferred to and processed in countries other than your country of residence. We ensure that appropriate safeguards are in place to protect your data in accordance with this Privacy Policy.

11. Updates to the Privacy Policy

We may update this Privacy Policy from time to time to reflect changes in our practices, legal requirements, or for other operational reasons. Any updates will be posted on this page with a new "Last Updated" date. We may notify you via email about significant changes.

12. Contact Information

If you have any questions, concerns, or requests related to this Privacy Policy or our data practices, you can contact us at:

Email: contact@gmbrescue.com
Website: https://gmbrescue.com

For service inquiries, please use the contact form on our website.

By using gmbrescue.com, you consent to the terms of this Privacy Policy.`}
        </pre>
      </div>
    </main>
  );
};

export default PrivacyPolicy;
