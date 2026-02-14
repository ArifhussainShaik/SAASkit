import { NextResponse } from "next/server";
import { Resend } from "resend";
import config from "@/config";

export async function POST(req) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const body = await req.json();
    const { name, email, businessName, articleSlug, articleTitle } = body;

    // Validate required fields
    if (!name || !email || !businessName) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Send email notification
    await resend.emails.send({
      from: config.resend.fromNoReply,
      to: config.resend.supportEmail,
      replyTo: email,
      subject: `New Blog Lead: ${businessName} (from "${articleTitle}")`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #4F46E5;">🎯 New Blog Lead from Article</h2>

          <div style="background: #F8FAFC; border-left: 4px solid #4F46E5; padding: 16px; margin: 20px 0;">
            <p style="margin: 0; color: #64748B; font-size: 14px;">FROM ARTICLE</p>
            <p style="margin: 8px 0 0 0; font-weight: 600; color: #1E293B;">${articleTitle}</p>
            <p style="margin: 4px 0 0 0; color: #94A3B8; font-size: 13px;">Slug: ${articleSlug}</p>
          </div>

          <h3 style="color: #1E293B; margin-top: 24px;">Contact Information</h3>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #64748B; width: 140px;">Name:</td>
              <td style="padding: 8px 0; color: #1E293B; font-weight: 500;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748B;">Email:</td>
              <td style="padding: 8px 0; color: #1E293B; font-weight: 500;">
                <a href="mailto:${email}" style="color: #4F46E5; text-decoration: none;">${email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748B;">Business Name:</td>
              <td style="padding: 8px 0; color: #1E293B; font-weight: 500;">${businessName}</td>
            </tr>
          </table>

          <div style="background: #FEF3C7; border: 1px solid #FCD34D; border-radius: 8px; padding: 16px; margin-top: 24px;">
            <p style="margin: 0; color: #92400E; font-size: 14px;">
              ⚡ <strong>Action Required:</strong> This lead came from reading your blog content.
              They're likely researching their suspension issue. Respond within 24 hours with a
              personalized assessment offer.
            </p>
          </div>

          <div style="margin-top: 32px; padding-top: 24px; border-top: 1px solid #E2E8F0;">
            <p style="color: #94A3B8; font-size: 13px; margin: 0;">
              Sent from ${config.appName} Blog Lead Capture
            </p>
          </div>
        </div>
      `,
    });

    return NextResponse.json(
      { message: "Lead submitted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Blog lead submission error:", error);
    return NextResponse.json(
      { error: "Failed to submit lead" },
      { status: 500 }
    );
  }
}
