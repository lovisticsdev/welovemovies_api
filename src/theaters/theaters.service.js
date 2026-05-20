const knex = require("../db/connection");

function makeMovie(row) {
  if (!row.movie_id) return null;

  return {
    movie_id: row.movie_id,
    title: row.title,
    runtime_in_minutes: row.runtime_in_minutes,
    rating: row.rating,
    description: row.description,
    image_url: row.image_url,
    is_showing: row.is_showing,
  };
}

function groupMoviesByTheater(rows) {
  const theaters = new Map();

  rows.forEach((row) => {
    if (!theaters.has(row.theater_id)) {
      theaters.set(row.theater_id, {
        theater_id: row.theater_id,
        name: row.name,
        address_line_1: row.address_line_1,
        address_line_2: row.address_line_2,
        city: row.city,
        state: row.state,
        zip: row.zip,
        created_at: row.created_at,
        updated_at: row.updated_at,
        movies: [],
      });
    }

    const movie = makeMovie(row);
    if (movie) {
      theaters.get(row.theater_id).movies.push(movie);
    }
  });

  return Array.from(theaters.values());
}

async function list() {
  const rows = await knex("theaters as t")
    .leftJoin("movies_theaters as mt", "t.theater_id", "mt.theater_id")
    .leftJoin("movies as m", "mt.movie_id", "m.movie_id")
    .select(
      "t.*",
      "m.movie_id",
      "m.title",
      "m.runtime_in_minutes",
      "m.rating",
      "m.description",
      "m.image_url",
      "mt.is_showing"
    )
    .orderBy(["t.theater_id", "m.movie_id"]);

  return groupMoviesByTheater(rows);
}

module.exports = {
  list,
};
