📖 Project Documentation – Bluebrick Realty (Real Estate Web App)

Thank you for downloading Bluebrick Realty, a modern Next.js + Firebase real estate application.
This documentation will guide you through setup, customization, and deployment.

1. 📂 Project Overview

Bluebrick Realty is a real estate listing platform built with:

Next.js (App Router) – Fast, SEO-optimized React framework

TailwindCSS – Utility-first styling for responsive design

Firebase – Authentication & backend services

TypeScript – Type safety

Features:

Responsive Navbar (Home, Properties, About, Contact, Dashboard)

Firebase Authentication (Login / Signup / Dashboard)

Hero Banner with overlay

Property Listing Cards in grid layout

Mobile responsive design

Easy deployment on Vercel

2. ⚙️ Installation
2.1 Prerequisites

Node.js 18+ installed

npm or yarn

Firebase account (free tier works)

Git (optional but recommended)

2.2 Steps

Download or Clone Project

git clone https://github.com/yourusername/bluebrick-realty.git
cd bluebrick-realty


Install Dependencies

npm install


Setup Firebase

Go to Firebase Console

Create a new project → Enable Email/Password Authentication

Copy Firebase Config → Paste into src/firebase/config.ts

Add Environment Variables
Create .env.local in project root:

NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id


Run Development Server

npm run dev


Open → http://localhost:3000

3. 🧭 Project Structure
bluebrick-realty/
│── public/                # Static assets (images, icons, logos)
│── src/
│   ├── app/               # Next.js pages (App Router)
│   │   ├── properties/    # Property listing page
│   │   ├── about/         # About page
│   │   ├── contact/       # Contact page
│   │   ├── login/         # Login page
│   │   └── signup/        # Signup page
│   ├── components/        # Reusable components
│   │   ├── Navbar.tsx
│   │   └── PropertyCard.tsx
│   ├── firebase/          # Firebase configuration
│   └── styles/            # Global styles
│── .env.local             # Firebase keys
│── package.json
│── tailwind.config.js
│── DOCUMENTATION.md       # This file

4. 🎨 Customization
4.1 Change Logo

Replace public/assets/icons/logo.jpeg with your logo.
Update size in Navbar.tsx if needed:

<div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden">
   <img src="/assets/icons/logo.jpeg" alt="Logo" />
</div>

4.2 Update Colors

Edit tailwind.config.js or replace Tailwind classes in components. Example:

<Link href="/login" className="px-4 py-2 bg-blue-600 text-white rounded-lg">

4.3 Add New Property

Edit properties array inside properties/page.tsx:

{
  id: "11",
  title: "New Property",
  location: "Your City",
  price: "$500,000",
  imageUrl: "/assets/exterior/newhouse.webp",
}

5. 🔐 Authentication

Login → /login

Signup → /signup

Dashboard only visible when logged in (/dashboard)

Authentication is handled with:

import { onAuthStateChanged } from "firebase/auth";

6. 📱 Responsive Design

Navbar → Responsive (desktop: full menu, mobile: hamburger menu placeholder).

Property grid → sm:grid-cols-2 / lg:grid-cols-3 for responsiveness.

7. 🚀 Deployment
Deploy on Vercel

Push project to GitHub

Go to Vercel
 → Import Project

Add environment variables (.env.local values)

Deploy 🎉

8. 🛠️ Troubleshooting

Problem: Navbar logo too big
Fix: Reduce size in Navbar.tsx (w-16 h-16 → w-10 h-10).

Problem: Navbar links not showing
Fix: Ensure parent <div> has flex + justify-between, and links have md:flex.

Problem: Images not loading
Fix: Place images inside /public/assets/... and use relative path (/assets/...).

9. 📜 License

This project is licensed under the MIT License.
You are free to use and modify with attribution.
