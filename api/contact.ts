import type { VercelRequest, VercelResponse } from '@vercel/node';

interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  practice?: string;
  message: string;
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, phone, practice, message }: ContactFormData = req.body;

    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({ 
        error: 'Missing required fields: name, email, and message are required' 
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email address' });
    }

    // Send email using Resend
    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const TO_EMAIL = process.env.TO_EMAIL || 'info@physicianrevenuegroup.com';

    if (!RESEND_API_KEY) {
      console.error('RESEND_API_KEY not configured');
      return res.status(500).json({ 
        error: 'Email service not configured. Please contact administrator.' 
      });
    }

    // Prepare email content
    const emailBody = `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
      ${practice ? `<p><strong>Practice:</strong> ${practice}</p>` : ''}
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, '<br>')}</p>
      <hr>
      <p><small>Submitted at: ${new Date().toLocaleString()}</small></p>
    `;

    // Send email via Resend API
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'Acme <onboarding@resend.dev>', // Using Resend's test domain
        to: TO_EMAIL,
        subject: `New Contact: ${name} - ${practice || 'No Practice Name'}`,
        html: emailBody,
        reply_to: email,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Resend API error:', errorData);
      return res.status(500).json({ 
        error: 'Failed to send email. Please try again or contact us directly.',
        details: errorData
      });
    }

    const data = await response.json();
    console.log('Email sent successfully:', data);

    // Send auto-reply to the user
    try {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: 'Acme <onboarding@resend.dev>', // Using Resend's test domain
          to: email,
          subject: 'Thank You for Contacting Physician Revenue Group',
          html: `
            <h2>Thank You for Reaching Out!</h2>
            <p>Dear ${name},</p>
            <p>We've received your message and appreciate you taking the time to contact us.</p>
            <p>One of our revenue cycle specialists will review your inquiry and get back to you within 24 hours.</p>
            <p>In the meantime, feel free to explore our services at <a href="https://physician-revenue-boost-main-9eof07819-gyde123s-projects.vercel.app">our website</a>.</p>
            <br>
            <p>Best regards,<br>
            <strong>Physician Revenue Group Team</strong></p>
            <hr>
            <p><small>This is an automated response. Please do not reply to this email.</small></p>
          `,
        }),
      });
    } catch (autoReplyError) {
      // Don't fail the whole request if auto-reply fails
      console.error('Auto-reply failed:', autoReplyError);
    }

    return res.status(200).json({ 
      success: true,
      message: 'Thank you! We will get back to you within 24 hours.' 
    });

  } catch (error) {
    console.error('Contact form error:', error);
    return res.status(500).json({ 
      error: 'Failed to send message. Please try again or contact us directly.' 
    });
  }
}
