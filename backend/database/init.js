import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { query } from './connection.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const initDatabase = async () => {
  try {
    console.log('📦 Initializing ChynCore database...');

    // Read schema file
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf-8');

    // Execute schema
    await query(schema);

    console.log('✅ Database initialized successfully!');
    console.log('📊 Tables created:');
    console.log('  - users, staff, salary');
    console.log('  - income, expenses, bills');
    console.log('  - cash_advances, online_payments');
    console.log('  - tasks, announcements');
    console.log('  - activity_log, notifications');

    process.exit(0);
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    process.exit(1);
  }
};

initDatabase();
