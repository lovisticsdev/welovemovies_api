# WeLoveMovies API

WeLoveMovies is an Express and Knex REST API for movies, theaters, and reviews, backed by PostgreSQL. It supports the standard WeLoveMovies route set at the root path and mirrors those routes under `/api` for clients that prefer an API namespace.

## Tech Stack

- Node.js 18+
- Express
- Knex
- PostgreSQL
- Jest and Supertest
- Docker Compose

## Project Structure

```text
welovemovies/
|-- src/
|   |-- app.js
|   |-- server.js
|   |-- db/
|   |   |-- init/
|   |   |-- migrations/
|   |   `-- seeds/
|   |-- movies/
|   |-- reviews/
|   |-- theaters/
|   `-- errors/
|-- test/routes/
|-- scripts/
|-- docker-compose.yml
|-- Dockerfile
|-- knexfile.js
|-- package.json
|-- .env.example
`-- README.md
```

## Requirements

- Docker Desktop or Docker Engine with Docker Compose v2

Node.js and PostgreSQL are not required on the host machine when using the Docker workflow.

## Quick Start

Create a local environment file:

```bash
cp .env.example .env
```

PowerShell:

```powershell
Copy-Item .env.example .env
```

Start the database, run migrations and seeds, then start the API:

```bash
docker compose build
docker compose up -d db
docker compose run --rm api npm run migrate
docker compose run --rm api npm run seed
docker compose up api
```

The API runs at:

```text
http://localhost:5001
```

Health check:

```text
GET /health
```

## Helper Scripts

Windows PowerShell:

```powershell
.\scripts\run.ps1
```

macOS/Linux:

```bash
sh scripts/run.sh
```

Both scripts create `.env` from `.env.example` if needed, start PostgreSQL, run migrations and seeds, and launch the API.

## Environment

The Docker workflow uses PostgreSQL through the Compose service hostname `db`:

```env
PORT=5001
NODE_ENV=development
LOG_FORMAT=dev
CORS_ORIGIN=*

POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=movies
POSTGRES_TEST_DB=movies_test

DATABASE_URL=postgresql://postgres:postgres@db:5432/movies
TEST_DATABASE_URL=postgresql://postgres:postgres@db:5432/movies_test
```

Keep `.env` local. Only `.env.example` should be committed.

## Common Commands

```bash
docker compose build                         # build the API image
docker compose up -d db                      # start PostgreSQL
docker compose run --rm api npm run migrate  # run development migrations
docker compose run --rm api npm run seed     # seed development data
docker compose up api                        # run API in the foreground
docker compose up -d api                     # run API in the background
docker compose logs -f api db                # follow service logs
docker compose down                          # stop containers
docker compose down -v                       # stop containers and remove DB volume
```

The `package.json` file also includes Docker aliases such as `npm run docker:up`, `npm run docker:test`, and `npm run docker:down` for machines that have Node/npm installed locally.

## Tests

Run the route tests inside Docker:

```bash
docker compose up -d db
docker compose run --rm -e NODE_ENV=test api npm run migrate:test
docker compose run --rm -e NODE_ENV=test api npm test
```

## API Routes

```text
GET    /
GET    /health
GET    /movies
GET    /movies?is_showing=true
GET    /movies/:movieId
GET    /movies/:movieId/theaters
GET    /movies/:movieId/reviews
GET    /theaters
PUT    /reviews/:reviewId
DELETE /reviews/:reviewId
```

Equivalent `/api/movies`, `/api/theaters`, and `/api/reviews` routes are also available.

## Notes

- PostgreSQL data persists in the Docker volume `postgres_data`.
- `node_modules` is kept out of Git and handled by Docker during container builds/runs.
- The server does not run migrations automatically at startup; run migrations explicitly before seeding or serving.
- To reset database state, run `docker compose down -v`, then repeat the migration and seed commands.
