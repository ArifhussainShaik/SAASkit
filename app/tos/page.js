import Link from "next/link";
import { getSEOTags } from "@/libs/seo";
import config from "@/config";

// CHATGPT PROMPT TO GENERATE YOUR TERMS & SERVICES — replace with your own data 👇

// 1. Go to https://chat.openai.com/
// 2. Copy paste bellow
// 3. Replace the data with your own (if needed)
// 4. Paste the answer from ChatGPT directly in the <pre> tag below

// You are an excellent lawyer.

// I need your help to write a simple Terms & Services for my website. Here is some context:
// - Website: https://shipfa.st
// - Name: ShipFast
// - Contact information: marc@shipfa.st
// - Description: A JavaScript code boilerplate to help entrepreneurs launch their startups faster
// - Ownership: when buying a package, users can download code to create apps. They own the code but they do not have the right to resell it. They can ask for a full refund within 7 day after the purchase.
// - User data collected: name, email and payment information
// - Non-personal data collection: web cookies
// - Link to privacy-policy: https://shipfa.st/privacy-policy
// - Governing Law: France
// - Updates to the Terms: users will be updated by email

// Please write a simple Terms & Services for my site. Add the current date. Do not add or explain your reasoning. Answer:

export const metadata = getSEOTags({
  title: `Terms and Conditions | ${config.appName}`,
  canonicalUrlRelative: "/tos",
});

const TOS = () => {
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
          </svg>
          Back
        </Link>
        <h1 className="text-3xl font-extrabold pb-6">
          Terms and Conditions for {config.appName}
        </h1>

        <pre
          className="leading-relaxed whitespace-pre-wrap"
          style={{ fontFamily: "sans-serif" }}
        >
          {`Last Updated: November 30, 2025

Welcome to gmbrescue.com!

These Terms of Service ("Terms") govern your use of the gmbrescue.com website at https://gmbrescue.com ("Website") and the Google My Business reinstatement services provided by GMB Rescue. By using our Website and services, you agree to these Terms.

1. Description of Services

GMB Rescue provides professional Google My Business (GMB) profile reinstatement and recovery services. Our services include suspension audits, appeal preparation, documentation assistance, video verification support, and communication with Google support on behalf of our clients.

2. Service Agreement and Payment

When you engage our services, you agree to pay the quoted service fee. Payment is required upfront before work begins. We offer manual invoicing and accept payment via standard payment methods. Once payment is received, we will begin the reinstatement process for your GMB profile.

3. No Guarantee of Results

While we have successfully recovered 500+ GMB profiles with a 98% success rate, we cannot guarantee that every suspension will be resolved. Google makes the final decision on all reinstatement requests. Our service is to provide expert guidance, documentation preparation, and strategic appeals to maximize your chances of reinstatement. If we are unable to reinstate your profile after exhausting all available options, this does not constitute grounds for a refund unless explicitly agreed upon in writing.

4. Refund Policy

Refunds are considered on a case-by-case basis and are not guaranteed. If you wish to request a refund, please contact us within 7 days of service delivery with a detailed explanation. We reserve the right to approve or deny refund requests at our sole discretion.

5. Client Responsibilities

You agree to:
- Provide accurate and complete information about your business and suspension
- Supply all requested documentation in a timely manner
- Respond to our communications within 48 hours when action is required
- Not engage in any activities that violate Google's guidelines during the reinstatement process
- Maintain only one active GMB profile per business location

6. Confidentiality

We will keep all information you provide confidential and will not share it with third parties except as necessary to provide our services (e.g., submitting appeals to Google).

7. User Data and Privacy

We collect and store user data, including name, email, business information, and payment details, as necessary to provide our services. For details on how we handle your data, please refer to our Privacy Policy at https://gmbrescue.com/privacy-policy.

8. Non-Personal Data Collection

We use web cookies to collect non-personal data for the purpose of improving our services and user experience.

9. Limitation of Liability

GMB Rescue shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our services, including but not limited to loss of revenue, business interruption, or lost customers resulting from GMB suspension or failed reinstatement attempts.

10. Service Timeline

While we strive to recover profiles within 5-7 days on average, actual timelines may vary depending on Google's response times and the complexity of your case. We do not guarantee specific timeframes for reinstatement.

11. Governing Law

These Terms are governed by the laws of India.

12. Disclaimer

GMB Rescue is an independent service provider and is not affiliated with, endorsed by, or sponsored by Google LLC. Google My Business is a trademark of Google LLC.

13. Updates to the Terms

We may update these Terms from time to time. Users will be notified of any changes via email.

For any questions or concerns regarding these Terms of Service, please contact us at contact@gmbrescue.com.

Thank you for choosing GMB Rescue!`}
        </pre>
      </div>
    </main>
  );
};

export default TOS;
