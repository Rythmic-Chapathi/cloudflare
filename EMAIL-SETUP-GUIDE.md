# Email Setup Guide for Two-Way Communication

## Current Setup

Right now, your contact form:
- ✅ **Sends emails TO**: `rithwik.kothapalli@gmail.com`
- ✅ **Sets replyTo**: The email address of the person who filled out the form
- ⚠️ **From address**: `onboarding@resend.dev` (test email, can't send from it)

## How It Works Now

When someone submits the contact form:
1. You receive an email at `rithwik.kothapalli@gmail.com`
2. The email has `replyTo` set to the submitter's email
3. **When you reply**, your email client will automatically send to the submitter's email address

**This already works!** Just reply to the email you receive, and it will go to the person who submitted the form.

## Making It More Professional (Optional)

If you want a professional "from" address (like `hello@peakdesigns.com`), you need to:

### Step 1: Get a Domain
- Purchase a domain (e.g., `peakdesigns.com`) from a registrar like:
  - Namecheap
  - Google Domains
  - Cloudflare
  - GoDaddy

### Step 2: Verify Domain in Resend
1. Go to https://resend.com/domains
2. Click "Add Domain"
3. Enter your domain (e.g., `peakdesigns.com`)
4. Add the DNS records Resend provides to your domain's DNS settings
5. Wait for verification (usually a few minutes)

### Step 3: Update Your .env.local

```env
RESEND_API_KEY=re_your_api_key_here
RESEND_FROM_EMAIL=Peak Designs <hello@peakdesigns.com>
```

### Step 4: Restart Your Server

```bash
npm run dev
```

## Quick Test

1. Submit the contact form on your site
2. Check your Gmail inbox (`rithwik.kothapalli@gmail.com`)
3. **Reply to the email** - it should automatically go to the person who submitted the form!

## Troubleshooting

**Q: I'm not receiving emails**
- Check your spam folder
- Verify `RESEND_API_KEY` is set correctly in `.env.local`
- Check the Resend dashboard for delivery status

**Q: When I reply, it doesn't work**
- Make sure your email client (Gmail) is using the "Reply" button, not "Reply All"
- The `replyTo` field should automatically work in most email clients

**Q: I want to use my own domain**
- Follow Steps 1-4 above
- This requires purchasing a domain and setting up DNS records

## Current Status

✅ **You can already reply to form submissions!** The `replyTo` field is set correctly. Just reply to any email you receive from the contact form, and it will go to the person who submitted it.

The only limitation is the "from" address shows as `onboarding@resend.dev`, but this doesn't affect functionality - you can still receive and reply to emails perfectly fine.

