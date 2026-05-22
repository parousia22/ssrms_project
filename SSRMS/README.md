# SSRMS - School Student Results Management System
**Groupe Scolaire Kamonyi | National Practical Exam 2025**

## Project Structure
```
SSRMS/
├── backend-project/     → Node.js + Express + MySQL API
└── frontend-project/    → React + Vite + Tailwind CSS
```

---

## Setup Instructions

### Step 1 — Database
1. Open MySQL (phpMyAdmin or terminal)
2. Run the SQL file: `backend-project/db/schema.sql`
3. This creates the `ssrms` database with all tables

### Step 2 — Backend
```bash
cd backend-project
npm install
node server.js
```
> Runs on http://localhost:5000

**Edit `db/connection.js`** if your MySQL password is not empty:
```js
password: 'your_mysql_password'
```

### Step 3 — Frontend
```bash
cd frontend-project
npm install
npm run dev
```
> Runs on http://localhost:5173

---

## Features
- ✅ Session-based login/register (bcrypt passwords)
- ✅ Student form (Insert)
- ✅ Class form (Insert)
- ✅ Result form (Insert, Update, Delete, Retrieve)
- ✅ Auto-grade calculation (A/B/C/D/F)
- ✅ Monthly Reports with Rank, Grade, Remarks
- ✅ Responsive UI with Tailwind CSS
- ✅ Classic navy & gold theme

## Grading Scale
| Grade | Percentage | Remarks    | Points |
|-------|-----------|------------|--------|
| A     | 80–100%   | Distinction | 4     |
| B     | 65–79%    | Merit       | 3     |
| C     | 50–64%    | Pass        | 2     |
| D     | 40–49%    | Weak Pass   | 1     |
| F     | 0–39%     | Fail        | 0     |
