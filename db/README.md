# Threadline database

`seed.sql` creates the existing app's PostgreSQL data model and seeds ten clothing products across Shirts, T-Shirts, Jeans, Knitwear, Outerwear, and Dresses. Prices are stored as integer **INR paise**; ₹1,899 is `189900`. Product seeding is repeatable and does not overwrite edits to existing rows.

## Load the data

1. Create a PostgreSQL database and set `DATABASE_URL` to its connection string in your local environment. Do not commit database credentials.
2. From `ecommerce-app/`, run:

   ```sh
   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f db/seed.sql
   ```

3. Check the seed:

   ```sh
   psql "$DATABASE_URL" -c 'SELECT category, count(*) FROM products GROUP BY category ORDER BY category;'
   ```

The schema includes `users`, `sessions`, `products`, `cart_items`, `orders`, and `order_items`. Orders preserve item names and prices even if a garment is subsequently archived. Delivery countries are limited to India, Pakistan, Bangladesh, Nepal, Sri Lanka, Bhutan, and Maldives. Orders are unpaid requests; the seed does not enable charging or fulfilment.

**Note:** This database file does not, by itself, connect the existing API routes to PostgreSQL. No customer or administrator credentials are seeded: an initial administrator should be provisioned server-side with a securely hashed password, never committed in SQL. Use a real PostgreSQL connection and database-backed route handlers before relying on persistent storefront data.
