const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'sarmandeep211@gmail.com',
    pass: 'aesr gjnf dlpe xfqr', 
  },
});

const sendWelcomeEmail = async (email) => {
  const mailOptions = {
    from: 'sarmandeep211@gmail.com',
    to: email,
    subject: 'Welcome to DEV@Deakin!',
    text: 'Thank you for subscribing to our newsletter.',
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.response);
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

app.post('/api/subscribe', async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ message: 'Please provide a valid email' });
  }

  await sendWelcomeEmail(email);
  res.status(200).json({ message: 'Subscription successful! Welcome email sent.' });
});

app.listen(PORT, () => {
  console.log(`Server running at: http://localhost:${PORT}`);
});
