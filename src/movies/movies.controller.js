const service = require("./movies.service");
const asyncErrorBoundary = require("../errors/asyncErrorBoundary");

function parseId(value, resourceName) {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error(`Invalid ${resourceName} ID: ${value}`);
    error.status = 400;
    throw error;
  }
  return id;
}

async function movieExists(request, response, next) {
  const movieId = parseId(request.params.movieId, "movie");
  const movie = await service.read(movieId);

  if (!movie) {
    return next({ status: 404, message: "Movie cannot be found." });
  }

  response.locals.movie = movie;
  response.locals.movieId = movieId;
  return next();
}

async function list(request, response) {
  const isShowing = request.query.is_showing === "true";
  const data = await service.list(isShowing);
  response.json({ data });
}

function read(request, response) {
  response.json({ data: response.locals.movie });
}

async function listTheaters(request, response) {
  const data = await service.listTheaters(response.locals.movieId);
  response.json({ data });
}

async function listReviews(request, response) {
  const data = await service.listReviews(response.locals.movieId);
  response.json({ data });
}

module.exports = {
  list: asyncErrorBoundary(list),
  read: [asyncErrorBoundary(movieExists), read],
  listTheaters: [asyncErrorBoundary(movieExists), asyncErrorBoundary(listTheaters)],
  listReviews: [asyncErrorBoundary(movieExists), asyncErrorBoundary(listReviews)],
};
