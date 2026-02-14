# Contact Form Flow Audit Report

## Executive Summary

This audit examines the homepage GMB intake form (`GMBIntakeFormPro`) and its backend API route (`/api/gmb-intake`) to identify gaps in data handling, email infrastructure, and user confirmation workflows.

## Critical Issues Found

### 1. **Field Mismatch Between Form and API** ⚠️ CRITICAL

**Problem**: The form component sends different field names than what the API expects.

**Form Sends** (`GMBIntakeFormPro.js`):
- `businessName`, `businessWebsite`, `businessAddress`, `businessType`
- `dateSuspended`, `caseId`, `previousAppeal`
- `firstName`, `lastName`, `email`
- `hasBusinessRegistration`, `hasUtilityBill`, `hasTaxDocuments`, `hasSignagePhotos`

**API Expects** (`/api/gmb-intake/route.js`):
- `fullName`, `email`, `phone`
- `businessName`, `businessAddress`, `isServiceArea`, `businessWebsite`
- `whenSuspended`, `hasAppealed`, `appealDetails`, `additionalInfo`

**Impact**: Form submissions will fail validation or lose data. The API checks for `fullName` but form sends `firstName` + `lastName`.

### 2. **No Database Storage** ⚠️ HIGH

**Problem**: Form submissions are only sent via email to admin. No database persistence.

**Impact**: 
- Data loss if email fails
- No audit trail
- Cannot track submission history
- Cannot query/analyze submissions

**Current State**: The `/api/gmb-intake` route only sends email, no database save.

### 3. **Missing Client Confirmation Email** ⚠️ HIGH

**Problem**: After form submission, clients receive NO confirmation email.

**Expected Behavior**:
- Client submits form → Receives confirmation email
- Email should confirm receipt of documents
- Email should set expectations (24-48 hour review)
- Email should mention invoice/proceeding next steps
- Email should allow reply for questions

**Current State**: Only admin receives notification email.

### 4. **Email Infrastructure Gaps** ⚠️ MEDIUM

**Problem**: Email configuration uses placeholder domains.

**Current Config** (`config.js`):
```javascript
fromNoReply: `recover.fast <noreply@dummy-email.com>`,
fromAdmin: `Arif at recover.fast <contact@dummy-email.com>`,
supportEmail: "contact@dummy-email.com",
```

**Issues**:
- Using `dummy-email.com` (not a real domain)
- Domain mismatch: config says `recover.fast` but domainName is `recover.fast`
- No SPF/DKIM setup guidance
- Reply-to handling unclear

## Detailed Findings

### Form Component Analysis

**File**: `components/GMBIntakeFormPro.js`

**Fields Collected**:
1. Business Details:
   - Business Name (required)
   - Business Website (optional)
   - Business Address (required)
   - Business Type: storefront | service-area (radio)

2. Suspension Details:
   - Date Suspended (date picker)
   - Case ID (if appealed already)
   - Previous Appeal Response (textarea)

3. Documentation Checklist:
   - Business Registration/License (checkbox)
   - Utility Bill (checkbox)
   - Tax Documents (checkbox)
   - Storefront Signage / Vehicle Photos (checkbox)

4. Contact Info:
   - First Name (required)
   - Last Name (required)
   - Email (required)

**Validation**: Client-side only (HTML5 `required` attributes)

**Success State**: Shows inline success message, no email confirmation

### API Route Analysis

**File**: `app/api/gmb-intake/route.js`

