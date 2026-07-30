# ChynCore - Business Operating System

A web application designed for small business owners to manage all daily operations from one place.

## Project Structure

```
├── backend/              # Node.js + Express API server
│   ├── server.js        # Main server file
│   ├── package.json     # Backend dependencies
│   ├── .env.example     # Environment variables template
│   └── database/        # Database files
│       ├── connection.js    # Database connection
│       ├── schema.sql       # Database schema
│       └── init.js          # Database initialization script
│
├── frontend/            # React + Vite UI
│   ├── src/
│   │   ├── main.jsx     # React entry point
│   │   ├── App.jsx      # Main app component
│   │   ├── index.css    # Tailwind CSS
│   │   ├── components/  # Reusable UI components
│   │   │   ├── Layout.jsx
│   │   │   └── Sidebar.jsx
│   │   └── pages/       # Page components
│   │       ├── Dashboard.jsx
│   │       └── Login.jsx
│   ├── vite.config.js   # Vite configuration
│   ├── tailwind.config.js # Tailwind CSS configuration
│   └── package.json     # Frontend dependencies
│
└── database/            # Database documentation
```

## Core Modules

- **Dashboard** - Business snapshot and action items
- **Income** - Track money coming in
- **Expenses** - Track money going out
- **Bills** - Manage recurring/one-time bills
- **Staff** - Employee management, salary, cash advances
- **Tasks** - To-do management with priority
- **Reports** - Financial reports and analytics
- **Notifications** - System alerts
- **Settings** - Configuration

## Getting Started

### Prerequisites

- Node.js 18+ ([Download](https://nodejs.org/))
- PostgreSQL 12+ ([Download](https://www.postgresql.org/))

### Setup

#### 1. Create Backend Environment File

```bash
cd backend
cp .env.example .env
```

Edit `.env` with your database credentials:

```env
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=chyncore
JWT_SECRET=your_secret_key_here
```

#### 2. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend (in a new terminal)
cd frontend
npm install
```

#### 3. Initialize Database

First, create the PostgreSQL database:

```bash
createdb chyncore
```

Then initialize the schema:

```bash
cd backend
npm run db:init
```

#### 4. Start the Application

**Backend (Terminal 1):**

```bash
cd backend
npm run dev
```

Should see: `✅ ChynCore API running on http://localhost:5000`

**Frontend (Terminal 2):**

```bash
cd frontend
npm run dev
```

Should see: `http://localhost:3000`

### Open in Browser

Visit `http://localhost:3000` and you should see the ChynCore login page.

## Development

### Backend Development

The backend uses:
- **Express.js** - Web framework
- **PostgreSQL** - Database
- **UUID** - Unique identifiers
- **JWT** - Authentication tokens

Key files:
- `server.js` - Main Express app
- `database/connection.js` - Database connection pool
- `database/schema.sql` - Database tables and indexes

### Frontend Development

The frontend uses:
- **React 18** - UI framework
- **Vite** - Build tool (fast!)
- **React Router** - Page navigation
- **Tailwind CSS** - Styling
- **Axios** - API requests

Key files:
- `src/App.jsx` - Main app routing
- `src/components/Layout.jsx` - Page layout
- `src/components/Sidebar.jsx` - Navigation menu
- `src/pages/*` - Page components

## Design System

**Colors:**
- Background: `#0f0f0f` (Dark Charcoal)
- Cards: `#1a1a1a` (Charcoal)
- Text: `#ffffff` (White)
- Accent: `#10b981` (Emerald Green)

**Components:**
- `.card` - Rounded container
- `.btn-primary` - Green button
- `.btn-secondary` - Gray button
- `.input` - Form input field
- `.label` - Form label

## Database Schema

### Core Tables

**users** - Owner and staff accounts

**staff** - Employee information

**salary** - Employee salary data

**income** - Money coming in

**expenses** - Money going out

**bills** - Recurring/one-time bills

**cash_advances** - Staff cash advance requests

**online_payments** - Online payment verification

**tasks** - To-do items

**announcements** - Owner announcements

**activity_log** - Audit trail

**notifications** - System notifications

See `backend/database/schema.sql` for full schema.

## API Endpoints (To Be Implemented)

```
Authentication
POST   /auth/register
POST   /auth/login
POST   /auth/logout

Income
GET    /income
POST   /income
PUT    /income/:id
DELETE /income/:id

Expenses
GET    /expenses
POST   /expenses
PUT    /expenses/:id
DELETE /expenses/:id

Bills
GET    /bills
POST   /bills
PUT    /bills/:id
DELETE /bills/:id

Staff
GET    /staff
GET    /staff/:id
POST   /staff
PUT    /staff/:id

Tasks
GET    /tasks
POST   /tasks
PUT    /tasks/:id
DELETE /tasks/:id

... and more
```

## Next Steps

1. ✅ Project structure created
2. ✅ Database schema designed
3. ⬜ Authentication system
4. ⬜ API endpoints
5. ⬜ Frontend pages
6. ⬜ Form handling
7. ⬜ Reports
8. ⬜ Notifications

## Questions?

- Database: Check `backend/database/schema.sql`
- API: Check `backend/server.js`
- Frontend: Check `frontend/src/App.jsx`
