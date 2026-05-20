require("dotenv").config();

const { PORT = 5001 } = process.env;
const app = require("./app");
const knex = require("./db/connection");

const server = app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});

async function shutdown(signal) {
  console.log(`${signal} received. Closing server and database connection...`);
  server.close(async () => {
    await knex.destroy();
    process.exit(0);
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
