import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json()

    // Validate input
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Check if Resend API key exists
    if (!process.env.RESEND_API_KEY) {
      console.error('Resend API key missing. Please set RESEND_API_KEY in .env.local')
      return NextResponse.json(
        { 
          error: 'Email service not configured. Please contact rithwik.kothapalli@gmail.com directly or configure Resend API key.',
          details: 'Missing RESEND_API_KEY in environment variables'
        },
        { status: 500 }
      )
    }

    // Send email using Resend
    // Note: replyTo is set to the form submitter's email so you can reply directly
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'Peak Designs <onboarding@resend.dev>',
      to: 'rithwik.kothapalli@gmail.com',
      replyTo: email, // This allows you to reply directly to the person who submitted the form
      subject: `New Contact Form Submission from ${name} - Peak Designs`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #fefdfb; padding: 20px;">
          <div style="background-color: #ffffff; border-radius: 16px; padding: 32px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06); border: 1px solid #e8e4dd;">
            <h2 style="color: #d54f38; border-bottom: 2px solid #fbd5cc; padding-bottom: 12px; margin-bottom: 24px; font-size: 24px; font-weight: 600;">
              ☕ New Contact Form Submission
            </h2>
            <div style="background-color: #fdf9f3; padding: 20px; border-radius: 12px; margin: 20px 0; border-left: 4px solid #e86b54;">
              <p style="margin: 8px 0; color: #474039; font-size: 16px;"><strong style="color: #7d6342;">Name:</strong> ${name}</p>
              <p style="margin: 8px 0; color: #474039; font-size: 16px;"><strong style="color: #7d6342;">Email:</strong> <a href="mailto:${email}" style="color: #d54f38; text-decoration: none;">${email}</a></p>
            </div>
            <div style="background-color: #ffffff; padding: 20px; border-left: 4px solid #e86b54; margin: 20px 0; border-radius: 8px;">
              <p style="color: #7d6342; font-weight: 600; margin-bottom: 12px; font-size: 16px;"><strong>Message:</strong></p>
              <p style="white-space: pre-wrap; line-height: 1.8; color: #474039; font-size: 15px;">${message}</p>
            </div>
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e8e4dd; color: #9d9080; font-size: 13px; text-align: center;">
              <p style="margin: 0;">This email was sent from the Peak Designs contact form.</p>
              <p style="margin: 8px 0 0 0; color: #7d7164;">💡 <strong>Tip:</strong> Reply to this email to respond directly to ${name}!</p>
            </div>
          </div>
        </div>
      `,
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json(
        { 
          error: 'Failed to send email. Please try again later.',
          details: error.message || 'Unknown error'
        },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { message: 'Email sent successfully' },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Error sending email:', error)
    return NextResponse.json(
      { 
        error: error.message || 'Failed to send email. Please try again later.',
        details: error.code || 'Unknown error'
      },
      { status: 500 }
    )
  }
}

