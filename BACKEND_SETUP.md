# Backend Setup Instructions

Your contact form now has a working backend! Here's how to set it up:

## 🎯 What Was Created

1. **Serverless API** (`api/contact.ts`) - Handles form submissions
2. **Email Integration** - Sends emails via Resend
3. **Auto-Reply** - Automatically responds to users
4. **Error Handling** - Proper validation and error messages

---

## 🚀 Setup Steps

### Step 1: Get Resend API Key (FREE)

1. Go to **https://resend.com**
2. Sign up for a free account
3. Verify your email
4. Go to **API Keys** section
5. Click **"Create API Key"**
6. Copy your API key (starts with `re_`)

**Free tier includes:**
- ✅ 100 emails/day
- ✅ 3,000 emails/month
- ✅ Perfect for contact forms!

---

### Step 2: Add Environment Variables to Vercel

1. Go to your Vercel dashboard:
   ```
   https://vercel.com/gyde123s-projects/physician-revenue-boost-main
   ```

2. Click **Settings** → **Environment Variables**

3. Add these two variables:

   **Variable 1:**
   - Name: `RESEND_API_KEY`
   - Value: `re_xxxxxxxxxxxxx` (your actual API key)
   - Environments: ✓ Production, ✓ Preview, ✓ Development

   **Variable 2:**
   - Name: `TO_EMAIL`
   - Value: `your-email@example.com` (where you want to receive contact form submissions)
   - Environments: ✓ Production, ✓ Preview, ✓ Development

4. Click **Save**

---

### Step 3: Redeploy Your Site

Run this command to deploy with the new backend:

```bash
git add .
git commit -m "Add backend API for contact form"
git push
vercel --prod
```

---

## ✅ How It Works

### When Someone Submits the Form:

1. **Frontend** sends data to `/api/contact`
2. **Backend** validates the data (name, email, message required)
3. **Email sent to you** with all form details
4. **Auto-reply sent to user** thanking them
5. **Success message** shows on the website

### Email You Receive:
```
Subject: New Contact: John Smith - Smith Medical Practice

Name: John Smith
Email: john@example.com
Phone: (555) 123-4567
Practice: Smith Medical Practice

Message:
I'm interested in your revenue cycle management services...

Submitted at: 10/8/2025, 9:30:00 PM
```

### Email User Receives:
```
Subject: Thank You for Contacting Physician Revenue Group

Dear John Smith,

We've received your message and appreciate you taking the time to contact us.

One of our revenue cycle specialists will review your inquiry and get back to you within 24 hours.

Best regards,
Physician Revenue Group Team
```

---

## 🔧 Testing Locally

1. Create a `.env` file in your project root:
   ```
   RESEND_API_KEY=re_xxxxxxxxxxxxx
   TO_EMAIL=your-email@example.com
   ```

2. Run the dev server:
   ```bash
   npm run dev
   ```

3. Test the contact form at `http://localhost:8081/contact`

---

## 📊 Features Included

- ✅ **Email Validation** - Checks for valid email format
- ✅ **Required Fields** - Name, email, and message must be filled
- ✅ **Loading State** - Button shows "Sending..." while processing
- ✅ **Error Handling** - Shows helpful messages if something goes wrong
- ✅ **Auto-Reply** - Professional response sent immediately
- ✅ **Reply-To Header** - You can reply directly from your email
- ✅ **Timestamps** - Know when each form was submitted
- ✅ **Mobile Friendly** - Works on all devices

---

## 🎨 Customization

### Change Email Template

Edit `api/contact.ts` and modify the `emailBody` and auto-reply sections.

### Change "From" Email

Once you verify your domain with Resend, update:
```typescript
from: 'Contact Form <contact@yourdomain.com>'
```

### Add More Fields

1. Add field to `src/pages/Contact.tsx`
2. Add to `ContactFormData` interface in `api/contact.ts`
3. Include in email template

---

## ❓ Troubleshooting

### Form Not Sending?
- Check environment variables are set in Vercel
- Check browser console for errors
- Verify Resend API key is valid

### Not Receiving Emails?
- Check spam folder
- Verify `TO_EMAIL` is correct
- Check Resend dashboard for delivery logs

### Need Help?
- Resend docs: https://resend.com/docs
- Vercel docs: https://vercel.com/docs/functions

---

## 🔐 Security

- ✅ API key stored securely in environment variables
- ✅ Rate limiting handled by Vercel
- ✅ Input validation on backend
- ✅ No sensitive data in frontend code
- ✅ CORS handled by Vercel

Your contact form is now production-ready! 🎉
