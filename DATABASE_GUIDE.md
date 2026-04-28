# Analog Club Database Guide

## Overview

This guide explains the database structure, image storage strategy, and how to manage images for the Analog Photography Club website. The database uses **SQLite** for data persistence and is designed to grow with the club's needs without extra cost.

---

### 1. **How and where are images being stored?**

**Short Answer:** Images are stored in two places:
- **Static files**: Images currently live in `/public/images/` folder (served as static assets)
- **Metadata**: Image information (path, category, uploader, title) is stored in the SQLite database

**For Production/Scalability:**
- As the site grows, migrate to **cloud storage** (AWS S3, Firebase Storage, Google Cloud Storage, or similar)
- This prevents your server from getting too large and allows better performance
- The database still tracks metadata (only the image files move to the cloud)

### 2. **How will we add more images in the future?**

**Three approaches (in order of complexity):**

#### **Option A: Simple (Current) - Manual file upload + database entry**
1. Admin uploads image file to `/public/images/` folder
2. Admin adds image record to database via API call or admin panel
3. Website displays image from database

#### **Option B: Better - Admin Upload Panel (Recommended for non-technical users)**
- Creat Admin image upload component with a web form
- Marketing team logs in and:
  - Selects image file
  - Chooses category (Staff, Member Work, Film Friday, etc.)
  - Adds title and description
  - Clicks "Upload"
- System automatically saves file and database entry

#### **Option C: Advanced - Cloud storage with CDN**
- Images uploaded to AWS S3 or similar
- Database stores S3 URLs
- Much better for scalability and performance

---

## 📊 Database Schema

### **Core Tables (Existing)**
These were already in your database:
- `photographers` - Photography contributors
- `galleries` - Photo galleries
- `photos` - Individual photos in galleries
- `staff` - Staff member profiles
- `opencalls` - Open calls for submissions
- `resources` - Club resources
- `magazines` - Magazine issues

### **New Tables (Image Management)**

#### **`image_categories`**
Defines types of images in the system.
```sql
CREATE TABLE image_categories (
  id INTEGER PRIMARY KEY,
  name TEXT UNIQUE,              -- 'staff', 'member_work', 'film_friday', 'decorative'
  description TEXT,
  created_at DATETIME
)
```

**Example categories:**
- `staff` - Photos of staff members
- `member_work` - Photos taken by club members
- `film_friday` - Film Friday submissions
- `decorative` - Banners, backgrounds, promotional images

#### **`image_assets`**
Central repository for all images with full metadata.
```sql
CREATE TABLE image_assets (
  id INTEGER PRIMARY KEY,
  filename TEXT UNIQUE,          -- Original filename
  storage_path TEXT,             -- Path to image (/images/photo.jpg or S3 URL)
  category_id INTEGER,           -- Foreign key to image_categories
  uploader_name TEXT,            -- Who uploaded it
  image_title TEXT,              -- Display title
  image_description TEXT,        -- Description
  is_featured BOOLEAN,           -- Featured on homepage?
  created_at DATETIME,
  updated_at DATETIME,
  FOREIGN KEY (category_id) REFERENCES image_categories(id)
)
```

#### **`film_friday_submissions`**
Tracks Film Friday submissions and scheduling.
```sql
CREATE TABLE film_friday_submissions (
  id INTEGER PRIMARY KEY,
  image_asset_id INTEGER UNIQUE, -- References image_assets
  photographer_name TEXT,        -- Photographer's name
  submission_notes TEXT,         -- Optional notes
  featured_week TEXT,            -- Which week (e.g., '2024-05-03')
  status TEXT,                   -- 'pending', 'approved', 'featured', 'rejected'
  submitted_at DATETIME,
  featured_at DATETIME,
  FOREIGN KEY (image_asset_id) REFERENCES image_assets(id)
)
```

---

##  API Endpoints

### **Image Categories**
```javascript
// Get all categories
GET /api/image-categories

// Get specific category
GET /api/image-categories/:id

// Create new category (admin)
POST /api/image-categories
Body: { name: "staff", description: "Staff photos" }
```

### **Image Assets**
```javascript
// Get all images (optionally filtered by category)
GET /api/image-assets
GET /api/image-assets?category_id=1

// Get specific image
GET /api/image-assets/:id

// Upload new image
POST /api/image-assets
Body: {
  filename: "photo.jpg",
  storage_path: "/images/photo.jpg",
  category_id: 1,
  uploader_name: "Marketing Team",
  image_title: "Team Photo",
  image_description: "Full team at the retreat"
}

// Delete image
DELETE /api/image-assets/:id

// Update featured status
PATCH /api/image-assets/:id/featured
Body: { is_featured: true }
```

### **Film Friday**
```javascript
// Get all submissions (optionally filtered by status)
GET /api/film-friday
GET /api/film-friday?status=featured

// Get featured images for a specific week
GET /api/film-friday/featured?week=2024-05-03

// Submit new Film Friday entry
POST /api/film-friday
Body: {
  image_asset_id: 5,
  photographer_name: "Sarah Chen",
  submission_notes: "Shot on Portra 400"
}

// Update submission status
PATCH /api/film-friday/:id
Body: { status: "featured", featured_week: "2024-05-10" }
```

---

### **Setup Film Friday**

```javascript
// Example: Create Film Friday category (one-time)
await createImageCategory('film_friday', 'Weekly featured photography');

// Example: User submits for Film Friday
await createFilmFridaySubmission(
  imageAssetId: 42,
  photographer_name: "Alex Rivera",
  submission_notes: "Portra 400 shot at Pike Place Market"
);

// Example: Admin features submission for next week
await updateFilmFridaySubmissionStatus(
  submissionId: 10,
  status: 'featured',
  featured_week: '2024-05-10'
);

// Example: Display featured image on Film Friday page
const featured = await getFeaturedFilmFridayByWeek('2024-05-10');
// Returns: [{ id, filename, photographer_name, storage_path, ... }]
```

---

## Maintenance Tasks

### **Regular Backups**
```bash
# Backup database weekly
cp api/database.sqlite api/backups/database-2024-04-28.sqlite

# OR use automated backup service (future)
```

### **Delete Unused Images**
```bash
# Remove image from database (don't delete file yet)
DELETE FROM image_assets WHERE id = 123;

# After confirming it's gone, delete physical file
rm public/images/old-photo.jpg
```
---
