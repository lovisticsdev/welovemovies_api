const reviewWithCriticColumns = [
  "r.review_id",
  "r.content",
  "r.score",
  "r.created_at",
  "r.updated_at",
  "r.critic_id",
  "r.movie_id",
  "c.critic_id as critic_critic_id",
  "c.preferred_name as critic_preferred_name",
  "c.surname as critic_surname",
  "c.organization_name as critic_organization_name",
  "c.created_at as critic_created_at",
  "c.updated_at as critic_updated_at",
];

function addCritic(review) {
  return {
    review_id: review.review_id,
    content: review.content,
    score: review.score,
    created_at: review.created_at,
    updated_at: review.updated_at,
    critic_id: review.critic_id,
    movie_id: review.movie_id,
    critic: {
      critic_id: review.critic_critic_id,
      preferred_name: review.critic_preferred_name,
      surname: review.critic_surname,
      organization_name: review.critic_organization_name,
      created_at: review.critic_created_at,
      updated_at: review.critic_updated_at,
    },
  };
}

module.exports = {
  addCritic,
  reviewWithCriticColumns,
};
