# LinkLens – Smart URL Analytics Platform

A full-stack URL shortening and analytics platform built with **React, Node.js, Express and MySQL**. Shorten links, create custom aliases, generate QR codes, set expiry dates and track performance through a clean analytics dashboard.

**Live demo:** https://link-lens-three.vercel.app

**Backend API:** https://linklens-6p1j.onrender.com

> The backend runs on a free Render instance, so the very first request after a period of inactivity can take 30 to 60 seconds while the server wakes up.

<<<<<<< HEAD
## Screenshots

| Home | Dashboard | All Links |
|---|---|---|
=======
---

## Screenshots

| Home                               | Dashboard                                    | All Links                            |
| ---------------------------------- | -------------------------------------------- | ------------------------------------ |
>>>>>>> 75a81f7 (Add screenshots)
| ![Home](docs/screenshots/home.png) | ![Dashboard](docs/screenshots/dashboard.png) | ![Links](docs/screenshots/links.png) |

---

## Features

- **URL Shortening** – turn long URLs into short, shareable links
- **Custom Aliases** – choose your own short code (unique per link)
- **QR Code Generation** – instant QR code for every short link
- **Click Tracking** – every redirect is recorded
- **Expiry Date Management** – links can expire on a chosen date
- **Analytics Dashboard** – total links, total clicks, active vs expired links and a click performance chart
- **Top Performing Links** – ranked by number of clicks
- **Recent Activity Feed** – latest links created
- **Search & Filters** – search by short code, filter by All / Active / Expired
- **Responsive UI** – works on desktop and mobile

---

## Tech Stack

<<<<<<< HEAD
| Layer | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS, Chart.js, Axios |
| Backend | Node.js, Express.js |
| Database | MySQL (TiDB Cloud in production), `mysql2` connection pool |
=======
| Layer      | Technologies                                               |
| ---------- | ---------------------------------------------------------- |
| Frontend   | React, Vite, Tailwind CSS, Chart.js, Axios                 |
| Backend    | Node.js, Express.js                                        |
| Database   | MySQL (TiDB Cloud in production), `mysql2` connection pool |
>>>>>>> 75a81f7 (Add screenshots)
| Deployment | Vercel (frontend), Render (backend), TiDB Cloud (database) |

---

## System Architecture

```mermaid
flowchart LR
    U[User Browser] -->|HTTPS| F[React + Vite Frontend<br/>Vercel]
    F -->|REST API via Axios| B[Node.js + Express API<br/>Render]
    B -->|mysql2 pool, TLS| D[(MySQL / TiDB Cloud)]
    V[Visitor opens short link] -->|GET short code| B
    B -->|lookup, expiry check, log click| D
    B -->|HTTP redirect| T[Original URL]
```

### How a short link works

1. The user submits a long URL (optionally with a custom alias and expiry date) from the frontend.
2. The API validates the input, generates a short code (or uses the alias) and stores the link in MySQL.
3. The API returns the short code and a QR code for the link.
4. When someone opens the short link, the server looks up the code, checks that it has not expired, records the click and redirects to the original URL.
5. The dashboard reads aggregated data (totals, top links, recent activity) from the analytics endpoint.

---

## Project Structure

```
LinkLens/
├── Backend/
│   ├── server.js            # Express app entry point
│   ├── ...                  # routes, controllers and DB config
│   └── package.json
├── Database/                # SQL schema / setup
├── Frontend/
│   ├── public/              # favicon and static assets
│   ├── src/
│   │   ├── components/      # reusable UI components
│   │   ├── pages/           # Home, Dashboard, Links
│   │   ├── services/
│   │   │   └── linkService.js   # Axios API layer
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   └── package.json
└── README.md
```

---

## API Endpoints

Base path: `/api/links`

<<<<<<< HEAD
| Method | Endpoint | Description |
|---|---|---|
| POST | `/shorten` | Create a short link (URL, optional alias, optional expiry date) |
| GET | `/all` | List all links with status and click counts |
| GET | `/analytics` | Dashboard data: totals, top links, recent activity |
| GET | `/qr/:shortCode` | QR code for a short link |
=======
| Method | Endpoint         | Description                                                     |
| ------ | ---------------- | --------------------------------------------------------------- |
| POST   | `/shorten`       | Create a short link (URL, optional alias, optional expiry date) |
| GET    | `/all`           | List all links with status and click counts                     |
| GET    | `/analytics`     | Dashboard data: totals, top links, recent activity              |
| GET    | `/qr/:shortCode` | QR code for a short link                                        |
>>>>>>> 75a81f7 (Add screenshots)

