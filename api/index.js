// index.js - Main Express server for Analog Club API

const express = require('express');
const cors = require('cors');
const { initializeDatabase } = require('./init-db');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database on startup
initializeDatabase()
  .then(() => {
    console.log('Database initialized successfully');
  })
  .catch((err) => {
    console.error('Failed to initialize database:', err);
  });

// ============ PHOTOGRAPHERS ============
app.get('/api/photographers', async (req, res) => {
  try {
    const photographers = await db.getAllPhotographers();
    res.json(photographers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/photographers/:id', async (req, res) => {
  try {
    const photographer = await db.getPhotographerById(req.params.id);
    res.json(photographer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/photographers', async (req, res) => {
  try {
    const { name } = req.body;
    const result = await db.addPhotographer(name);
    res.status(201).json({ id: result.id, name });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ GALLERIES ============
app.get('/api/galleries/:photographerId', async (req, res) => {
  try {
    const galleries = await db.getGalleriesByPhotographer(req.params.photographerId);
    res.json(galleries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/gallery/:id', async (req, res) => {
  try {
    const gallery = await db.getGalleryById(req.params.id);
    const photos = await db.getPhotosByGallery(req.params.id);
    res.json({ ...gallery[0], photos });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/galleries', async (req, res) => {
  try {
    const { photographer_id, name } = req.body;
    const result = await db.addGallery(photographer_id, name);
    res.status(201).json({ id: result.id, photographer_id, name });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ PHOTOS ============
app.get('/api/photos/:galleryId', async (req, res) => {
  try {
    const photos = await db.getPhotosByGallery(req.params.galleryId);
    res.json(photos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/photos', async (req, res) => {
  try {
    const { gallery_id, photo_url, photo_name } = req.body;
    const result = await db.addPhoto(gallery_id, photo_url, photo_name);
    res.status(201).json({ id: result.id, gallery_id, photo_url, photo_name });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ STAFF ============
app.get('/api/staff', async (req, res) => {
  try {
    const staff = await db.getAllStaff();
    res.json(staff);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/staff', async (req, res) => {
  try {
    const { name, role, photo_url } = req.body;
    const result = await db.addStaffMember(name, role, photo_url);
    res.status(201).json({ id: result.id, name, role, photo_url });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ OPEN CALLS ============
app.get('/api/opencalls', async (req, res) => {
  try {
    const opencalls = await db.getAllOpenCalls();
    res.json(opencalls);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/opencalls/:id', async (req, res) => {
  try {
    const opencall = await db.getOpenCallById(req.params.id);
    res.json(opencall);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/opencalls', async (req, res) => {
  try {
    const { title, description, photo_url, deadline } = req.body;
    const result = await db.addOpenCall(title, description, photo_url, deadline);
    res.status(201).json({ id: result.id, title, description, photo_url, deadline });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ RESOURCES ============
app.get('/api/resources', async (req, res) => {
  try {
    const resources = await db.getAllResources();
    res.json(resources);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/resources/:id', async (req, res) => {
  try {
    const resource = await db.getResourceById(req.params.id);
    res.json(resource);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/resources', async (req, res) => {
  try {
    const { title, description, photo_url } = req.body;
    const result = await db.addResource(title, description, photo_url);
    res.status(201).json({ id: result.id, title, description, photo_url });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ MAGAZINES ============
app.get('/api/magazines', async (req, res) => {
  try {
    const magazines = await db.getAllMagazines();
    res.json(magazines);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/magazines/:id', async (req, res) => {
  try {
    const magazine = await db.getMagazineById(req.params.id);
    res.json(magazine);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/magazines', async (req, res) => {
  try {
    const { title, description, photo_url } = req.body;
    const result = await db.addMagazine(title, description, photo_url);
    res.status(201).json({ id: result.id, title, description, photo_url });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ IMAGE CATEGORIES ============
/**
 * GET all image categories
 * Used for: populating category dropdowns in upload forms
 */
app.get('/api/image-categories', async (req, res) => {
  try {
    const categories = await db.getAllImageCategories();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET a single image category by ID
 */
app.get('/api/image-categories/:id', async (req, res) => {
  try {
    const category = await db.getImageCategoryById(req.params.id);
    res.json(category);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST create a new image category
 * Body: { name: string, description: string }
 */
app.post('/api/image-categories', async (req, res) => {
  try {
    const { name, description } = req.body;
    const result = await db.addImageCategory(name, description);
    res.status(201).json({ id: result.id, name, description });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ IMAGE ASSETS ============
/**
 * GET all image assets, optionally filtered by category
 * Query param: category_id (optional)
 */
app.get('/api/image-assets', async (req, res) => {
  try {
    const { category_id } = req.query;
    const assets = await db.getAllImageAssets(category_id || null);
    res.json(assets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET a single image asset by ID
 */
app.get('/api/image-assets/:id', async (req, res) => {
  try {
    const asset = await db.getImageAssetById(req.params.id);
    res.json(asset);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST create a new image asset
 * Body: { filename, storage_path, category_id, uploader_name, image_title, image_description }
 * Note: In production, use multer or similar for file uploads
 */
app.post('/api/image-assets', async (req, res) => {
  try {
    const { filename, storage_path, category_id, uploader_name, image_title, image_description } = req.body;
    const result = await db.addImageAsset(filename, storage_path, category_id, uploader_name, image_title, image_description);
    res.status(201).json({
      id: result.id,
      filename,
      storage_path,
      category_id,
      uploader_name,
      image_title,
      image_description,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * DELETE an image asset by ID
 */
app.delete('/api/image-assets/:id', async (req, res) => {
  try {
    const result = await db.deleteImageAsset(req.params.id);
    res.json({ success: true, changes: result.changes });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * PATCH update image asset featured status
 */
app.patch('/api/image-assets/:id/featured', async (req, res) => {
  try {
    const { is_featured } = req.body;
    const result = await db.updateImageAssetFeatured(req.params.id, is_featured);
    res.json({ success: true, changes: result.changes });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ FILM FRIDAY SUBMISSIONS ============
/**
 * GET all Film Friday submissions, optionally filtered by status
 * Query param: status (optional) - 'pending', 'approved', 'featured', 'rejected'
 */
app.get('/api/film-friday', async (req, res) => {
  try {
    const { status } = req.query;
    const submissions = await db.getFilmFridaySubmissions(status || null);
    res.json(submissions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET featured Film Friday images for a specific week
 * Query param: week (required) - week identifier like '2024-04-28'
 */
app.get('/api/film-friday/featured', async (req, res) => {
  try {
    const { week } = req.query;
    if (!week) {
      return res.status(400).json({ error: 'Week parameter is required' });
    }
    const images = await db.getFeaturedFilmFridayByWeek(week);
    res.json(images);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST create a new Film Friday submission
 * Body: { image_asset_id, photographer_name, submission_notes }
 */
app.post('/api/film-friday', async (req, res) => {
  try {
    const { image_asset_id, photographer_name, submission_notes } = req.body;
    const result = await db.addFilmFridaySubmission(image_asset_id, photographer_name, submission_notes || null);
    res.status(201).json({
      id: result.id,
      image_asset_id,
      photographer_name,
      submission_notes,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * PATCH update Film Friday submission status
 * Body: { status: string, featured_week: string (optional) }
 */
app.patch('/api/film-friday/:id', async (req, res) => {
  try {
    const { status, featured_week } = req.body;
    const result = await db.updateFilmFridaySubmissionStatus(req.params.id, status, featured_week || null);
    res.json({ success: true, changes: result.changes });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ HEALTH CHECK ============
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.listen(PORT, () => {
  console.log(`Analog Club API server running on port ${PORT}`);
});
