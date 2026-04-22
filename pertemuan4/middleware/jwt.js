require('dotenv').config();
const jwt = require('jsonwebtoken');

const secret = process.env.JWT_SECRET;

function signToken(payload){
    const token = jwt.sign(payload, secret);
    return token
}

function verifyToken(payload){
    const decoded = jwt.verify(payload, secret);
    return decoded
}

module.exports = {signToken, verifyToken}