import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'studentexamsystem.db');
const sqlPath = path.join(__dirname, '..', 'database.sqlite.sql');

// Delete existing database if it exists
if (fs.existsSync(dbPath)) {
  fs.unlinkSync(dbPath);
  console.log('🗑️  Existing database deleted');
}

// Create new database
const db = new Database(dbPath);
console.log('✅ SQLite database created');

// Read and execute SQL file
const sql = fs.readFileSync(sqlPath, 'utf8');

// Enable foreign keys
db.exec('PRAGMA foreign_keys = ON;');

// Execute the entire SQL file at once
// SQLite can handle multiple statements in a single exec call
try {
  // Remove comments and clean up
  const cleanedSql = sql
    .split('\n')
    .filter(line => !line.trim().startsWith('--') && line.trim().length > 0)
    .join('\n');
  
  db.exec(cleanedSql);
  console.log('✅ SQL statements executed');
} catch (error) {
  console.error('Error executing SQL:', error.message);
  process.exit(1);
}

db.close();
console.log('✅ Database initialized with sample data');
console.log('📁 Database file: ' + dbPath);

