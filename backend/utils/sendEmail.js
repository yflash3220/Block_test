// const nodeMailer = require('nodemailer');
const sgMail = require('@sendgrid/mail')

// Only set API key if it's valid
if (process.env.SENDGRID_API_KEY && process.env.SENDGRID_API_KEY.startsWith('SG.')) {
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);
} else {
    console.warn('SendGrid API key is not valid or not set. Email functionality will be disabled.');
}

const sendEmail = async (options) => {
    // Check if SendGrid is properly configured
    if (!process.env.SENDGRID_API_KEY || !process.env.SENDGRID_API_KEY.startsWith('SG.')) {
        console.warn('SendGrid not configured. Email not sent to:', options.email);
        return Promise.resolve();
    }

    const msg = {
        to: options.email,
        from: process.env.SENDGRID_MAIL,
        templateId: options.templateId,
        dynamic_template_data: options.data,
    }
    
    return sgMail.send(msg).then(() => {
        console.log('Email Sent to:', options.email)
    }).catch((error) => {
        console.error('SendGrid Error:', error)
        throw error;
    });
};

module.exports = sendEmail;