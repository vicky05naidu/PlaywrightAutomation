const { authenticator } = require('otplib');

function generateOTP() {

    const secret = process.env.SF_TOTP_SECRET;

    return authenticator.generate(secret);

}

module.exports = { generateOTP };