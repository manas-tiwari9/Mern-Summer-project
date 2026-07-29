# 🍽️ Zomato Clone — Full Presentation Guide

---

## PART 1 — PROJECT OVERVIEW (Start here)

### What is this project?

> *"We have built a full-stack Zomato Clone — a food delivery web application that replicates the core features of Zomato. Users can browse restaurants, view menus, add items to a cart, place orders, make payments and write reviews — all from a single web application."*

### What does it do? (Features to mention)
- 🔐 User Authentication — Register, Login, Forgot Password with email reset
- 🏠 Browse Restaurants by city, cuisine, rating
- 📋 View full Restaurant Menus with veg/non-veg filter
- 🛒 Add items to Cart and place Orders
- 💳 Multiple Payment options — Cash on Delivery, UPI, Card
- ⭐ Write Reviews and Rate restaurants
- ❤️ Wishlist — save favourite restaurants and dishes
- 📦 Track Order Status — Pending → Preparing → Out for Delivery → Delivered
- 🎟️ Coupons and Offers for discounts
- 🗂️ Collections and Categories to organise restaurants
- 👑 Admin Panel to manage the whole platform

---

## PART 2 — TECH STACK

| Layer | Technology | Why we used it |
|-------|-----------|----------------|
| **Frontend** | React.js + Vite | Fast, component-based UI. Vite makes development much faster than CRA |
| **Backend** | Node.js + Express.js | Lightweight, fast, perfect for REST APIs |
| **Database** | MongoDB + Mongoose | Flexible document storage — perfect for food delivery apps |
| **Authentication** | JWT (JSON Web Tokens) | Stateless, secure, scalable user auth |
| **Password Security** | bcryptjs | Industry standard for hashing passwords |
| **API Communication** | Axios | Clean HTTP client for frontend-backend communication |
| **Email Service** | Nodemailer | For sending password reset emails |
| **Deployment** | Vercel | Both frontend and backend configured for Vercel |

### The MERN Stack
> *"Our project is built on the MERN Stack — MongoDB, Express, React, and Node.js. All four technologies use JavaScript, so the entire application — from database to UI — is written in one language. This makes development faster and easier for the team."*

---

## PART 3 — FRONTEND (Brief)

- Built using **React.js** with **Vite** as the build tool
- Pages: Home, Browse, Restaurant Detail, Cart, Orders, Profile, Admin Dashboard
- Uses **React Router** for page navigation
- All API calls through a central **Axios instance** (`/src/api/axios.js`)
- Authentication state managed with **React Context API**

---

## PART 4 — BACKEND (Brief)

- Built with **Node.js + Express.js**
- Follows **MVC Architecture** — Models, Controllers, Routes separated
- REST API with 17 route groups (users, auth, restaurants, menu, orders, cart, payment, review, wishlist, coupons, admin, categories, collections, offers)
- Input validation using **express-validator**
- JWT middleware for auth + role-based access (admin, restaurantOwner, customer)

---

## PART 5 — DATABASE (YOUR SECTION — Most Important)

### Why MongoDB and NOT SQL?

| Reason | Explanation |
|--------|-------------|
| **Flexible Schema** | A restaurant can have multiple cuisines stored as an array. In SQL, this needs a separate join table |
| **Nested Documents** | Cart items are stored directly inside the Cart document as an array — no extra table needed |
| **Same Language** | MongoDB schemas are written in JavaScript — same as the rest of the MERN stack |
| **Scales Horizontally** | MongoDB scales out easily — important for a platform with millions of users |
| **JSON-like Storage** | Stores BSON (Binary JSON) — maps perfectly to JavaScript objects in Node.js and React |

---

### The 13 Database Collections — Detailed

---

#### 1. 👤 USER
*The foundation of the entire database. Every customer, restaurant owner, and admin is stored here.*

| Field | Type | Purpose |
|-------|------|---------|
| name | String | Full name |
| email | String (unique) | Login identifier |
| password | String (hashed) | bcrypt hash — never plain text |
| role | Enum | `customer`, `restaurantOwner`, `admin` |
| isActive | Boolean | Soft delete |
| passwordResetToken | String | SHA-256 hashed token for reset |
| passwordResetExpires | Date | Token expires in 10 minutes |

**Security:** Password hashed with bcrypt (12 salt rounds) via pre-save hook. `select: false` means password is never returned in API responses.

---

#### 2. 🏪 RESTAURANT
*Every restaurant on the platform.*

| Field | Type | Purpose |
|-------|------|---------|
| name | String | Restaurant name |
| **owner** | ObjectId → User | Links to the owner's User document |
| cuisine | Array of Strings | Multiple cuisines e.g. ["Italian", "Pizza"] |
| address, city | String | Location |
| openingTime, closingTime | String | Operating hours |
| rating | Number (0–5) | Average rating |
| isApproved | Boolean | Admin approval required before going live |
| isActive | Boolean | Soft delete |

