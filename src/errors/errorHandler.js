function errorHandler(error, request, response, next) {
  const { status = 500, message = "Something went wrong!" } = error;

  if (status >= 500 && process.env.NODE_ENV !== "test") {
    console.error(error);
  }

  response.status(status).json({ error: message });
}

module.exports = errorHandler;