**Current Flow**:
1. Validates: `fullName`, `email`, `businessName` (but form doesn't send `fullName`)
2. Builds admin notification email
3. Sends email to `config.resend.supportEmail`
4. Returns success (even if email fails)

**Missing**:
- Database save
- Client confirmation email
- Proper field mapping
- Error handling for email failures

### Email Infrastructure

**Resend Setup** (`libs/resend.js`):
- ✅ Properly configured with `RESEND_API_KEY`
- ✅ Uses `sendEmail` helper function
- ✅ Supports `replyTo` parameter

**Config Issues**:
- ❌ Placeholder email addresses
- ❌ Domain not verified in Resend
- ❌ No guidance on SPF/DKIM setup

## Recommendations

### 1. Fix Field Mapping

**Action**: Update API route to accept form's actual field structure.

**Changes Needed**:
- Accept `firstName` + `lastName` (combine to `fullName` internally)
- Map `businessType` to `isServiceArea` logic
- Map `dateSuspended` to `whenSuspended`
- Map `previousAppeal` to `appealDetails`
- Handle document checkboxes (`hasBusinessRegistration`, etc.)

### 2. Add Database Storage

**Action**: Create/update Lead model to store GMB intake submissions.

**Schema Should Include**:
- Contact: firstName, lastName, email
- Business: businessName, businessWebsite, businessAddress, businessType
- Suspension: dateSuspended, caseId, previousAppeal
- Documents: hasBusinessRegistration, hasUtilityBill, hasTaxDocuments, hasSignagePhotos
- Metadata: submittedAt, status (new, reviewed, contacted, etc.)

**Implementation**: Save to database before sending emails.

### 3. Implement Client Confirmation Email

**Action**: Send professional confirmation email to client after submission.

**Email Should Include**:
- Subject: "We've Received Your GMB Reinstatement Request"
- Confirmation of document receipt
- Next steps (24-48 hour review)
- Invoice/proceeding mention
- Reply-to capability
- Professional branding

**Template Structure**:
```
Subject: We've Received Your GMB Reinstatement Request - [Business Name]

Hi [FirstName],

Thank you for submitting your Google My Business reinstatement request for [Business Name].

✅ What We've Received:
- Your business information and suspension details
- Documentation checklist you've completed
- Contact information

📋 What Happens Next:
1. Our team will review your case within 24-48 hours
2. We'll analyze your documentation and suspension details
3. If any information is missing, we'll reach out via email
4. Once complete, we'll send you an invoice for $799 if you'd like to proceed
5. After payment, we start the recovery process immediately

💬 Questions?
Simply reply to this email - we're here to help!

Best regards,
[Your Name] at [Company Name]
```

### 4. Email Domain Setup

**Required Email Addresses**:

1. **Primary Contact** (`contact@recover.fast` or `contact@yourdomain.com`):
   - Receives form submissions (admin notifications)
   - Should be monitored daily
   - Reply-to should be set to this for client emails

2. **No-Reply** (`noreply@recover.fast`):
   - For automated system emails (if needed)
   - Not for client confirmations (use contact email with reply-to)

**Domain Setup Requirements**:

1. **Resend Domain Verification**:
   - Add domain to Resend dashboard
   - Add DNS records (SPF, DKIM) as provided by Resend
   - Verify domain ownership

2. **DNS Records** (example for `recover.fast`):
   ```
   TXT record: v=spf1 include:resend.com ~all
   TXT record: [DKIM record from Resend]
   ```

3. **Email Routing**:
   - Set up email forwarding if using external email provider
   - Or use Resend's inbound email feature
   - Ensure replies to `contact@recover.fast` reach your inbox

**Recommended Setup**:
- Use `contact@recover.fast` for all client-facing emails
- Set `replyTo: clientEmail` so replies go to client
- Monitor `contact@recover.fast` for incoming form submissions

### 5. Additional Improvements

**Error Handling**:
- Save to database even if email fails
- Log email failures for retry
- Return appropriate error messages

**Validation**:
- Server-side validation for all fields
- Sanitize inputs
- Validate email format
- Check for duplicate submissions (optional)

**Analytics**:
- Track submission source (homepage, blog, etc.)
- Monitor form completion rates
- Track email delivery success

## Implementation Priority

1. **P0 (Critical)**: Fix field mapping mismatch
2. **P0 (Critical)**: Add client confirmation email
3. **P1 (High)**: Add database storage
4. **P2 (Medium)**: Set up proper email domain
5. **P3 (Low)**: Add analytics/improvements

## Next Steps

1. Update API route to match form fields
2. Create/update Lead model for GMB intake
3. Implement confirmation email template
4. Add database save before emails
5. Update config with real email addresses
6. Set up Resend domain verification
7. Test end-to-end flow

