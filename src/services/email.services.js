require('dotenv').config();
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

// Verify the connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('Error connecting to email server:', error);
  } else {
    console.log('Email server is ready to send messages');
  }
});

// Function to send email
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Your Name" <${process.env.EMAIL_USER}>`, // sender address
      to, // list of receivers
      subject, // Subject line
      text, // plain text body
      html, // html body
    });

    console.log('Message sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

async function sendRegistrationEmail(userEmail, name) {
    const subject = "Welcome to Backend Ledger! 🎉";

    const text = `Hi ${name},

Welcome to Backend Ledger!

Your account has been successfully created. We're excited to have you with us.

You can now get started with a smarter, simpler way to manage your banking activities.

We're glad you're here!

Best regards,
Team Backend Ledger`;

    const html = `
        <div style="background-color: #f4f6f9; padding: 40px 15px; font-family: Arial, sans-serif;">

            <div style="max-width: 560px; margin: auto; background-color: #ffffff; border-radius: 12px; overflow: hidden;">

                <div style="background-color: #142d4e; padding: 30px; text-align: center;">
                    <h1 style="color: #ffffff; margin: 0; font-size: 26px; letter-spacing: 1px;">
                        BACKEND LEDGER
                    </h1>
                    <p style="color: #b8c9dc; margin: 8px 0 0; font-size: 13px;">
                        Banking made simpler.
                    </p>
                </div>

                <div style="padding: 35px 30px; color: #333333;">

                    <h2 style="color: #142d4e; margin-top: 0; font-size: 23px;">
                        Welcome aboard, ${name}!
                    </h2>

                    <p style="font-size: 15px; line-height: 1.7;">
                        We're delighted to have you with us.
                        Your account has been successfully created.
                    </p>

                    <div style="background-color: #f1f6fc; border-left: 4px solid #2878c8; padding: 18px; margin: 25px 0;">
                        <p style="margin: 0; color: #142d4e; font-size: 15px; font-weight: bold;">
                            You're all set!
                        </p>
                        <p style="margin: 8px 0 0; color: #526579; font-size: 14px; line-height: 1.6;">
                            Start exploring a simpler and more convenient way to manage your banking activities.
                        </p>
                    </div>

                    <p style="font-size: 15px; line-height: 1.7;">
                        At Backend Ledger, we're focused on making your banking experience
                        smooth, reliable, and secure.
                    </p>

                    <p style="font-size: 15px; line-height: 1.7;">
                        Thank you for choosing us. We look forward to being part of your journey.
                    </p>

                    <p style="margin-top: 30px; font-size: 14px; line-height: 1.6;">
                        Warm regards,<br>
                        <strong style="color: #142d4e;">Team Backend Ledger</strong>
                    </p>

                </div>

                <div style="background-color: #f4f6f9; padding: 20px; text-align: center;">
                    <p style="font-size: 12px; color: #8995a3; margin: 0;">
                        © ${new Date().getFullYear()} Backend Ledger. All rights reserved.
                    </p>
                    <p style="font-size: 11px; color: #a0aab5; margin: 8px 0 0;">
                        This is an automated message. Please do not reply.
                    </p>
                </div>

            </div>
        </div>
    `;

    await sendEmail(userEmail, subject, text, html);
}

async function sendTransactionEmail(userEmail, name, amount, toAccount) {
    const subject = "Transaction Successful!";

    const text = `Hello ${name},
Your transaction of ₹${amount} to account ${toAccount} was successful.`;

    const html = `
        <div style="font-family: Arial; padding: 20px;">
            <h2 style="color: green;">Transaction Successful!</h2>
            <p>Hello ${name},</p>
            <p>Your transaction has been completed successfully.</p>
            <h2>₹${amount}</h2>
            <p>Recipient Account: ${toAccount}</p>
            <p>Thank you for banking with us!</p>
        </div>
    `;

    await sendEmail(userEmail, subject, text, html);
}


async function sendTransactionFailureEmail(userEmail, name, amount, toAccount) {
    const subject = "Transaction Failed!";

    const text = `Hello ${name},
Unfortunately, your transaction of ₹${amount} to account ${toAccount} failed.`;

    const html = `
        <div style="font-family: Arial; padding: 20px;">
            <h2 style="color: red;">Transaction Failed!</h2>
            <p>Hello ${name},</p>
            <p>Unfortunately, your transaction could not be completed.</p>
            <h2>₹${amount}</h2>
            <p>Recipient Account: ${toAccount}</p>
            <p>Please contact support if money was debited.</p>
        </div>
    `;

    await sendEmail(userEmail, subject, text, html);
}

  


module.exports = {

  sendRegistrationEmail,
  sendTransactionEmail,
  sendTransactionFailureEmail

};


