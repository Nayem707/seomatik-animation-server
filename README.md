
# seomatik-animation Server

Production-grade e-commerce backend for the Shoply storefront and admin panel.

**Tech Stack:** Node.js · Express · TypeScript · Prisma · PostgreSQL · Zod · JWT

## Features

- JWT authentication with access and rotating refresh tokens (revocable, stored server-side)
- Role-based access control (`USER` / `ADMIN`)
- Product catalog with filtering, sorting, pagination, and search
- Categories and reusable attributes (colors / sizes)
- Cart and wishlist (server-persisted, stock-validated)
- Checkout with server-side total calculation and transactional stock decrement
- Orders with ownership enforcement and admin status transitions
- Product reviews with automatic rating aggregation
- Homepage/CMS content (sections and hero slides)
- Admin dashboard metrics
- Image uploads (local disk storage; can be replaced with S3-compatible storage)
- Centralized validation, error handling, rate limiting, and security headers

## Getting Started

### 1. Prerequisites

- Node.js 18+
- PostgreSQL 14+

### 2. Installation

```bash
cd server
npm install
```

### 3. Configure Environment Variables

Create your environment file:

```bash
cp .env.example .env
```

Configure the following in your `.env` file:

- `DATABASE_URL`
- JWT access token secret
- JWT refresh token secret

Make sure all required environment variables are configured before starting the server.

### 4. Database Setup

Generate the Prisma client:

```bash
npm run prisma:generate
```

Run database migrations:

```bash
npm run prisma:migrate
```

Seed the database with demo data:

```bash
npm run db:seed
```

### 5. Run the Application

Start the development server:

```bash
npm run dev
```

Build the production application:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

The API is served at:

```text
http://localhost:5000/api/v1
```

## Seeded Accounts

The following demo accounts are available after running the database seed script.

| Role | Email | Password |
|---|---|---|
| Admin | admin@shoply.com | `Admin@123` |
| User | user@shoply.com | `User@123` |

**Note:** These are development credentials only. Never use default demo credentials in production.

## API Overview

**Base URL:** `/api/v1`

| Module | Base Route |
|---|---|
| Authentication | `/auth` |
| Users | `/users` |
| Categories | `/categories` |
| Products | `/products` |
| Attributes | `/attributes` |
| Cart | `/cart` |
| Wishlist | `/wishlist` |
| Orders | `/orders` |
| Reviews | `/reviews` |
| Product Reviews | `/products/:id/reviews` |
| Homepage | `/homepage` |
| Admin Dashboard | `/admin/dashboard` |
| Uploads | `/uploads` |

### Health Check

```http
GET /api/v1/health
```

## API Response Format

### Success Response

```json
{
  "success": true,
  "data": {},
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 42,
    "totalPages": 3
  }
}
```

### Error Response

```json
{
  "success": false,
  "error": {
    "message": "Validation failed",
    "details": []
  }
}
```

## Project Structure

```text
server/
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── config/
│   │   ├── env.ts
│   │   └── prisma.ts
│   ├── middleware/
│   │   ├── auth.ts
│   │   ├── validate.ts
│   │   ├── error.ts
│   │   ├── notFound.ts
│   │   └── rateLimiter.ts
│   ├── utils/
│   │   ├── apiError.ts
│   │   ├── apiResponse.ts
│   │   ├── asyncHandler.ts
│   │   ├── jwt.ts
│   │   ├── password.ts
│   │   └── pagination.ts
│   ├── routes/
│   │   └── index.ts
│   └── modules/
│       ├── auth/
│       ├── users/
│       ├── categories/
│       ├── products/
│       ├── attributes/
│       ├── cart/
│       ├── wishlist/
│       ├── orders/
│       ├── reviews/
│       ├── homepage/
│       ├── dashboard/
│       └── uploads/
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── uploads/
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

Each feature module follows a modular architecture with separation of concerns between controllers, services, routes, and validation.

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Compile TypeScript into `dist/` |
| `npm start` | Start compiled production server |
| `npm run typecheck` | Type-check without emitting files |
| `npm run lint` | Lint the source code |
| `npm run prisma:generate` | Generate Prisma client |
| `npm run prisma:migrate` | Create and apply database migrations |
| `npm run db:seed` | Seed demo data |
| `npm run prisma:studio` | Open Prisma Studio |

## Environment Configuration

Configure your environment variables in `.env`.

Example:

```env
NODE_ENV=development
PORT=5000

DATABASE_URL="postgresql://postgres:password@localhost:5432/shoply"

JWT_ACCESS_SECRET="your-access-secret"
JWT_REFRESH_SECRET="your-refresh-secret"
```

Refer to `.env.example` for the complete list of required environment variables.

**Security:** Never commit `.env` or expose production secrets in version control.

## Deployment & Production Notes

### Database

- Use PostgreSQL for persistent application data.
- Apply migrations before deploying new application versions.
- Never run destructive database operations against production without a backup and explicit review.

### File Uploads

- Uploaded images are currently stored on local disk in the `uploads/` directory.
- Ensure the upload directory is persisted using a Docker volume or equivalent persistent storage.
- For horizontally scaled production deployments, consider S3-compatible object storage.

### Authentication & Security

- Keep JWT secrets strong and private.
- Use HTTPS in production.
- Configure appropriate CORS origins.
- Keep rate limiting enabled.
- Validate incoming request payloads.
- Enforce role-based authorization on protected routes.
- Rotate and revoke refresh tokens appropriately.

### Environment

Set the following for production:

```env
NODE_ENV=production
```

Ensure all required production environment variables are configured before starting the application.

## Known Limitations

- Password reset functionality is scaffolded but not yet connected to an email provider.
- Image uploads currently use local filesystem storage instead of cloud object storage.

## Development Guidelines

- Follow modular architecture and separation of concerns.
- Keep business logic inside service layers.
- Keep request validation centralized using Zod.
- Use centralized API response and error handling utilities.
- Use Prisma transactions for operations requiring atomic database updates.
- Avoid exposing sensitive information in API responses.
- Maintain consistent naming conventions and TypeScript types.

## License

This project is currently maintained as a private application.
