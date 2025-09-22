import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email: rawEmail, message } = await req.json();
    const email = rawEmail.trim(); // remove whitespace

    // 1️⃣ Send mail to YOU
    try {
      await resend.emails.send({
        from: "Jugantar Chakraborty <onboarding@resend.dev>",
        to: "jugantarchakraborty@gmail.com",
        subject: "New Contact Form Submission from Portfolio",
        html: `
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong> ${message || "None"}</p>
        `,
      });
      console.log("Notification email sent to yourself successfully.");
    } catch (err) {
      console.error("Error sending email to yourself:", err);
    }

    // 2️⃣ Send feedback mail to the SENDER
    try {
      await resend.emails.send({
        from: "Jugantar Chakraborty <onboarding@resend.dev>", // verified sender
        to: email,
        subject: "Thanks for contacting me!",
        html: `
          <p>Hi ${name},</p>
          <p>Thank you for reaching out! I have received your message and will get back to you soon.</p>
          <p><em>Your Message:</em> ${message || "No message provided."}</p>
          <br/>
          <p>Best regards,<br/>Jugantar Chakraborty</p>
        `,
      });
      console.log("Feedback email sent to the user successfully.");
    } catch (err) {
      console.error("Error sending feedback email to user:", err);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error in contact API:", error);
    return NextResponse.json({ success: false, error });
  }
}
