# UI Component Plan for LMS Project

## 1. Reusable Components
These components will be used across multiple pages.

- **Navbar**: Top navigation bar with logo and links.
- **Footer**: Bottom section with copyright and navigation.
- **Button**: Reusable button with variants.
- **Input**: Reusable text/password/email input.
- **Card (Optional)**: For course previews.
- **Modal (Future)**: For popups (login, alerts, etc.)

---

## 2. Layout Components
These wrap page content and provide consistent layouts.

- **MainLayout**: Wrapper for public pages.
- **DashboardLayout**: Sidebar + navbar layout for logged-in users.

---

## 3. Page-level Components
These belong to specific pages.

- **HomePage Sections**
  - HeroSection
  - FeatureSection

- **Auth Pages**
  - LoginPage
  - RegisterPage

- **Dashboard Pages**
  - DashboardHome
  - CoursesPage
  - ProfilePage

---

## 4. Folder Structure Plan

lms-project/
│
├── app/
│ ├── layout.js
│ ├── globals.css
│ │
│ ├── login/
│ │ └── page.js
│ │
│ ├── dashboard/
│ │ └── page.js
│ │
│ └── (other future pages)
│
├── components/
│ ├── ui/
│ │ ├── Button.js
│ │ ├── Input.js
│ │
│ ├── layout/
│ │ ├── Navbar.js
│ │ ├── Footer.js
│ │ └── DashboardLayout.js
│
├── ui-plan.md
├── README.md
└── package.json

yaml
Copy code

---

## 5. Styling & Responsiveness Strategy
- Use Tailwind utility classes: `flex`, `grid`, `gap`, `p-*`, `w-full`, `md:flex`, `lg:grid`
- Use **mobile-first design**
- Navbar collapses on small screens
- Dashboard layout becomes vertical on mobile

---

## 6. Deliverables for Assignment
- Functional UI skeleton
- No functionality (no API calls or auth yet)