**Links to:** User (owner)

---

#### 3. 🍕 MENU
*Every dish available at a restaurant.*

| Field | Type | Purpose |
|-------|------|---------|
| name | String | Dish name |
| **restaurant** | ObjectId → Restaurant | Which restaurant this belongs to |
| category | String | Starters, Main Course, Desserts |
| price | Number | Price in rupees |
| isVeg | Boolean | Veg / Non-Veg indicator |
| isAvailable | Boolean | Toggle when out of stock |
| discount | Number | Percentage discount |

**Links to:** Restaurant

---

#### 4. 🛒 CART
*Items a user has added before placing an order.*

| Field | Type | Purpose |
|-------|------|---------|
| **user** | ObjectId → User | Whose cart |
| **restaurant** | ObjectId → Restaurant | Locked to one restaurant |
| items | Array (sub-document) | menuItem → Menu, quantity, totalAmount |

**Key point:** Cart is locked to one restaurant at a time — exactly like real Zomato behavior.

**Links to:** User, Restaurant, Menu

---

#### 5. 📦 ORDER
*Created when a user checks out.*

| Field | Type | Purpose |
|-------|------|---------|
| **user** | ObjectId → User | Who placed it |
| **restaurant** | ObjectId → Restaurant | From which restaurant |
| items | Array | menuItem + quantity |
| totalAmount | Number | Final bill |
| orderStatus | Enum | Pending → Preparing → Out for Delivery → Delivered → Cancelled |
| paymentStatus | Enum | Pending, Paid, Failed |
| paymentMethod | Enum | Cash on Delivery, UPI, Card |
| deliveryAddress | String | Where to deliver |

**Links to:** User, Restaurant, Menu

---

#### 6. 💳 PAYMENT
*Separate record for every payment — for clean financial tracking.*

| Field | Type | Purpose |
|-------|------|---------|
| **order** | ObjectId → Order | Which order |
| **user** | ObjectId → User | Who paid |
| amount | Number | Amount paid |
| paymentMethod | Enum | Cash on Delivery, UPI, Card |
| paymentStatus | Enum | Pending, Paid, Failed, Refunded |
| transactionId | String | External gateway transaction ID |

**Links to:** Order, User

---

#### 7. ⭐ REVIEW
*User reviews on restaurants.*

| Field | Type | Purpose |
|-------|------|---------|
| **user** | ObjectId → User | Who reviewed |
| **restaurant** | ObjectId → Restaurant | Which restaurant |
| rating | Number (1–5) | Star rating |
| comment | String | Written feedback |

**Links to:** User, Restaurant

---

#### 8. ❤️ WISHLIST
*Saved favourite restaurants and dishes.*

| Field | Type | Purpose |
|-------|------|---------|
| **user** | ObjectId → User | Whose wishlist |
| **restaurant** | ObjectId → Restaurant | Saved restaurant |
| menuItem | ObjectId → Menu | Optionally save a specific dish |

**Links to:** User, Restaurant, Menu

---

#### 9. 📍 ADDRESS
*Multiple delivery addresses per user.*

| Field | Type | Purpose |
|-------|------|---------|
| **user** | ObjectId → User | Whose address |
| fullName, phone | String | Delivery contact |
| houseNo, street, landmark, city, state, pincode | String | Full address |
| addressType | Enum | Home, Work, Other |
| isDefault | Boolean | Default delivery address |

**Links to:** User

---

#### 10. 🏷️ CATEGORY
*Cuisine categories shown on homepage (Pizza, Biryani, Burger etc.)*

| Field | Type | Purpose |
|-------|------|---------|
| name | String (unique) | Category name |
| image | String | Icon/image |
| isActive | Boolean | Show/hide |

**Standalone** — used by frontend for cuisine filters.

---

#### 11. 📁 COLLECTION
*Curated groups of restaurants e.g. "Best in Mumbai", "Trending This Week"*

| Field | Type | Purpose |
|-------|------|---------|
| title | String | Collection name |
| **restaurants** | Array of ObjectId → Restaurant | Restaurants in this collection |
| isActive | Boolean | Show/hide |

**Links to:** Restaurant (array)

---

#### 12. 🎁 OFFER
*Platform-wide offers shown on the Offers page.*

| Field | Type | Purpose |
|-------|------|---------|
| title, description | String | Offer details |
| code | String (unique, uppercase) | Offer code |
| discount | Number | Discount amount |
| validTill | Date | Expiry date |
| **restaurants** | Array of ObjectId → Restaurant | Applicable restaurants |
| isActive | Boolean | Active / expired |

