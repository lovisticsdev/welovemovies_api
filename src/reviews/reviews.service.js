const knex = require("../db/connection");
const { addCritic, reviewWithCriticColumns } = require("./format-review");

function read(reviewId) {
  return knex("reviews").select("*").where({ review_id: reviewId }).first();
}

function destroy(reviewId) {
  return knex("reviews").where({ review_id: reviewId }).del();
}

async function update(updatedReview) {
  const { review_id, content, score } = updatedReview;

  await knex("reviews")
    .where({ review_id })
    .update({
      content,
      score,
      updated_at: knex.fn.now(),
    });

  const review = await knex("reviews as r")
    .join("critics as c", "r.critic_id", "c.critic_id")
    .select(reviewWithCriticColumns)
    .where({ "r.review_id": review_id })
    .first();

  return addCritic(review);
}

module.exports = {
  destroy,
  update,
  read,
};
