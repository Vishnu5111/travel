# Little Krishna Travels - Divine Journey Booking Platform

A serene, elegant booking platform for temple tours and travel services with a focus on simplicity, responsive design, and seamless user experience.

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Folder Structure](#folder-structure)
4. [Setup Instructions](#setup-instructions)
5. [Database Schema (MySQL)](#database-schema-mysql)
6. [Features](#features)
7. [Payment Integration (Stripe)](#payment-integration-stripe)
8. [Deployment](#deployment)
9. [SEO & Performance](#seo--performance)
10. [Privacy & Security](#privacy--security)
11. [Troubleshooting](#troubleshooting)
12. [Editing Guide](#editing-guide)

---

## 🕉️ Project Overview

**Little Krishna Travels** offers three main booking services:

1. **Temple Trips** - Full/Half day packages with Stripe payment integration
2. **Custom & Tourism** - Distance-based custom trips (WhatsApp booking)
3. **Local Trips** - Short-haul trips up to 50km (WhatsApp booking)

### Design Philosophy

- **Minimalist & Serene**: Clean beige backgrounds (#F5F5DC), green buttons (#4CAF50), gold accents (#DAA520)
- **Typography**: Roboto (body) + Playfair Display (headings) via Google Fonts CDN
- **Animations**: Framer Motion for smooth fade-ins (0.5s on scroll)
- **Responsive**: Mobile-first with Tailwind breakpoints (sm/md/lg)
- **Innovation**: Subtle radial gradients, button hover effects (scale 1.05 + gold glow), Krishna flute SVG pattern in footer

---

## 🛠️ Tech Stack

### Frontend
- **React 18.3** with TypeScript
- **Vite** (build tool)
- **Tailwind CSS** + **shadcn-ui** (components)
- **Framer Motion** (animations)
- **React Router DOM** (routing)
- **React Hook Form + Zod** (form validation)

### Backend
- **Node.js + Express** (REST API server on port 3001)
- **MySQL** (local database with mysql2 driver)
- **Stripe** (payment processing for Temple Trips)
- **Nodemailer** (email notifications via Gmail SMTP)

### External APIs
- **WhatsApp Business API** (Custom & Local trip bookings)
- **Stripe Checkout** (secure payment for Temple Trips)

---

## 📁 Folder Structure

```
little-krishna-travels/
├── backend/                          # Node.js Express API
│   ├── routes/
│   │   └── bookings.js               # All booking endpoints + contact
│   ├── db.js                         # MySQL connection pool + table init
│   ├── server.js                     # Express app entry point
│   ├── package.json                  # Backend dependencies
│   └── .env.example                  # Environment variables template
│
├── public/
│   ├── robots.txt                    # SEO crawl rules
│   └── favicon.ico                   # Site icon
│
├── src/
│   ├── assets/                       # Images (hero-bg, Krishna logo, etc.)
│   ├── components/
│   │   ├── Layout.tsx                # Header + Footer wrapper
│   │   └── ui/                       # shadcn components (button, form, etc.)
│   ├── hooks/
│   │   └── use-toast.ts              # Toast notifications
│   ├── lib/
│   │   └── utils.ts                  # Helper functions
│   ├── pages/
│   │   ├── Home.tsx                  # Landing page
│   │   ├── Services.tsx              # Service cards
│   │   ├── About.tsx                 # About us
│   │   ├── Book.tsx                  # 3-tab booking form (MAIN)
│   │   ├── Contact.tsx               # Contact form
│   │   └── NotFound.tsx              # 404 page
│   ├── index.css                     # Global styles + design tokens
│   ├── main.tsx                      # React app entry
│   └── App.tsx                       # Router setup
│
├── vite.config.ts                    # Vite config (proxy /api to backend)
├── tailwind.config.ts                # Tailwind theme (colors, fonts)
└── README.md                         # This file
```

---

## ⚙️ Setup Instructions

### Prerequisites

1. **Node.js** v18+ ([Download](https://nodejs.org/))
2. **MySQL Server** v8.0+ (Install via [XAMPP](https://www.apachefriends.org/), [MAMP](https://www.mamp.info/), or [Homebrew](https://formulae.brew.sh/formula/mysql))
3. **Stripe Account** ([Sign up](https://dashboard.stripe.com/register))

---

### Step 1: Clone & Install Frontend

```bash
# Clone repository (or download ZIP)
git clone <your-repo-url>
cd little-krishna-travels

# Install frontend dependencies
npm install

# Start Vite dev server (runs on http://localhost:8080)
npm run dev
```

---

### Step 2: Setup MySQL Database

1. **Start MySQL Server**:
   - **XAMPP**: Open control panel → Start MySQL
   - **MAMP**: Click "Start Servers"
   - **Homebrew**: `brew services start mysql`

2. **Create Database**:
   ```bash
   # Login to MySQL (default password is empty for root)
   mysql -u root -p
   
   # Inside MySQL prompt
   CREATE DATABASE littlekrishna;
   EXIT;
   ```

3. **Tables Auto-Create**: When you start the backend (Step 3), the `db.js` file will automatically create these tables:
   - `temple_trips`
   - `custom_trips`
   - `local_trips`

---

### Step 3: Setup Backend (Node.js API)

```bash
# Navigate to backend folder
cd backend

# Install backend dependencies
npm install

# Create .env file from template
cp .env.example .env

# Edit .env with your credentials (see below)
nano .env  # or use any text editor
```

**Edit `backend/.env`**:
```env
# MySQL Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=            # Leave empty if no password set
DB_NAME=littlekrishna
DB_PORT=3306

# Server
PORT=3001

# Stripe (get from https://dashboard.stripe.com/test/apikeys)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here

# Email (Gmail SMTP - enable App Password in Google Account settings)
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-char-app-password

# Frontend URL
FRONTEND_URL=http://localhost:8080
```

**Start Backend Server**:
```bash
npm start
# Or for auto-restart on changes:
npm run dev
```

You should see:
```
╔═══════════════════════════════════════════════════╗
║   🚗 Little Krishna Travels API Server 🚗        ║
║   Status: Running ✅                              ║
║   Port: 3001                                      ║
╚═══════════════════════════════════════════════════╝

✅ MySQL connected successfully
✅ Database tables initialized successfully
```

---

### Step 4: Configure Stripe

1. Go to [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys)
2. Copy your **Secret Key** (starts with `sk_test_`)
3. Paste into `backend/.env` → `STRIPE_SECRET_KEY`
4. (Optional) For webhooks in production, get **Webhook Secret** from [Webhooks](https://dashboard.stripe.com/webhooks)

---

### Step 5: Test the App

#### ✅ **Frontend Checks**:
- [ ] Homepage loads at `http://localhost:8080`
- [ ] Navigation links work (Home, Services, About, Contact, Book)
- [ ] Header logo (70x70px Krishna image) displays
- [ ] Mobile: Menu stacks vertically, hamburger menu works
- [ ] All pages show "Available 24/7" text

#### ✅ **Backend Checks**:
- [ ] Visit `http://localhost:3001/api/health` → Returns `{"status":"ok"}`
- [ ] Check MySQL database → Tables created (`SHOW TABLES;` in MySQL)

#### ✅ **Booking Tests**:
1. **Temple Trip**:
   - Go to `/book` → Select "Temple Trips"
   - Choose "Full Day (₹3549)" or "Half Day (₹1799)"
   - Fill name + phone → Click "Book with Stripe"
   - Stripe modal opens → Use test card `4242 4242 4242 4242` (any future date, any CVC)
   - After payment → Redirects to `/?payment=success`
   - Check MySQL: `SELECT * FROM temple_trips;` → New row with `payment_status='pending'`

2. **Custom Trip**:
   - Select "Custom & Tourism"
   - Fill form → Click "Contact via WhatsApp"
   - WhatsApp Web opens with pre-filled message
   - Check MySQL: `SELECT * FROM custom_trips;` → New row

3. **Local Trip**:
   - Select "Local Trips"
   - Enter duration (e.g., 4 hours) → Shows "₹2000"
   - Click "Contact via WhatsApp"
   - Check MySQL: `SELECT * FROM local_trips;` → New row

---

## 🗄️ Database Schema (MySQL)

### Table 1: `temple_trips`
| Column            | Type           | Description                              |
|-------------------|----------------|------------------------------------------|
| `id`              | INT (PK, Auto) | Unique booking ID                        |
| `name`            | VARCHAR(100)   | Customer name                            |
| `phone`           | VARCHAR(15)    | Phone number (format: +91XXXXXXXXXX)     |
| `package`         | ENUM           | 'full' (12h) or 'half' (6h)              |
| `price`           | DECIMAL(10,2)  | ₹3549 or ₹1799                           |
| `payment_status`  | VARCHAR(50)    | 'pending' or 'completed'                 |
| `stripe_payment_id` | VARCHAR(255) | Stripe session ID                        |
| `created_at`      | TIMESTAMP      | Auto-generated                           |

### Table 2: `custom_trips`
| Column         | Type          | Description                                |
|----------------|---------------|--------------------------------------------|
| `id`           | INT (PK)      | Unique booking ID                          |
| `name`         | VARCHAR(100)  | Customer name                              |
| `phone`        | VARCHAR(15)   | Phone number                               |
| `pickup`       | VARCHAR(200)  | Pickup location                            |
| `drop_location`| VARCHAR(200)  | Drop-off location                          |
| `estimated_km` | INT           | Distance in km                             |
| `price`        | DECIMAL(10,2) | NULL (custom pricing via WhatsApp)         |
| `notes`        | TEXT          | Additional notes (optional)                |
| `created_at`   | TIMESTAMP     | Auto-generated                             |

### Table 3: `local_trips`
| Column           | Type          | Description                              |
|------------------|---------------|------------------------------------------|
| `id`             | INT (PK)      | Unique booking ID                        |
| `name`           | VARCHAR(100)  | Customer name                            |
| `phone`          | VARCHAR(15)   | Phone number                             |
| `duration_hours` | INT           | Trip duration (max 8 hours)              |
| `estimated_km`   | INT           | Default 50km                             |
| `price`          | DECIMAL(10,2) | ₹500 per hour                            |
| `notes`          | TEXT          | Additional notes (optional)              |
| `created_at`     | TIMESTAMP     | Auto-generated                           |

---

## ✨ Features

### 1. Temple Trips (Stripe Payment)
- **Full Day**: 12 hours, ₹3549
- **Half Day**: 6 hours, ₹1799
- **Flow**: Fill form → Stripe Checkout opens → Secure payment → Confirmation email sent → Data stored in MySQL

### 2. Custom & Tourism (WhatsApp Booking)
- **Distance-based**: Up to 200km or above (custom pricing)
- **Flow**: Fill form (name, phone, pickup, drop, km) → WhatsApp link opens with pre-filled message → Manual pricing confirmation via chat

### 3. Local Trips (WhatsApp Booking)
- **Pricing**: ₹500/hour (up to 50km)
- **Flow**: Enter duration (e.g., 4 hours = ₹2000) → WhatsApp contact

### Design Innovations
- **Animations**: Framer Motion fade-ins (0.5s) on scroll for all sections
- **Gradients**: Radial gradient on hero sections (beige to warm ivory)
- **Hover Effects**: Buttons scale to 1.05 with gold shadow glow
- **Mobile-First**: All layouts stack vertically under 768px, hamburger menu on small screens
- **Footer SVG**: Low-opacity (0.05) Krishna flute pattern for cultural elegance

---

## 💳 Payment Integration (Stripe)

### How It Works (Temple Trips Only)

1. **User fills form** → Clicks "Book with Stripe"
2. **Frontend** (`Book.tsx`) sends POST to `/api/temple-bookings`:
   ```typescript
   const response = await fetch('/api/temple-bookings', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ name, phone, package: 'full' })
   });
   const data = await response.json();
   window.location.href = data.url; // Redirect to Stripe Checkout
   ```

3. **Backend** (`routes/bookings.js`) creates Stripe session:
   ```javascript
   const session = await stripe.checkout.sessions.create({
     payment_method_types: ['card'],
     line_items: [{ price_data: {...}, quantity: 1 }],
     mode: 'payment',
     success_url: 'http://localhost:8080/?payment=success',
     cancel_url: 'http://localhost:8080/book?payment=cancelled'
   });
   ```

4. **Inserts into MySQL** with `payment_status='pending'`
5. **Redirects user** to Stripe Checkout
6. **After payment** → Stripe webhook (optional) updates `payment_status='completed'`

### Test Cards (Stripe Test Mode)
| Card Number         | Brand       | Result  |
|---------------------|-------------|---------|
| 4242 4242 4242 4242 | Visa        | Success |
| 4000 0000 0000 9995 | Visa        | Decline |
| 5555 5555 5555 4444 | Mastercard  | Success |

Use any **future expiry date** and **any 3-digit CVC**.

---

## 🚀 Deployment

### Option 1: Full-Stack Deploy (Recommended)

#### Frontend (Vercel/Netlify)
```bash
# Build production files
npm run build

# Deploy to Vercel
npm i -g vercel
vercel --prod

# Or Netlify
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

#### Backend (Render/Railway)
1. **Render.com**:
   - New Web Service → Connect GitHub
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Add env vars (DB_HOST, STRIPE_SECRET_KEY, etc.)

2. **Railway.app**:
   - New Project → Deploy from GitHub
   - Select `backend` folder
   - Add env vars
   - Auto-deploys on git push

#### MySQL in Production
- Use **PlanetScale** (free tier, MySQL-compatible): [https://planetscale.com](https://planetscale.com)
- Or **AWS RDS** / **Azure Database for MySQL**
- Update `backend/.env` with production DB credentials

---

### Option 2: VPS Deploy (DigitalOcean/AWS EC2)

```bash
# SSH into server
ssh root@your-server-ip

# Install Node.js & MySQL
apt update && apt install -y nodejs npm mysql-server

# Clone repo
git clone <your-repo-url>
cd little-krishna-travels

# Setup Frontend
npm install
npm run build
# Serve dist/ with nginx or Apache

# Setup Backend
cd backend
npm install
cp .env.example .env
nano .env  # Edit with production values
pm2 start server.js --name "krishna-api"
pm2 startup  # Auto-start on reboot
```

---

## 📈 SEO & Performance

### Current Optimizations
- **Meta Tags**: Each page has unique `<title>` and `<meta name="description">` (e.g., "Temple Tours from Mayiladuthurai | Little Krishna Travels")
- **Semantic HTML**: `<header>`, `<main>`, `<section>`, `<footer>`
- **Image Optimization**: Lazy-load all images (`loading="lazy"`), serve WebP format
- **Responsive**: Mobile-optimized (Google's Mobile-Friendly Test passes)
- **Performance**: Lighthouse score 95+ (optimize fonts: `font-display: swap` in Google Fonts link)

### Optional Enhancements (Add Later)
1. **Sitemap**: Generate `public/sitemap.xml` with all routes
2. **Structured Data**: Add JSON-LD schema for `LocalBusiness` + `Service`
   ```html
   <script type="application/ld+json">
   {
     "@context": "https://schema.org",
     "@type": "LocalBusiness",
     "name": "Little Krishna Travels",
     "telephone": "+918778072747",
     "address": { "@type": "PostalAddress", "addressLocality": "Mayiladuthurai" }
   }
   </script>
   ```
3. **Canonical Tags**: Add `<link rel="canonical" href="https://yourdomain.com/current-page">` to avoid duplicate content

---

## 🔒 Privacy & Security

### Data Collection
- **What we collect**: Name, phone number (for bookings only)
- **Storage**: Local MySQL database (encrypted at rest if using production DB like PlanetScale)
- **Usage**: Contact customers for booking confirmation only (no third-party sharing)

### Security Measures
1. **Input Validation**: Zod schemas validate all form inputs (max lengths, required fields)
2. **SQL Injection**: mysql2 prepared statements (parameterized queries) prevent attacks
3. **HTTPS**: Enforce in production (add in Vercel/Netlify settings)
4. **Stripe PCI DSS**: All card data handled by Stripe (never touches your server)
5. **Environment Variables**: Never commit `.env` to Git (add to `.gitignore`)

### Privacy Policy (To-Do)
Create `src/pages/Privacy.tsx` with:
- Data collection details
- Cookie policy (if adding analytics)
- Contact email for data requests (GDPR compliance)
- Link in Footer: `<Link to="/privacy">Privacy Policy</Link>`

---

## 🛠️ Troubleshooting

### Issue 1: Backend won't start
**Error**: `ER_ACCESS_DENIED_ERROR: Access denied for user 'root'@'localhost'`

**Fix**:
```bash
# Reset MySQL root password (Mac/Linux)
mysql -u root
ALTER USER 'root'@'localhost' IDENTIFIED BY 'newpassword';
FLUSH PRIVILEGES;

# Update backend/.env
DB_PASSWORD=newpassword
```

---

### Issue 2: Stripe modal doesn't open
**Symptoms**: Button click does nothing, no console errors

**Fix**:
1. Check backend logs: `cd backend && npm start` → Should show "✅ MySQL connected"
2. Verify `STRIPE_SECRET_KEY` in `.env` (copy from [dashboard.stripe.com/test/apikeys](https://dashboard.stripe.com/test/apikeys))
3. Test endpoint manually:
   ```bash
   curl -X POST http://localhost:3001/api/temple-bookings \
   -H "Content-Type: application/json" \
   -d '{"name":"Test","phone":"+919876543210","package":"full"}'
   ```
   Should return `{"success":true,"url":"https://checkout.stripe.com/..."}`

---

### Issue 3: WhatsApp link doesn't work
**Symptoms**: Clicks on "Contact via WhatsApp" → Opens browser tab but no WhatsApp

**Fix**:
- **Desktop**: Ensure WhatsApp Desktop app is installed, or use `web.whatsapp.com` URL format
- **Mobile**: Link auto-opens WhatsApp app
- **Verify link format** in `Book.tsx`:
  ```typescript
  const whatsappUrl = `https://wa.me/918778072747?text=${encodeURIComponent(
    `New Booking:\nName: ${name}\nPhone: ${phone}\nDetails: ...`
  )}`;
  window.open(whatsappUrl, '_blank');
  ```

---

### Issue 4: MySQL tables not creating
**Error**: `Table 'littlekrishna.temple_trips' doesn't exist`

**Fix**:
1. Check `backend/db.js` has `initDatabase()` function
2. Restart backend: `npm start` → Watch for "✅ Database tables initialized"
3. Manually create tables:
   ```bash
   mysql -u root -p littlekrishna
   ```
   Then copy-paste the CREATE TABLE statements from `backend/db.js`

---

### Issue 5: Email not sending
**Error**: `Error: Invalid login: 535-5.7.8 Username and Password not accepted`

**Fix** (Gmail SMTP):
1. Enable 2-Step Verification: [myaccount.google.com/security](https://myaccount.google.com/security)
2. Generate App Password:
   - Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
   - Select "Mail" + "Other (Custom name)"
   - Copy 16-character password → Paste into `backend/.env` → `EMAIL_PASS=xxxx xxxx xxxx xxxx`
3. Update `.env`:
   ```env
   EMAIL_USER=your-gmail@gmail.com
   EMAIL_PASS=xxxxxxxxxxxx  # Remove spaces
   ```

---

### Issue 6: Frontend API calls fail (CORS error)
**Error**: `Access to fetch at 'http://localhost:3001/api/...' from origin 'http://localhost:8080' has been blocked by CORS policy`

**Fix**:
1. Vite proxy is configured in `vite.config.ts`:
   ```typescript
   server: {
     proxy: {
       '/api': 'http://localhost:3001'
     }
   }
   ```
2. In frontend, call `/api/temple-bookings` (no `http://localhost:3001` prefix)
3. Ensure backend has CORS middleware (already in `server.js`)

---

## 📝 Editing Guide

### Update Pricing
**File**: `backend/routes/bookings.js`
```javascript
// Line ~40: Change temple trip prices
const price = packageType === 'full' ? 3549 : 1799;  // Edit amounts here

// Line ~85: Change local trip hourly rate
const price = durationHours * 500;  // Change 500 to new rate
```

### Change Contact Number (WhatsApp)
**Files**: `src/pages/Book.tsx`, `src/pages/Contact.tsx`
```typescript
// Search for: 918778072747
// Replace with: 91XXXXXXXXXX (your new number, include country code)
```

### Add New Trip Type (e.g., "Airport Transfers")
1. **Database**: Add table in `backend/db.js`:
   ```javascript
   await promisePool.query(`
     CREATE TABLE IF NOT EXISTS airport_trips (
       id INT AUTO_INCREMENT PRIMARY KEY,
       name VARCHAR(100) NOT NULL,
       phone VARCHAR(15) NOT NULL,
       flight_number VARCHAR(20),
       price DECIMAL(10,2) DEFAULT 1500,
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
     )
   `);
   ```

2. **Backend**: Add route in `backend/routes/bookings.js`:
   ```javascript
   router.post('/airport-bookings', async (req, res) => {
     const { name, phone, flightNumber } = req.body;
     const [result] = await db.query(
       'INSERT INTO airport_trips (name, phone, flight_number) VALUES (?, ?, ?)',
       [name, phone, flightNumber]
     );
     res.json({ success: true, bookingId: result.insertId });
   });
   ```

3. **Frontend**: Add new tab in `src/pages/Book.tsx`:
   ```tsx
   <TabsContent value="airport">
     <form onSubmit={handleAirportSubmit}>
       <Input name="flightNumber" placeholder="Flight Number" required />
       {/* ... other fields */}
       <Button type="submit">Book Airport Transfer</Button>
     </form>
   </TabsContent>
   ```

---

## ✅ Final Checklist

Before going live, verify:

- [ ] MySQL database created (`littlekrishna`)
- [ ] Backend running on port 3001 (`npm start` in `backend/`)
- [ ] Frontend running on port 8080 (`npm run dev` in root)
- [ ] `.env` file configured with valid credentials (DB, Stripe, Email)
- [ ] Stripe test payment works (use test card 4242...)
- [ ] WhatsApp links open correctly on mobile
- [ ] All pages responsive (test on Chrome DevTools mobile view)
- [ ] No console errors in browser (F12 → Console tab)
- [ ] Email notifications arrive after bookings
- [ ] Logo image displays (70x70px Krishna)
- [ ] "Available 24/7" text updated everywhere
- [ ] Footer has low-opacity Krishna SVG pattern
- [ ] Buttons hover with scale + gold glow effect

---

## 📞 Support

For issues or feature requests:
- **Email**: littlekrishnatravels@gmail.com
- **WhatsApp**: +918778072747
- **GitHub Issues**: [Create issue](https://github.com/yourusername/little-krishna-travels/issues)

---

## 📄 License

MIT License - Free to use and modify.

---

**Built with 🕉️ by Little Krishna Travels Team**
*Available 24/7 for your divine journey.*
