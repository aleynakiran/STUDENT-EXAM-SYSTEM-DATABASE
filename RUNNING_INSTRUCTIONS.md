# Running Instructions

## Quick Start Guide

This guide will help you run the Student Information and Exam System on your computer.

## Prerequisites

Before starting, make sure you have:
- **Node.js** (v18 or higher) installed
- **MySQL Server** (v8.0 or higher) installed and running
- **npm** (comes with Node.js)

## Step 1: Automatic Setup (Recommended)

### Run the setup script:

```bash
./setup.sh
```

This script will:
- ✅ Install all backend dependencies
- ✅ Install all frontend dependencies
- ✅ Ask for your MySQL password
- ✅ Create the database automatically
- ✅ Update the MySQL password in `server.js`

**Note:** The script will prompt you for your MySQL password (it won't be visible as you type).

## Step 2: Start the Backend Server

Open a terminal and run:

```bash
cd server
npm start
```

You should see:
```
🚀 Server running on http://localhost:5002
✅ Connected to MySQL database
```

**Keep this terminal open!** The backend must stay running.

## Step 3: Start the Frontend Server

Open a **new terminal window/tab** and run:

```bash
cd client
npm run dev
```

You should see something like:
```
VITE v5.4.21  ready in 280 ms

➜  Local:   http://localhost:3000/
```

**Note:** If port 3000 is in use, Vite will automatically use another port (3001, 3002, etc.). Use the URL shown in the terminal.

## Step 4: Open in Browser

1. Copy the URL shown in the frontend terminal (e.g., `http://localhost:3000`)
2. Open it in your web browser (Chrome, Safari, Firefox, etc.)
3. The application should now be running!

## Troubleshooting

### Port Already in Use

If you see `EADDRINUSE: address already in use :::5002`:

**For Backend:**
```bash
kill -9 $(lsof -ti:5002)
cd server && npm start
```

**For Frontend:**
The frontend will automatically try another port if 3000 is in use. Just use the URL shown in the terminal.

### Database Connection Error

If you see `❌ Database connection error`:

1. Make sure MySQL is running:
   ```bash
   # macOS
   brew services start mysql
   # or check if it's running
   ps aux | grep mysql
   ```

2. Verify your MySQL password in `server/server.js` matches your actual MySQL password

3. Make sure the database exists:
   ```bash
   mysql -u root -p < database.sql
   ```

### Cannot Find Module Error

If you see module errors, make sure dependencies are installed:

```bash
cd server && npm install
cd ../client && npm install
```

## Manual Setup (Alternative)

If the automatic setup script doesn't work, follow these steps:

### 1. Install Dependencies

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd client
npm install
```

### 2. Create Database

```bash
mysql -u root -p < database.sql
```

Or in MySQL shell:
```sql
source database.sql
```

### 3. Update MySQL Password

Edit `server/server.js` and update the password:
```javascript
password: 'YOUR_MYSQL_PASSWORD',
```

### 4. Start Servers

Follow Steps 2 and 3 from the Quick Start Guide above.

## Running on a Different Computer

When moving the project to a different computer:

1. Run `./setup.sh` on the new computer
2. Enter the MySQL password for that computer
3. The script will automatically configure everything

## Stopping the Application

To stop the application:

1. Go to the terminal running the backend
2. Press `Ctrl + C` to stop the backend
3. Go to the terminal running the frontend
4. Press `Ctrl + C` to stop the frontend

## Important Notes

- **Keep both terminals open** while using the application
- The backend must be running for the frontend to work
- The database persists even after closing the application
- If you close VS Code or the terminals, you'll need to restart both servers

## Need Help?

If you encounter any issues:
1. Check that MySQL is running
2. Verify both servers are running (backend and frontend)
3. Check the terminal for error messages
4. Make sure you're using the correct URL (check the frontend terminal for the actual port)

## Summary

**To run the project:**
1. Run `./setup.sh` (first time only)
2. Start backend: `cd server && npm start`
3. Start frontend: `cd client && npm run dev` (in a new terminal)
4. Open the URL shown in the frontend terminal

That's it! 🎉