Opening a short link (`/:shortCode`) redirects to the original URL, or shows an expired message if the link is past its expiry date.

---

## Getting Started (Local Setup)

### Prerequisites

- Node.js 18 or higher
- A MySQL-compatible database (local MySQL or TiDB Cloud)

### 1. Clone the repository

```bash
git clone https://github.com/vishhh-0009/LinkLens.git
cd LinkLens
```

### 2. Set up the database

Create a database and run the SQL schema from the `Database` folder.

### 3. Configure and start the backend

```bash
cd Backend
npm install
```

Create `Backend/.env`:

```env
PORT=5000
DB_HOST=your_db_host
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=your_db_name
DB_PORT=3306
<<<<<<< HEAD
DB_SSL=true
=======
DB_SSL=false
>>>>>>> 75a81f7 (Add screenshots)
```

```bash
npm run dev
```

You should see `MySQL Connected Successfully!` in the terminal.

### 4. Configure and start the frontend

```bash
cd Frontend
npm install
```

Create `Frontend/.env`:

```env
VITE_API_URL=http://localhost:5000
```

```bash
npm run dev
```

Open http://localhost:5173.

---

## Environment Variables

### Backend

<<<<<<< HEAD
| Variable | Description |
|---|---|
| `PORT` | Server port (set automatically by Render in production) |
| `DB_HOST` | Database host |
| `DB_USER` | Database user |
| `DB_PASSWORD` | Database password |
| `DB_NAME` | Database name |
| `DB_PORT` | Database port (3306 for MySQL, 4000 for TiDB Cloud) |
| `DB_SSL` | Set to `true` to enable TLS (required by TiDB Cloud) |

### Frontend

| Variable | Description |
|---|---|
=======
| Variable      | Description                                             |
| ------------- | ------------------------------------------------------- |
| `PORT`        | Server port (set automatically by Render in production) |
| `DB_HOST`     | Database host                                           |
| `DB_USER`     | Database user                                           |
| `DB_PASSWORD` | Database password                                       |
| `DB_NAME`     | Database name                                           |
| `DB_PORT`     | Database port (3306 for MySQL, 4000 for TiDB Cloud)     |
| `DB_SSL`      | Set to `true` to enable TLS (required by TiDB Cloud)    |

### Frontend

| Variable       | Description                                       |
| -------------- | ------------------------------------------------- |
>>>>>>> 75a81f7 (Add screenshots)
| `VITE_API_URL` | Base URL of the backend, without a trailing slash |

> Vite reads environment variables only at startup, so restart `npm run dev` after changing `.env`. On Vercel, add `VITE_API_URL` in the project settings and redeploy.

---

## Deployment

<<<<<<< HEAD
| Service | Platform | Notes |
|---|---|---|
| Frontend | Vercel | Set `VITE_API_URL` to the Render backend URL |
| Backend | Render | Add all `DB_*` variables, including `DB_SSL=true` |
=======
| Service  | Platform   | Notes                                               |
| -------- | ---------- | --------------------------------------------------- |
| Frontend | Vercel     | Set `VITE_API_URL` to the Render backend URL        |
| Backend  | Render     | Add all `DB_*` variables, including `DB_SSL=true`   |
>>>>>>> 75a81f7 (Add screenshots)
| Database | TiDB Cloud | MySQL-compatible, requires secure (TLS) connections |

Both Vercel and Render redeploy automatically on every push to `main`.

<<<<<<< HEAD
=======
---

## Challenges Solved

- **Production-only failures:** debugged a `404 /undefined/api/...` error caused by a missing `VITE_API_URL` build variable using the browser Network tab.
- **Secure database connections:** fixed the `insecure transport` error from TiDB Cloud by enabling TLS in the `mysql2` pool, controlled by an environment flag so local development still works.
- **Environment parity:** moved secrets out of the repository and into platform environment settings for Vercel and Render.

---

>>>>>>> 75a81f7 (Add screenshots)
## Future Improvements

- User accounts and per-user link dashboards
- Geographic and device-level click analytics
- Rate limiting and abuse protection
- Bulk link creation and CSV export
<<<<<<< HEAD
=======

---
>>>>>>> 75a81f7 (Add screenshots)

## Author

**Vishakha Ahirwar**
<<<<<<< HEAD
GitHub: https://github.com/vishhh-0009
=======
GitHub: (https://github.com/vishhh-0009)
>>>>>>> 75a81f7 (Add screenshots)
