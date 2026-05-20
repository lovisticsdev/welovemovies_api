const knex = require("../db/connection");
const { addCritic, reviewWithCriticColumns } = require("../reviews/format-review");

function list(isShowing = false) {
  const query = knex("movies as m").select("m.*").orderBy("m.movie_id");

  if (isShowing) {
    return query
      .join("movies_theaters as mt", "m.movie_id", "mt.movie_id")
      .where({ "mt.is_showing": true })
      .groupBy("m.movie_id");
  }

  return query;
}

function read(movieId) {
  return knex("movies").select("*").where({ movie_id: movieId }).first();
}

function listTheaters(movieId) {
  return knex("theaters as t")
    .join("movies_theaters as mt", "t.theater_id", "mt.theater_id")
    .select("t.*", "mt.is_showing", "mt.movie_id")
    .where({ "mt.movie_id": movieId })
    .orderBy("t.theater_id");
}

function listReviews(movieId) {
  return knex("reviews as r")
    .join("critics as c", "r.critic_id", "c.critic_id")
    .select(reviewWithCriticColumns)
    .where({ "r.movie_id": movieId })
    .orderBy("r.review_id")
    .then((reviews) => reviews.map(addCritic));
}

module.exports = {
  list,
  read,
  listTheaters,
  listReviews,
};
