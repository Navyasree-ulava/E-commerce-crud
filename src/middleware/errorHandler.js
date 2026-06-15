export const errorHandler = (err, req, res, next) => {
  console.error(`[Error] ${req.method} ${req.url} - ${err.message}`);
  
  // Default to 500 Server Error
  let statusCode = 500;
  let message = err.message || "Internal Server Error";

  // Classify standard error messages into appropriate HTTP Status Codes
  const errorMessage = err.message.toLowerCase();
  
  if (errorMessage.includes("not found")) {
    statusCode = 404;
  } else if (
    errorMessage.includes("required") ||
    errorMessage.includes("cannot be negative") ||
    errorMessage.includes("must be") ||
    errorMessage.includes("insufficient stock") ||
    errorMessage.includes("empty cart") ||
    errorMessage.includes("invalid")
  ) {
    statusCode = 400;
  }

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      status: statusCode,
      timestamp: new Date().toISOString()
    }
  });
};
