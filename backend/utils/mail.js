const nodemailer = require("nodemailer");

// Create transporter
const transporter = nodemailer.createTransport({
  service: "Gmail", // or any email service
  auth: {
    user: process.env.EMAIL_USER, // your email harsh6387842@gmail.com
    pass: process.env.EMAIL_PASS, // your email app password zkih mwzt dxfs azoj
  },
   tls: {
    rejectUnauthorized: false, // add this
  },
});

// Send Mail function
const sendMail = async (to, subject, text, html = null) => {
  try {
    const info = await transporter.sendMail({
      from: `"Career Roadmap Generator" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    });
    console.log("Email sent: ", info.response);
  } catch (error) {
    console.error("Error sending email:", error);
  }
};

module.exports = sendMail;
