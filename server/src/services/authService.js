const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const hashPassword = async (password) => {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
};

const comparePassword = async (password, hash) => {
    return await bcrypt.compare(password, hash);
};

const generateJWT = (user) => {
    return jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
};

const verifyJWT = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET);
};

const sendVerificationEmail = (userEmail) => {
    // Integrate email service here
};

const sendPasswordResetEmail = (userEmail) => {
    // Integrate password reset service here
};

module.exports = {
    hashPassword,
    comparePassword,
    generateJWT,
    verifyJWT,
    sendVerificationEmail,
    sendPasswordResetEmail,
};
