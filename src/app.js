require("dotenv").config();

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const errorHandler = require("./errors/errorHandler");
const notFound = require("./errors/notFound");
const methodNotAllowed = require("./errors/methodNotAllowed");

const moviesRouter = require("./movies/movies.router");
const reviewsRouter = require("./reviews/reviews.router");
const theatersRouter = require("./theaters/theaters.router");

const app = express();

const corsOrigin = process.env.CORS_ORIGIN || "*";
const corsOptions = {
  origin: corsOrigin === "*" ? true : corsOrigin.split(",").map((origin) => origin.trim()),
};

app.use(cors(corsOptions));
app.use(express.json({ limit: "1mb" }));

if (process.env.NODE_ENV !== "test") {
  app.use(morgan(process.env.LOG_FORMAT || "dev"));
}

app.get("/", (request, response) => {
  response.json({ data: "Welcome to WeLoveMovies API" });
});

app.get("/health", (request, response) => {
  response.json({ status: "ok" });
});

app.use("/movies", moviesRouter);
app.use("/reviews", reviewsRouter);
app.use("/theaters", theatersRouter);

// Optional API namespace for clients that prefer a versionless /api prefix.
app.use("/api/movies", moviesRouter);
app.use("/api/reviews", reviewsRouter);
app.use("/api/theaters", theatersRouter);

app.all("/", methodNotAllowed);
app.all("/health", methodNotAllowed);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
