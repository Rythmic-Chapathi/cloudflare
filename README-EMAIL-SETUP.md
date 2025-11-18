# Email Setup Guide

## Option 1: Resend (Recommended - Easy Setup)

Resend is a modern email API that's much easier to set up than Gmail SMTP.

### Steps:

1. **Sign up for Resend** (free tier available):
   - Go to https://resend.com
   - Sign up for a free account
   - Verify your email

2. **Get your API Key**:
   - Go to https://resend.com/api-keys
   - Click "Create API Key"
   - Give it a name (e.g., "Peak Designs")
   - Copy the API key (starts with `re_`)

3. **Add to `.env.local`**:
   ```env
   RESEND_API_KEY=re_your_api_key_here
   RESEND_FROM_EMAIL=Peak Designs <noreply@yourdomain.com>
   ```

   **Note**: For the free tier, you can use `onboarding@resend.dev` as the from email initially, but you'll need to verify your domain for production.

4. **Restart your dev server**:
   ```bash
   npm run dev
   ```

That's it! The contact form should now work.

---

## Option 2: Gmail SMTP (If you prefer Gmail)

If you want to stick with Gmail, you need to use an **App Password** (not your regular password).

### Steps:

1. **Enable 2-Step Verification**:
   - Go to https://myaccount.google.com/security
   - Enable "2-Step Verification" if not already enabled

2. **Generate App Password**:
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and "Other (Custom name)"
   - Enter "Peak Designs" as the name
   - Click "Generate"
   - Copy the 16-character password (no spaces)

3. **Add to `.env.local`**:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-16-char-app-password
   SMTP_FROM=your-email@gmail.com
   ```

4. **Restart your dev server**

---

## Troubleshooting

### Resend Issues:
- Make sure your API key is correct
- Check that you've verified your email in Resend
- For production, verify your domain in Resend dashboard

### Gmail Issues:
- Make sure you're using an App Password, not your regular password
- Ensure 2-Step Verification is enabled
- Try using port 465 with `secure: true` if 587 doesn't work

---

## Current Setup

The project is currently configured to use **Resend** (recommended). If you want to switch back to Gmail SMTP, you'll need to:
1. Install nodemailer: `npm install nodemailer`
2. Update `app/api/contact/route.ts` to use nodemailer instead of Resend

