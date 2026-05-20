const environment =
  process.env.NODE_ENV || (process.env.JEST_WORKER_ID ? "test" : "development");

const knexConfig = require("../../knexfile");
const config = knexConfig[environment];

if (!config) {
  throw new Error(`Missing Knex configuration for environment: ${environment}`);
}

const knex = require("knex")(config);

module.exports = knex;
