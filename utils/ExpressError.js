// utils/ExpressError.js

class ExpressError extends Error {
  constructor(message, statusCode) {
    super(message); // ✅ Always call super before using 'this'
    this.statusCode = statusCode;
  }
}

module.exports = ExpressError;
