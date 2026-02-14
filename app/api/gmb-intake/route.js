import { NextResponse } from "next/server";
import { sendEmail } from "@/libs/resend";
import connectMongo from "@/libs/mongoose";
import GMBIntake from "@/models/GMBIntake";
import config from "@/config";

export async function POST(req) {
  try {
    const body = await req.json();

    // Validation - match form fields from GMBIntakeFormPro
    if (!body.firstName || !body.lastName || !body.email || !body.businessName || !body.businessAddress) {
      return NextResponse.json(
        { error: "Required fields are missing: firstName, lastName, email, businessName, and businessAddress are required" },
        { status: 400 }
      );
    }

    // Connect to database
    await connectMongo();

    // Save to database first (even if emails fail)
    const intake = await GMBIntake.create({
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      phone: body.phone || "",
      urgency: body.urgency || "standard",
      businessName: body.businessName,
      businessWebsite: body.businessWebsite || "",
      businessAddress: body.businessAddress,
      businessType: body.businessType || "storefront",
      dateSuspended: body.dateSuspended ? new Date(body.dateSuspended) : null,
      caseId: body.caseId || "",
      previousAppeal: body.previousAppeal || "",
      hasBusinessRegistration: body.hasBusinessRegistration || false,
      hasUtilityBill: body.hasUtilityBill || false,
      hasTaxDocuments: body.hasTaxDocuments || false,
      hasSignagePhotos: body.hasSignagePhotos || false,
      status: "new",
    });

    const fullName = `${body.firstName} ${body.lastName}`;
    const businessTypeLabel = body.businessType === "service-area" ? "Service Area Business" : "Storefront";

    // Prepare admin notification email
    const adminSubject = `New GMB Reinstatement Request - ${body.businessName}`;
    const adminHtml = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #4F46E5; border-bottom: 2px solid #4F46E5; padding-bottom: 10px;">
          New GMB Reinstatement Request
        </h2>

        <div style="background: #F8FAFC; border-left: 4px solid #4F46E5; padding: 16px; margin: 20px 0;">
          <p style="margin: 0; color: #64748B; font-size: 14px;">SUBMISSION ID</p>
          <p style="margin: 8px 0 0 0; font-weight: 600; color: #1E293B;">${intake._id}</p>
        </div>

        <h3 style="color: #1E293B; margin-top: 24px;">Contact Information</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr>
            <td style="padding: 8px 0; color: #64748B; width: 140px;">Name:</td>
            <td style="padding: 8px 0; color: #1E293B; font-weight: 500;">${fullName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748B;">Email:</td>
            <td style="padding: 8px 0; color: #1E293B; font-weight: 500;">
              <a href="mailto:${body.email}" style="color: #4F46E5; text-decoration: none;">${body.email}</a>
            </td>
          </tr>
          ${body.phone ? `
          <tr>
            <td style="padding: 8px 0; color: #64748B;">Phone:</td>
            <td style="padding: 8px 0; color: #1E293B; font-weight: 500;">
              <a href="tel:${body.phone}" style="color: #4F46E5; text-decoration: none;">${body.phone}</a>
            </td>
          </tr>
          ` : ""}
        </table>

        <h3 style="color: #1E293B; margin-top: 24px;">Business Information</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr>
            <td style="padding: 8px 0; color: #64748B; width: 140px;">Business Name:</td>
            <td style="padding: 8px 0; color: #1E293B; font-weight: 500;">${body.businessName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748B;">Address:</td>
            <td style="padding: 8px 0; color: #1E293B; font-weight: 500;">${body.businessAddress}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748B;">Business Type:</td>
            <td style="padding: 8px 0; color: #1E293B; font-weight: 500;">${businessTypeLabel}</td>
          </tr>
          ${body.businessWebsite ? `
          <tr>
            <td style="padding: 8px 0; color: #64748B;">Website:</td>
            <td style="padding: 8px 0; color: #1E293B; font-weight: 500;">
              <a href="${body.businessWebsite}" target="_blank" style="color: #4F46E5; text-decoration: none;">${body.businessWebsite}</a>
            </td>
          </tr>
          ` : ""}
        </table>

        <h3 style="color: #1E293B; margin-top: 24px;">Suspension Details</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          ${body.dateSuspended ? `
          <tr>
            <td style="padding: 8px 0; color: #64748B; width: 140px;">Date Suspended:</td>
            <td style="padding: 8px 0; color: #1E293B; font-weight: 500;">${new Date(body.dateSuspended).toLocaleDateString()}</td>
          </tr>
          ` : ""}
          ${body.caseId ? `
          <tr>
            <td style="padding: 8px 0; color: #64748B;">Case ID:</td>
            <td style="padding: 8px 0; color: #1E293B; font-weight: 500;">${body.caseId}</td>
          </tr>
          ` : ""}
          ${body.previousAppeal ? `
          <tr>
            <td style="padding: 8px 0; color: #64748B; vertical-align: top;">Previous Appeal:</td>
            <td style="padding: 8px 0; color: #1E293B; font-weight: 500;">${body.previousAppeal}</td>
          </tr>
          ` : ""}
        </table>

        <h3 style="color: #1E293B; margin-top: 24px;">Documents Available</h3>
        <ul style="color: #1E293B; margin-bottom: 20px;">
          <li>Business Registration: ${body.hasBusinessRegistration ? "✅ Yes" : "❌ No"}</li>
          <li>Utility Bill: ${body.hasUtilityBill ? "✅ Yes" : "❌ No"}</li>
          <li>Tax Documents: ${body.hasTaxDocuments ? "✅ Yes" : "❌ No"}</li>
          <li>Signage/Vehicle Photos: ${body.hasSignagePhotos ? "✅ Yes" : "❌ No"}</li>
        </ul>

        <div style="background: #FEF3C7; border: 1px solid #FCD34D; border-radius: 8px; padding: 16px; margin-top: 24px;">
          <p style="margin: 0; color: #92400E; font-size: 14px;">
            ⚡ <strong>Action Required:</strong> Review this submission within 24 hours and send custom quote based on case complexity.
          </p>
        </div>

        <div style="margin-top: 32px; padding-top: 24px; border-top: 1px solid #E2E8F0;">
          <p style="color: #94A3B8; font-size: 13px; margin: 0;">
            Submitted at: ${new Date().toLocaleString()}<br>
            Submission ID: ${intake._id}
          </p>
        </div>
      </div>
    `;

    const adminText = `
New GMB Reinstatement Request

SUBMISSION ID: ${intake._id}

CONTACT INFORMATION
- Name: ${fullName}
- Email: ${body.email}
${body.phone ? `- Phone: ${body.phone}` : ""}

BUSINESS INFORMATION
- Business Name: ${body.businessName}
- Address: ${body.businessAddress}
- Business Type: ${businessTypeLabel}
${body.businessWebsite ? `- Website: ${body.businessWebsite}` : ""}

SUSPENSION DETAILS
${body.dateSuspended ? `- Date Suspended: ${new Date(body.dateSuspended).toLocaleDateString()}` : ""}
${body.caseId ? `- Case ID: ${body.caseId}` : ""}
${body.previousAppeal ? `- Previous Appeal: ${body.previousAppeal}` : ""}

DOCUMENTS AVAILABLE
- Business Registration: ${body.hasBusinessRegistration ? "Yes" : "No"}
- Utility Bill: ${body.hasUtilityBill ? "Yes" : "No"}
- Tax Documents: ${body.hasTaxDocuments ? "Yes" : "No"}
- Signage/Vehicle Photos: ${body.hasSignagePhotos ? "Yes" : "No"}

Submitted at: ${new Date().toLocaleString()}
    `;

    // Prepare client confirmation email
    const clientSubject = `We've Received Your GMB Reinstatement Request - ${body.businessName}`;
    const clientHtml = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #4F46E5; margin-bottom: 20px;">Thank You for Your Submission!</h2>
        
        <p style="color: #1E293B; line-height: 1.6; margin-bottom: 16px;">
          Hi ${body.firstName},
        </p>
        
        <p style="color: #1E293B; line-height: 1.6; margin-bottom: 16px;">
          Thank you for submitting your Google My Business reinstatement request for <strong>${body.businessName}</strong>.
        </p>

        <div style="background: #EEF2FF; border-left: 4px solid #4F46E5; padding: 16px; margin: 20px 0;">
          <p style="margin: 0 0 8px 0; color: #1E293B; font-weight: 600;">✅ What We've Received:</p>
          <ul style="margin: 8px 0 0 0; padding-left: 20px; color: #1E293B;">
            <li>Your business information and suspension details</li>
            <li>Documentation checklist you've completed</li>
            <li>Your contact information</li>
          </ul>
        </div>

        <div style="background: #F8FAFC; border-radius: 8px; padding: 20px; margin: 24px 0;">
          <p style="margin: 0 0 12px 0; color: #1E293B; font-weight: 600; font-size: 18px;">📋 What Happens Next:</p>
          <ol style="margin: 0; padding-left: 20px; color: #1E293B; line-height: 1.8;">
            <li>We'll review your case within <strong>24 hours</strong></li>
            <li>We'll analyze your documentation, suspension type, and case complexity</li>
            <li>You'll receive a <strong>detailed assessment</strong> and custom quote based on your specific situation</li>
            <li>If any information is missing, we'll reach out via email or phone</li>
            <li>Once you approve the quote and payment is received, we start the recovery process immediately</li>
          </ol>
        </div>

        <div style="background: #FEF3C7; border: 1px solid #FCD34D; border-radius: 8px; padding: 16px; margin: 24px 0;">
          <p style="margin: 0; color: #92400E; font-size: 14px; line-height: 1.6;">
            💬 <strong>Questions?</strong> Simply reply to this email - we're here to help!
          </p>
        </div>

        <p style="color: #1E293B; line-height: 1.6; margin-top: 24px;">
          Best regards,<br>
          <strong>${config.resend.fromAdmin.split("<")[0].trim()}</strong><br>
          ${config.appName}
        </p>

        <div style="margin-top: 32px; padding-top: 24px; border-top: 1px solid #E2E8F0;">
          <p style="color: #94A3B8; font-size: 12px; margin: 0;">
            This is an automated confirmation. Your submission ID: ${intake._id}
          </p>
        </div>
      </div>
    `;

    const clientText = `
Thank You for Your Submission!

Hi ${body.firstName},

Thank you for submitting your Google My Business reinstatement request for ${body.businessName}.

✅ What We've Received:
- Your business information and suspension details
- Documentation checklist you've completed
- Your contact information

📋 What Happens Next:
1. We'll review your case within 24 hours
2. We'll analyze your documentation, suspension type, and case complexity
3. You'll receive a detailed assessment and custom quote based on your specific situation
4. If any information is missing, we'll reach out via email or phone
5. Once you approve the quote and payment is received, we start the recovery process immediately

💬 Questions? Simply reply to this email - we're here to help!

Best regards,
${config.resend.fromAdmin.split("<")[0].trim()}
${config.appName}

---
This is an automated confirmation. Your submission ID: ${intake._id}
    `;

    // Send emails (admin notification and client confirmation)
    const emailPromises = [];

    // Admin notification email
    emailPromises.push(
      sendEmail({
        to: config.resend.supportEmail,
        subject: adminSubject,
        html: adminHtml,
        text: adminText,
        replyTo: body.email,
      }).catch((error) => {
        console.error("Admin email sending error:", error);
        // Don't throw - we still want to send client email
      })
    );

    // Client confirmation email
    emailPromises.push(
      sendEmail({
        to: body.email,
        subject: clientSubject,
        html: clientHtml,
        text: clientText,
        replyTo: config.resend.supportEmail, // So client replies go to your support email
      }).catch((error) => {
        console.error("Client confirmation email sending error:", error);
        // Don't throw - submission is saved to DB
      })
    );

    // Wait for all emails (but don't fail if they do)
    await Promise.allSettled(emailPromises);

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: "Form submitted successfully. Please check your email for confirmation.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GMB Intake Form Error:", error);
    
    // If it's a validation error, return 400
    if (error.name === "ValidationError") {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
