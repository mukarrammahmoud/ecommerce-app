# Next.js 16 E-Commerce Project Blueprint

## 1. Project Overview
- **Framework:** Next.js 16 (Full-stack)
- **Styling:** Tailwind CSS
- **ORM:** Prisma
- **Database:** PostgreSQL (Free Host: Neon.tech or Supabase)
- **Authentication:** Auth.js (NextAuth)
- **Features:** Control Panel, Shopping Cart, Favorites, User Registration, Clothing Display.

---

## 2. The Master Prompt
*Copy and paste the text below into your AI coding assistant to generate the codebase.*

> "Create a full-stack Next.js 16 e-commerce application using the App Router. 
> 
> **Tech Stack:** Tailwind CSS for styling, Prisma ORM for the database, and PostgreSQL for storage. Use Auth.js for authentication.
> 
> **Core Features:**
> 1. **Catalog:** A responsive display of clothes with filtering by category and size. Use `next/image` for performance.
> 2. **State Management:** Implement a Shopping Cart and 'Favorite' system. Use the `useOptimistic` hook to make 'Add to Cart/Favorite' actions feel instantaneous.
> 3. **Server Logic:** Use **Server Actions** for all database interactions (No Route Handlers). Ensure all actions are validated with **Zod**.
> 4. **Auth Flow:** Allow browsing as a guest, but require registration/login using Auth.js when the user clicks 'Proceed to Pay'.
> 5. **Admin Dashboard:** A protected `/admin` route to manage products (CRUD), view orders, and manage stock. Use Next.js Middleware to secure these routes.
> 6. **Database:** Provide a `schema.prisma` file with models for `User`, `Product`, `Order`, and `CartItem`.
> 
> **Optimization Advice:** Implement 'Server-side Rendering' for product pages and use 'Suspense' for loading states. Use a single Prisma Client instance (Singleton pattern) to avoid connection exhaustion on free-tier hosting."

---

## 3. Expert Implementation Advice

### A. Database Hosting (The "Free" Strategy)
I recommend **Neon.tech** or **Supabase**. 
- **Neon:** Excellent for serverless Postgres with an easy Prisma setup.
- **Supabase:** Offers a great dashboard and built-in storage for your clothing images.

### B. Logic & Security
1. **Server Actions:** Create a file `app/actions/cart.ts`. Use the `"use server"` directive. This keeps your frontend and backend types perfectly synced and is the standard for Next.js 16.
2. **Middleware Protection:** Use `middleware.ts` in your root folder to redirect unauthenticated users away from `/admin` and `/checkout` before the page even attempts to load.
3. **Zod Validation:** Define schemas in `lib/validations.ts`. Reuse these schemas on the client-side and the server-side.

### C. UI/UX
- Use **Shadcn/UI** for the Admin Panel. It provides professional tables and forms.
- For the clothing display, ensure you use the `aspect-ratio` utility in Tailwind to keep all product images uniform.