**Links to:** Restaurant (array)

---

#### 13. 🎟️ COUPON
*Discount codes applied by users at checkout.*

| Field | Type | Purpose |
|-------|------|---------|
| code | String (unique, uppercase) | e.g. SAVE50 |
| discountType | Enum | Percentage or Flat |
| discountValue | Number | How much discount |
| minimumOrderAmount | Number | Minimum cart value to apply |
| maximumDiscount | Number | Cap on discount |
| expiryDate | Date | When it expires |

**Standalone** — applied at checkout.

---

### How All 13 Collections Connect

```
USER ──────────────────── owns ──────────────────► RESTAURANT
  │                                                      │
  ├── has CART ──── contains ──► MENU items ◄─── belongs to
  │
  ├── places ORDER ──► RESTAURANT ──► MENU items
  │         │
  │         └──► generates PAYMENT
  │
  ├── writes REVIEW ──────────────────► RESTAURANT
  │
  ├── saves WISHLIST ─────────────────► RESTAURANT + MENU
  │
  └── has ADDRESS (multiple saved addresses)

CATEGORY   ──► Standalone (frontend cuisine filters)
COLLECTION ──► Groups of RESTAURANTS
OFFER      ──► Applies to RESTAURANTS
COUPON     ──► Applied at checkout by USER
```

---

## PART 6 — 10 KEY DATABASE HIGHLIGHTS

1. **Passwords never stored in plain text** — bcrypt (12 salt rounds) via pre-save hook
2. **`select: false` on password** — never accidentally returned in API responses
3. **Soft Delete** — `isActive: false` instead of deleting, preserving all history
4. **Role-based system** — customer, restaurantOwner, admin built into User schema
5. **Timestamps on every collection** — `createdAt` and `updatedAt` auto-tracked
6. **Realistic seed data** — 24 users, 10 restaurants, 60 menu items, 35 orders seeded
7. **ObjectId references** — collections linked without duplicating data
8. **Cart is restaurant-locked** — matches real Zomato one-restaurant-at-a-time behavior
9. **Payment separate from Order** — clean financial separation for auditing
10. **Crypto token password reset** — SHA-256 hashed, expires in 10 minutes

---

## PART 7 — HOW TO PRESENT YOUR DATABASE PART (Step by Step)

**Step 1:** Open browser → `http://localhost:5173` → show the live running app with real seeded data

**Step 2:** Open **MongoDB Atlas** → `zomato` database → show all 13 collections with actual documents inside

**Step 3:** Open VS Code → `backend/models/` folder → explain User.js, restaurant.js, Order.js in detail

**Step 4:** Show `backend/seed.js` briefly → *"I wrote this script to populate all 13 collections with realistic test data"*

**Step 5:** Show `backend/config/db.js` → explain Mongoose connection

### Things to say:
- *"I was responsible for the entire database layer of this project"*
- *"I designed all 13 Mongoose schemas and the relationships between them"*
- *"I chose MongoDB because of its flexible schema design and native JSON storage"*
- *"I also wrote the seed script to populate 13 collections with realistic mock data"*

---

## PART 8 — SECRET NOTES TOOL (Only visible to you)

> Keep this guide open in a **minimized window** and ALT+TAB when needed.

| Tool | How to use |
|------|-----------|
| **This document in VS Code** | Open as `.md` file — looks like project documentation to examiner |
| **Phone** | Open this on your phone and glance at it |
| **Notepad** | Copy key points into Notepad — looks like a code file |
| **Sticky Notes** | Win → "Sticky Notes" → place in corner not being screen shared |

---

## QUICK ANSWERS FOR EXAMINER QUESTIONS

**Q: Why MongoDB over MySQL?**
> MongoDB gives flexible schema, JSON-like storage, and horizontal scalability. It also keeps the entire MERN stack in JavaScript.

**Q: What is Mongoose?**
> An ODM (Object Data Modeling) library for MongoDB. It lets us define schemas with validation and relationships — all in JavaScript.

**Q: How are collections related without foreign keys?**
> We use ObjectId references. Example — Restaurant stores `owner` as an ObjectId pointing to a User. We use Mongoose's `.populate()` to fetch the full data — similar to a SQL JOIN.

**Q: How is security handled?**
> Passwords are bcrypt hashed (12 rounds). The password field has `select: false` — never exposed. Reset tokens are SHA-256 hashed and expire in 10 minutes.

**Q: What is the seed script?**
> A script that clears all collections and inserts realistic dummy data — 24 users, 10 restaurants, 60 menu items, 30 reviews, 35 orders, 35 payments — for development and testing.

**Q: What does `.env` do?**
> Stores sensitive config — MongoDB URI, JWT secret, email credentials — outside the codebase so they are never pushed to GitHub.
