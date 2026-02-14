# Email Setup Guide for Contact Form Confirmations

## Overview

This guide explains what business email addresses you need to set up to send confirmation emails to clients after they submit the GMB intake form on your homepage.

## Required Email Addresses

### 1. Primary Contact Email: `contact@gmbrescue.com`

**Purpose**: 
- Receives admin notifications when clients submit the form
- Used as the "From" address for client confirmation emails
- Clients can reply to this address with questions

**Setup**:
1. **In Resend Dashboard**:
   - Go to Resend Dashboard → Domains
   - Add your domain: `gmbrescue.com`
   - Follow Resend's instructions to add DNS records (SPF, DKIM)
   - Verify domain ownership

2. **DNS Records** (add these to your domain's DNS):
   ```
   TXT record: v=spf1 include:resend.com ~all
   TXT record: [DKIM record provided by Resend]
   ```

3. **Email Routing** (choose one):
   - **Option A**: Use Resend's inbound email feature to forward to your personal email
   - **Option B**: Set up email forwarding from your domain registrar to forward `contact@gmbrescue.com` to your personal email
   - **Option C**: Use a service like Google Workspace or Microsoft 365 to receive emails at `contact@gmbrescue.com`

**Current Config**:
```javascript
fromAdmin: `Arif at GMB Rescue <contact@gmbrescue.com>`,
supportEmail: "contact@gmbrescue.com",
```

### 2. No-Reply Email: `noreply@gmbrescue.com` (Optional)

**Purpose**: 
- For automated system emails that don't require replies
- Currently not used for client confirmations (we use `contact@gmbrescue.com` with reply-to)

**Setup**: Same as above, but typically you don't need to receive emails at this address.

**Current Config**:
```javascript
fromNoReply: `GMB Rescue <noreply@gmbrescue.com>`,
```

## Email Flow After Form Submission

### What Happens:

1. **Client submits form** → Data saved to MongoDB (`GMBIntake` collection)
2. **Two emails are sent**:
   - **Admin Notification** → Sent to `contact@gmbrescue.com`
     - Contains all form submission details
     - Reply-to set to client's email
   - **Client Confirmation** → Sent to client's email
     - Confirms receipt of documents
     - Sets expectations (24-48 hour review)
     - Mentions invoice ($799) and next steps
     - Reply-to set to `contact@gmbrescue.com` (so replies come to you)

### Email Content:

**Client Confirmation Email Includes**:
- ✅ Confirmation that documents were received
- 📋 Next steps (24-48 hour review timeline)
- 💰 Invoice mention ($799 if they want to proceed)
- 💬 Reply capability (they can reply with questions)

## Step-by-Step Setup Instructions

### Step 1: Set Up Resend Domain

1. Go to [Resend Dashboard](https://resend.com/domains)
2. Click "Add Domain"
3. Enter: `gmbrescue.com`
4. Resend will provide DNS records to add:
   - SPF record (TXT)
   - DKIM record (TXT)
   - DMARC record (optional but recommended)

### Step 2: Add DNS Records

1. Go to your domain registrar (where you bought `gmbrescue.com`)
2. Navigate to DNS settings
3. Add the TXT records provided by Resend:
   ```
   Type: TXT
   Name: @ (or your domain)
   Value: [SPF record from Resend]
   TTL: 3600
   ```
   ```
   Type: TXT
   Name: [DKIM selector from Resend]
   Value: [DKIM value from Resend]
   TTL: 3600
   ```

4. Wait for DNS propagation (can take up to 48 hours, usually much faster)

### Step 3: Verify Domain in Resend

1. Go back to Resend Dashboard
2. Click "Verify" on your domain
3. Once verified, you can send emails from `@gmbrescue.com`

### Step 4: Set Up Email Receiving (for `contact@gmbrescue.com`)

**Option A: Email Forwarding (Easiest)**
1. In your domain registrar, set up email forwarding
2. Forward `contact@gmbrescue.com` → `your-personal-email@gmail.com`
3. You'll receive all form submissions and client replies

**Option B: Resend Inbound Email**
1. In Resend Dashboard, enable inbound email
2. Set up webhook to receive emails
3. Process emails programmatically

**Option C: Professional Email Service**
1. Set up Google Workspace or Microsoft 365
2. Create mailbox: `contact@gmbrescue.com`
3. Access emails through Gmail/Outlook

### Step 5: Update Environment Variables

Make sure you have `RESEND_API_KEY` in your `.env.local`:
```bash
RESEND_API_KEY=re_xxxxxxxxxxxxx
```

### Step 6: Test the Flow

1. Submit the form on your homepage
2. Check that you receive admin notification at `contact@gmbrescue.com`
3. Check that client receives confirmation email
4. Test replying to client email (should come to `contact@gmbrescue.com`)

## Email Configuration in Code

The email configuration is in `config.js`:

```javascript
resend: {
  fromNoReply: `GMB Rescue <noreply@gmbrescue.com>`,
  fromAdmin: `Arif at GMB Rescue <contact@gmbrescue.com>`,
  supportEmail: "contact@gmbrescue.com",
}
```

**Important Notes**:
- `fromAdmin` is used for client-facing emails (confirmations)
- `supportEmail` is where admin notifications are sent
- Both currently use `contact@gmbrescue.com` (you can change if needed)
- The "From" name (`Arif at GMB Rescue`) can be customized

## Troubleshooting

### Emails Not Sending

1. **Check Resend API Key**: Ensure `RESEND_API_KEY` is set in `.env.local`
2. **Check Domain Verification**: Domain must be verified in Resend
3. **Check DNS Records**: SPF and DKIM records must be added and propagated
4. **Check Resend Dashboard**: Look for error messages in Resend logs

### Emails Going to Spam

1. **Verify SPF/DKIM**: Both must be properly configured
2. **Add DMARC Record**: Helps with deliverability
3. **Warm Up Domain**: Start with low volume, gradually increase
4. **Check Content**: Avoid spam trigger words, use proper formatting

### Not Receiving Replies

1. **Check Reply-To**: Client emails have `replyTo: contact@gmbrescue.com`
2. **Check Email Forwarding**: If using forwarding, ensure it's set up correctly
3. **Check Spam Folder**: Replies might be going to spam

## Best Practices

1. **Monitor `contact@gmbrescue.com` Daily**: This is where form submissions and client replies come
2. **Respond Within 24 Hours**: Set expectations in confirmation email
3. **Use Professional Email**: Consider Google Workspace for better deliverability
4. **Test Regularly**: Submit test forms to ensure everything works
5. **Keep Records**: All submissions are saved to MongoDB, but emails serve as backup

## Summary

**What You Need**:
- ✅ Domain: `gmbrescue.com` (already have)
- ✅ Resend account with API key
- ✅ DNS access to add SPF/DKIM records
- ✅ Email receiving setup for `contact@gmbrescue.com`

**What Happens After Setup**:
- ✅ Clients receive confirmation emails automatically
- ✅ You receive admin notifications for each submission
- ✅ Clients can reply directly to your email
- ✅ All submissions saved to database

**Time to Set Up**: ~30 minutes (mostly waiting for DNS propagation)

