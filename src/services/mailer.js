import { createTransport } from "nodemailer";

const transporter = createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.PASS_USER,
  },
});

export async function sendMail(to, html) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject: "Welcome to Inn Box!",
    html: html,
  };
  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`Email sent: ${info.response}`);
  } catch (error) {
    console.log(`An error ocurred: ${error.message}`);
  }
}
