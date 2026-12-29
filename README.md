## A Personal Note

It's been quite a while since I last worked on web development. I may not have approached everything perfectly, but I did my best to put together a functional application and revisit concepts I hadn't used in some time.

I appreciate your time reviewing this project, and I hope you'll consider the effort behind it as well as the final result. Thank you for taking a look!

# Mini E-commerce Checkout

A mini e-commerce application built with Next.js, TypeScript, React, Tailwind CSS, and MongoDB. Users can browse products, manage their shopping cart, and place orders.

## Features

- Browse available products.
- Add products to the shopping cart.
- Remove products from the cart.
- Increase or decrease product quantities.
- Calculate cart subtotal and total.
- Place orders.
- Store orders and order items in MongoDB.

## Technologies Used

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- MongoDB
- Mongoose
- Vitest

## Prerequisites

Before running the project, make sure you have:

- Node.js installed.
- npm installed.
- A MongoDB database (local MongoDB or MongoDB Atlas).

## Installation

1. Clone the repository:

```bash
git clone https://github.com/Wyalii/mini-ecommerce-assignment.git
```

2. Navigate to the project directory:

```bash
cd mini-ecommerce
```

3. Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env.local` file in the root directory and configure your MongoDB connection:

```env
MONGODB_URI=your_mongodb_connection_string
```

Replace the value with your actual MongoDB connection string.

Do not commit `.env.local` or expose your database credentials.

## Running Locally

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Running Tests

Run the tests in watch mode:

```bash
npm test
```

Run all tests once:

```bash
npm run test:run
```

## Building for Production

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## API Endpoints

### Products

| Method | Endpoint            | Description         |
| ------ | ------------------- | ------------------- |
| GET    | `/api/products`     | Get all products    |
| GET    | `/api/products/:id` | Get a product by ID |

### Orders

| Method | Endpoint          | Description        |
| ------ | ----------------- | ------------------ |
| GET    | `/api/orders`     | Get all orders     |
| POST   | `/api/orders`     | Create a new order |
| GET    | `/api/orders/:id` | Get an order by ID |

## Database

The application uses MongoDB with Mongoose for database management.

Initial Data: The application requires product documents to be present in the MongoDB database to display the product catalog. The database should be populated with sample products matching the Product schema before running the application.

The database contains:

- **Products:** Product information, including name, description, price, and image URL.
- **Orders:** Order information, including purchased products, quantities, prices, and totals.

Mongoose schemas define the database structure. No separate migration system is currently used.
