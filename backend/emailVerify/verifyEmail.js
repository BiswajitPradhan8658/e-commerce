import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

export const sendVerificationEmail = async (
  userEmail,
  clientName,
  otpCode
) => {

  try {

    const transporter = nodemailer.createTransport({

      host: "smtp.gmail.com",

      port: 465,

      secure: true,

      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      },

      tls: {
        rejectUnauthorized: false
      }

    });

    const mailOptions = {

      from: `"eKart Support" <${process.env.EMAIL_USER}>`,

      to: userEmail,

      subject: "Verify Your eKart Account",

      html: `
        <div style="font-family: Arial; padding:20px;">

          <h2>Welcome to eKart</h2>

          <p>Hello ${clientName},</p>

          <p>Your OTP is:</p>

          <h1 style="color:green; letter-spacing:5px;">
            ${otpCode}
          </h1>

          <p>This OTP expires in 10 minutes.</p>

        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);

    console.log("✅ Email sent:", info.response);

    return true;

  } catch (error) {

    console.log("❌ Full Email Error:", error);

    throw new Error(error.message);
  }
};