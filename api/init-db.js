// init-db.js - Initializes the SQLite database for Analog Club API

const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'database.sqlite');

const initializeDatabase = () => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        reject(err);
        return;
      }

      db.serialize(() => {
        // ============ IMAGE CATEGORIES ============
        // Stores image type categories (staff, member work, film friday, decorative, etc.)
        db.run(`
          CREATE TABLE IF NOT EXISTS image_categories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL UNIQUE,
            description TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `);

        // ============ IMAGE ASSETS ============
        // Central repository for all images with metadata
        db.run(`
          CREATE TABLE IF NOT EXISTS image_assets (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            filename TEXT NOT NULL UNIQUE,
            storage_path TEXT NOT NULL,
            category_id INTEGER,
            uploader_name TEXT,
            image_title TEXT,
            image_description TEXT,
            is_featured BOOLEAN DEFAULT 0,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (category_id) REFERENCES image_categories(id)
          )
        `);

        // ============ FILM FRIDAY SUBMISSIONS ============
        // Tracks Film Friday submissions and schedules
        db.run(`
          CREATE TABLE IF NOT EXISTS film_friday_submissions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            image_asset_id INTEGER NOT NULL UNIQUE,
            photographer_name TEXT NOT NULL,
            submission_notes TEXT,
            featured_week TEXT,
            status TEXT DEFAULT 'pending',
            submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            featured_at DATETIME,
            FOREIGN KEY (image_asset_id) REFERENCES image_assets(id)
          )
        `);

        // ============ EXISTING TABLES (UNCHANGED) ============
        // Photographers table
        db.run(`
          CREATE TABLE IF NOT EXISTS photographers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL UNIQUE,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `);

        // Galleries table
        db.run(`
          CREATE TABLE IF NOT EXISTS galleries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            photographer_id INTEGER NOT NULL,
            name TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (photographer_id) REFERENCES photographers(id)
          )
        `);

        // Photos table (for gallery photos)
        db.run(`
          CREATE TABLE IF NOT EXISTS photos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            gallery_id INTEGER NOT NULL,
            photo_url TEXT NOT NULL,
            photo_name TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (gallery_id) REFERENCES galleries(id)
          )
        `);

        // Staff table
        db.run(`
          CREATE TABLE IF NOT EXISTS staff (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            role TEXT NOT NULL,
            photo_url TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `);

        // Open calls table
        db.run(`
          CREATE TABLE IF NOT EXISTS opencalls (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT,
            photo_url TEXT,
            deadline TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `);

        // Resources table
        db.run(`
          CREATE TABLE IF NOT EXISTS resources (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT,
            photo_url TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `);

        // Magazines table
        db.run(`
          CREATE TABLE IF NOT EXISTS magazines (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT,
            photo_url TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `, (err) => {
          if (err) {
            reject(err);
          } else {
            resolve(db);
          }
        });
      });
    });
  });
};

module.exports = { initializeDatabase, dbPath };
