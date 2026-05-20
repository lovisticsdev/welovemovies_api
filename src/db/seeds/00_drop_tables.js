module.exports.seed = function (knex) {
  return knex.raw(
    'TRUNCATE TABLE reviews, movies_theaters, critics, movies, theaters RESTART IDENTITY CASCADE'
  );
};
