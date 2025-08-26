const express = require('express');
const app = express();
const cron = require('node-cron');
require('dotenv').config();
const nodemailer = require('nodemailer');
const PORT = process.env.PORT || 3000;
const transporter = require('./transporter');

app.use(express.json());

const quotes = [
    "The best way to get started is to quit talking and begin doing. - Walt Disney",
    "Don't let yesterday take up too much of today. - Will Rogers",
    "It's not whether you get knocked down, it's whether you get up. - Vince Lombardi",
    "If you are working on something exciting, it will keep you motivated. - Unknown",
    "Success is not in what you have, but who you are. - Bo Bennett",
    "The harder you work for something, the greater you'll feel when you achieve it. - Unknown",
    "Dream bigger. Do bigger. - Unknown",
    "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
    "Great things never come from comfort zones. - Unknown",
    "Push yourself, because no one else is going to do it for you. - Unknown"
]


const mailOptions = {
  from: process.env.EMAIL_USER,
  to: process.env.TO_EMAIL,
  subject: 'Test Email',
  text: 'Hello! This is a test email from my Node app.'
};



// function to get a random quote
function getRandomQuote() {
    const index = Math.floor(Math.random() * quotes.length);
    return quotes[index];
};

// Cron set up
// testing by setting cron to run every minute 
cron.schedule('0 9 * * *', () => {
    const quote = getRandomQuote();
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.TO_EMAIL,
        subject: 'Your Daily Motivational Quote',
        text: quote
    };
    transporter.sendMail(mailOptions, (err, info) => {
        if (err) {
            console.error('Error sending email:', err);
        } else {
            console.log('Email sent:', info.response);
        }
    });
},{
    scheduled: true,
    timezone: "Africa/Lagos"
}
);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})