# THE CHAIR — Barbershop Booking Website & Appointment System (Next.js + Express + MongoDB)

**A full-stack barbershop booking website: clients book a barber online by service, barber, date and time, and staff run the shop from an admin dashboard.** Built by [Abdullah Malik](https://abdullahmalik.work) at [Fluxwright](https://www.fluxwright.co).

**Live demo: [the-chair.fluxwright.co](https://the-chair.fluxwright.co)** · [Book an appointment](https://the-chair.fluxwright.co/booking)

[![THE CHAIR barbershop booking website home page](docs/the-chair-barbershop-booking-website.jpg)](https://the-chair.fluxwright.co)

THE CHAIR is a concept brand used to demonstrate a premium barber appointment booking system. It pairs an editorial public site with real booking logic (live availability, slot locking, change requests) and a complete admin/operations panel. Use it as a reference for a barber shop website, a salon booking system or any appointment-based business.

## Features

- **Online barber booking** in five steps — service, barber, date, time, details — with live availability from each barber's schedule and existing appointments.
- **No double bookings** — a slot is locked while a client books it; confirmation page with a booking reference; booking notifications emailed through a mail relay.
- **Client accounts** (JWT) — view appointments, request changes, leave reviews.
- **Admin dashboard** — appointments (create, edit, cancel, approve/reject change requests), services, barbers, clients, reviews, journal, lookbook, memberships, site content and settings.
- **Editorial public site** — services and prices, barber profiles, membership plans, lookbook, the house, journal, visit page with map directions.
- **CMS-driven content with safe fallbacks** — sections stay intact even when the database is only partly populated.
- Smooth scrolling and motion (Framer Motion, Lenis) with mobile/touch and reduced-motion fallbacks.

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, Lenis, React Hook Form + Zod |
| Backend | Node.js, Express, MongoDB (Mongoose), JWT auth |
| Hosting | Cloudflare Workers (frontend via OpenNext, API as a Worker) |

## Structure

- `frontend/` — Next.js App Router app (public site, booking flow, client account, admin)
- `backend/` — Express REST API (`src/routes.js`, booking/availability logic in `src/booking.js`, seed data in `src/seed.js`)

## V3 stability and UX pass

This revision focuses on fixing the previously fragile route and interaction behavior rather than adding another visual layer on top.

- Non-home routes now use a readable solid/adaptive header from the first viewport.
- Desktop scroll-linked transforms are disabled when the layout changes into mobile/touch swipe patterns.
- Sticky/pinned scenes have bounded responsive fallbacks instead of translating content off-screen.
- Hover-expansion compositions use state/layout motion rather than unsafe fixed widths.
- Core imagery uses a safe `EditorialImage` wrapper. Remote CMS/media failures fall back to local branded assets without collapsing the layout.
- Public live-data collections are padded with art-directed fallback content, so a partially populated MongoDB CMS cannot break sections that require a minimum number of services, barbers, looks, or journal stories.
- Interactive-looking controls now have actions. The booking month calendar works, visit address can be copied, directions opens a map search, journal stories open in a reader, journal index filters work, and newsletter UI has a local confirmation state.
- Fake play controls were converted into editorial film metadata where no actual video asset exists.
- Decorative emoji/dingbat characters were removed from the professional UI.
- Tablet/intermediate-width layouts received dedicated stability rules.
- Keyboard focus styles and touch-safe alternatives remain enabled.

## Public routes

- `/`
- `/services`
- `/barbers`
- `/barbers/[slug]`
- `/membership`
- `/lookbook`
- `/house`
- `/journal`
- `/visit`
- `/booking`
- `/booking/success`
- `/account`
- `/review`

## Admin routes

- `/admin/login`
- `/admin`
- `/admin/appointments`
- `/admin/services`
- `/admin/barbers`
- `/admin/clients`
- `/admin/reviews`
- `/admin/journal`
- `/admin/lookbook`
- `/admin/memberships`
- `/admin/content`
- `/admin/settings`

## Getting started (run locally)

### Backend

```bash
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev
```

### Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

## Seed admin

- Email: `admin@thechair.local`
- Password: `ChangeMe123!`

Change the seed credentials before any real deployment.

## Image system

The designed fallback photography URLs are centralized in `frontend/data/media.ts`. Every public image renders through `frontend/components/media/EditorialImage.tsx`. If a remote image or a CMS-entered URL fails, the component automatically switches to a local branded fallback in `frontend/public/media/`, preserving the composition and preventing broken-image UI.

## FAQ

**What is THE CHAIR?**
A full-stack barbershop booking website and appointment system built by Abdullah Malik at Fluxwright: an editorial public site plus online booking, client accounts and an admin dashboard.

**How does online barber booking work?**
Five steps: service, barber, date, time and details. Availability is calculated live, and the chosen slot is locked while you book so two clients can't take the same chair.

**What can the admin dashboard do?**
Manage appointments and change requests, services, barbers, clients, reviews, journal stories, lookbook images, memberships, site content and settings.

**What tech stack does it use?**
Next.js 15, React 19, TypeScript and Tailwind CSS on the frontend; Node.js, Express, MongoDB and JWT on the backend; deployed on Cloudflare Workers.

**Is THE CHAIR a real barbershop?**
No — it is a concept brand that demonstrates the booking system. Shop details are illustrative.

**Can I get a booking website like this for my barbershop or salon?**
Yes — [Fluxwright](https://www.fluxwright.co) designs and builds custom booking websites and web apps.

## Author

Built by **[Abdullah Malik](https://abdullahmalik.work)** · **[Fluxwright](https://www.fluxwright.co)**
[GitHub](https://github.com/MalikAbdullahhh) · [LinkedIn](https://www.linkedin.com/in/abdullahmalik7/)
