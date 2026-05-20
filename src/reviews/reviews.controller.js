const service = require("./reviews.service");
const asyncErrorBoundary = require("../errors/asyncErrorBoundary");

function parseReviewId(value) {
  const reviewId = Number(value);
  if (!Number.isInteger(reviewId) || reviewId <= 0) {
    const error = new Error(`Invalid review ID: ${value}`);
    error.status = 400;
    throw error;
  }
  return reviewId;
}

async function reviewExists(request, response, next) {
  const reviewId = parseReviewId(request.params.reviewId);
  const review = await service.read(reviewId);

  if (!review) {
    return next({ status: 404, message: "Review cannot be found." });
  }

  response.locals.review = review;
  return next();
}

function hasValidBody(request, response, next) {
  const { data } = request.body;

  if (!data || typeof data !== "object") {
    return next({ status: 400, message: "Missing review data" });
  }

  const update = {};

  if (Object.prototype.hasOwnProperty.call(data, "content")) {
    if (typeof data.content !== "string" || !data.content.trim()) {
      return next({ status: 400, message: "Review content must be a non-empty string" });
    }
    update.content = data.content.trim();
  }

  if (Object.prototype.hasOwnProperty.call(data, "score")) {
    const score = Number(data.score);
    if (!Number.isInteger(score) || score < 0 || score > 5) {
      return next({ status: 400, message: "Review score must be an integer from 0 to 5" });
    }
    update.score = score;
  }

  if (Object.keys(update).length === 0) {
    return next({ status: 400, message: "Review update must include content or score" });
  }

  response.locals.reviewUpdate = update;
  return next();
}

async function destroy(request, response) {
  await service.destroy(response.locals.review.review_id);
  response.sendStatus(204);
}

async function update(request, response) {
  const updatedReview = {
    ...response.locals.review,
    ...response.locals.reviewUpdate,
    review_id: response.locals.review.review_id,
  };

  const data = await service.update(updatedReview);
  response.json({ data });
}

module.exports = {
  delete: [asyncErrorBoundary(reviewExists), asyncErrorBoundary(destroy)],
  update: [
    asyncErrorBoundary(reviewExists),
    hasValidBody,
    asyncErrorBoundary(update),
  ],
};
