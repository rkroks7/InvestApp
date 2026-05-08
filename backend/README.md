# InvestApp Backend

A simple and extendable backend for InvestApp built with Node.js and TypeScript.

## Tech Stack

- Node.js
- TypeScript
- Express
- Sequelize ORM
- MySQL / PostgreSQL drivers
- Passport + Google OAuth 2.0
- JWT authentication
- Nodemailer for email flows
- AWS S3 file upload support

## What this backend does

- User registration and login
- Email verification and password recovery flows
- Google OAuth authentication
- Stock and trading API endpoints
- Admin user and stock management APIs
- Health and status endpoint

## Quick Start

```bash
cd backend
npm install
cp .env.example .env
# update .env with your environment values
npm run dev
```

## Environment

Create a `.env` file with values for:

- `PORT`
- `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
- `JWT_SECRET`
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
- `EMAIL_HOST`, `EMAIL_USER`, `EMAIL_PASS`
- `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `S3_BUCKET`

## Project structure

- `src/app.ts` — main server entry point
- `src/controllers/` — route handlers organized by feature
- `src/routes/` — Express routing definitions
- `src/models/` — Sequelize data models
- `src/services/` — shared business logic and helper services
- `src/utils/` — utilities, middleware, and config helpers
- `src/scripts/` — helper scripts such as seed data
- `docs/` — architecture, API, auth, and development guides

## Useful commands

- `npm run dev` — start development server with auto-reload
- `npm run seed` — seed sample stock data

## Notes

- This backend is designed for modular growth and easy API extension.
- Use the `docs/` folder for detailed API and authentication documentation.
- Update `.env` values before starting the app.
