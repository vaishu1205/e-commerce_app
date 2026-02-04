# E-Commerce Product Catalog

A modern, full-stack e-commerce application built with Next.js, featuring Server-Side Rendering (SSR), NextAuth.js authentication, and a complete shopping cart system.

## Features

- GitHub OAuth authentication with NextAuth.js
- Product catalog with search and pagination
- Shopping cart functionality
- PostgreSQL database with Prisma ORM
- Fully containerized with Docker
- Modern, responsive UI with Tailwind CSS
- Protected routes with middleware
- API validation with Zod

## Tech Stack

- **Frontend**: Next.js (Pages Router), React, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: NextAuth.js
- **Validation**: Zod
- **Containerization**: Docker & Docker Compose

## Prerequisites

- Docker Desktop installed and running
- Node.js 18+ (for local development without Docker)
- GitHub OAuth App credentials

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd my-ecommerce-app
```

### 2. Environment Variables

Copy the `.env.example` file to `.env`:

```bash
copy .env.example .env
```

Update the `.env` file with your GitHub OAuth credentials:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/ecommerce?schema=public"
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here-min-32-characters
GITHUB_ID=your_github_client_id
GITHUB_SECRET=your_github_client_secret
```

### 3. GitHub OAuth Setup

1. Go to GitHub Settings → Developer settings → OAuth Apps → New OAuth App
2. Fill in:
   - **Application name**: My E-Commerce App
   - **Homepage URL**: http://localhost:3000
   - **Authorization callback URL**: http://localhost:3000/api/auth/callback/github
3. Copy the Client ID and Client Secret to your `.env` file

### 4. Run with Docker

Start the application using Docker Compose:

```bash
docker-compose up --build
```

This will:

- Start a PostgreSQL database
- Run database migrations
- Seed the database with sample products
- Start the Next.js application

The application will be available at: **http://localhost:3000**

### 5. Alternative: Local Development (Without Docker)

If you prefer to run without Docker:

```bash
# Install dependencies
npm install

# Start PostgreSQL (make sure it's running on port 5432)
# Update DATABASE_URL in .env to point to your local PostgreSQL

# Run migrations
npx prisma migrate dev

# Seed the database
npx prisma db seed

# Start the development server
npm run dev
```

## Usage

### Test User

A test user is pre-seeded in the database for evaluation purposes:

- **Email**: test.user@example.com
- **Name**: Test User

### Features to Test

1. **Browse Products**: Visit the home page to see the product catalog
2. **Search**: Use the search bar to filter products by name or description
3. **Pagination**: Navigate through multiple pages of products
4. **Product Details**: Click on any product to view detailed information
5. **Authentication**: Sign in using GitHub OAuth
6. **Shopping Cart**: Add products to cart, update quantities, and remove items
7. **Protected Routes**: Cart page is only accessible to authenticated users

## Project Structure

```
my-ecommerce-app/
├── lib/
│   └── prisma.js          # Prisma client instance
├── pages/
│   ├── api/
│   │   ├── auth/
│   │   │   └── [...nextauth].js  # NextAuth configuration
│   │   └── cart/
│   │       └── index.js   # Cart API routes
│   ├── auth/
│   │   └── signin.js      # Custom sign-in page
│   ├── products/
│   │   └── [id].js        # Product detail page (SSR)
│   ├── cart.js            # Shopping cart page
│   └── index.js           # Home page with product listing (SSR)
├── prisma/
│   ├── seed-data/
│   │   └── 01-seed.sql    # Database seed script
│   └── schema.prisma      # Database schema
├── middleware.js          # Route protection middleware
├── docker-compose.yml     # Docker services configuration
├── Dockerfile             # Application container
├── .env.example           # Environment variables template
├── submission.json        # Test user credentials
└── README.md              # This file
```

## API Endpoints

### Authentication

- `GET /api/auth/signin` - Sign in page
- `GET /api/auth/signout` - Sign out
- `GET /api/auth/callback/github` - GitHub OAuth callback

### Cart

- `GET /api/cart` - Get user's cart (requires authentication)
- `POST /api/cart` - Add item to cart (requires authentication)

```json
  {
    "productId": "string",
    "quantity": number
  }
```

- `DELETE /api/cart` - Remove item from cart (requires authentication)

```json
{
  "productId": "string"
}
```

## Database Schema

The application uses the following main models:

- **User**: User accounts (managed by NextAuth.js)
- **Product**: Product catalog
- **Cart**: User shopping carts
- **CartItem**: Items in shopping carts

## Testing

All interactive elements are instrumented with `data-testid` attributes for automated testing:

- Product cards: `product-card-{productId}`
- Add to cart buttons: `add-to-cart-button-{productId}`
- Search input: `search-input`
- Search button: `search-button`
- Pagination: `pagination-next`, `pagination-prev`
- Cart items: `cart-item-{productId}`
- And more...

## Troubleshooting

### Docker Issues

If containers fail to start:

```bash
# Stop all containers
docker-compose down

# Remove volumes
docker-compose down -v

# Rebuild and start
docker-compose up --build
```

### Database Connection Issues

Ensure PostgreSQL is healthy before the app starts. The `docker-compose.yml` includes health checks.

### Authentication Issues

- Verify GitHub OAuth credentials in `.env`
- Ensure callback URL matches: `http://localhost:3000/api/auth/callback/github`
- Check that `NEXTAUTH_SECRET` is set and at least 32 characters

## License

MIT
