require("dotenv").config();
const path = require("path");

const {
  DATABASE_URL = "postgresql://postgres:postgres@localhost:5432/movies",
  TEST_DATABASE_URL = "postgresql://postgres:postgres@localhost:5432/movies_test",
} = process.env;

const migrations = {
  directory: path.join(__dirname, "src", "db", "migrations"),
};

const seeds = {
  directory: path.join(__dirname, "src", "db", "seeds"),
};

function postgresConfig(connection) {
  return {
    client: "postgresql",
    connection,
    pool: { min: 0, max: 5 },
    migrations,
    seeds,
  };
}

module.exports = {
  development: postgresConfig(DATABASE_URL),
  production: postgresConfig(DATABASE_URL),
  test: postgresConfig(TEST_DATABASE_URL),
};
