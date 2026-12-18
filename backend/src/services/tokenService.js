const jwt = require('jsonwebtoken');

function signToken(userId) {
  return jwt.sign({ sub: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

function cookieOptions() {
  const production = process.env.NODE_ENV === 'production';
  return { httpOnly: true, secure: production, sameSite: production ? 'none' : 'lax' };
}

function setAuthCookie(res, token) {
  res.cookie('bala_token', token, { ...cookieOptions(), maxAge: 7 * 24 * 60 * 60 * 1000 });
}

module.exports = { signToken, setAuthCookie, cookieOptions };
