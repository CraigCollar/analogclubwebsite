// db.js - Database helper functions for Analog Club API

const sqlite3 = require('sqlite3').verbose();
const { dbPath } = require('./init-db');

let db = null;

const getDatabase = () => {
  return new Promise((resolve, reject) => {
    if (db) {
      resolve(db);
      return;
    }

    db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        reject(err);
      } else {
        resolve(db);
      }
    });
  });
};

// Generic query helper
const runQuery = (query, params = []) => {
  return new Promise(async (resolve, reject) => {
    try {
      const database = await getDatabase();
      database.all(query, params, (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    } catch (error) {
      reject(error);
    }
  });
};

// Generic insert/update/delete helper
const runModify = (query, params = []) => {
  return new Promise(async (resolve, reject) => {
    try {
      const database = await getDatabase();
      database.run(query, params, function (err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID, changes: this.changes });
        }
      });
    } catch (error) {
      reject(error);
    }
  });
};

// Photographers
const getAllPhotographers = () => {
  return runQuery('SELECT * FROM photographers ORDER BY name');
};

const getPhotographerById = (id) => {
  return runQuery('SELECT * FROM photographers WHERE id = ?', [id]);
};

const addPhotographer = (name) => {
  return runModify('INSERT INTO photographers (name) VALUES (?)', [name]);
};

// Galleries
const getGalleriesByPhotographer = (photographerId) => {
  return runQuery('SELECT * FROM galleries WHERE photographer_id = ? ORDER BY name', [photographerId]);
};

const getGalleryById = (id) => {
  return runQuery('SELECT * FROM galleries WHERE id = ?', [id]);
};

const addGallery = (photographerId, name) => {
  return runModify('INSERT INTO galleries (photographer_id, name) VALUES (?, ?)', [photographerId, name]);
};

// Photos
const getPhotosByGallery = (galleryId) => {
  return runQuery('SELECT * FROM photos WHERE gallery_id = ? ORDER BY id', [galleryId]);
};

const getPhotoById = (id) => {
  return runQuery('SELECT * FROM photos WHERE id = ?', [id]);
};

const addPhoto = (galleryId, photoUrl, photoName) => {
  return runModify(
    'INSERT INTO photos (gallery_id, photo_url, photo_name) VALUES (?, ?, ?)',
    [galleryId, photoUrl, photoName]
  );
};

// Staff
const getAllStaff = () => {
  return runQuery('SELECT * FROM staff ORDER BY id');
};

const addStaffMember = (name, role, photoUrl) => {
  return runModify(
    'INSERT INTO staff (name, role, photo_url) VALUES (?, ?, ?)',
    [name, role, photoUrl]
  );
};

// Open Calls
const getAllOpenCalls = () => {
  return runQuery('SELECT * FROM opencalls ORDER BY id DESC');
};

const getOpenCallById = (id) => {
  return runQuery('SELECT * FROM opencalls WHERE id = ?', [id]);
};

const addOpenCall = (title, description, photoUrl, deadline) => {
  return runModify(
    'INSERT INTO opencalls (title, description, photo_url, deadline) VALUES (?, ?, ?, ?)',
    [title, description, photoUrl, deadline]
  );
};

// Resources
const getAllResources = () => {
  return runQuery('SELECT * FROM resources ORDER BY id');
};

const getResourceById = (id) => {
  return runQuery('SELECT * FROM resources WHERE id = ?', [id]);
};

const addResource = (title, description, photoUrl) => {
  return runModify(
    'INSERT INTO resources (title, description, photo_url) VALUES (?, ?, ?)',
    [title, description, photoUrl]
  );
};

// Magazines
const getAllMagazines = () => {
  return runQuery('SELECT * FROM magazines ORDER BY id DESC');
};

const getMagazineById = (id) => {
  return runQuery('SELECT * FROM magazines WHERE id = ?', [id]);
};

const addMagazine = (title, description, photoUrl) => {
  return runModify(
    'INSERT INTO magazines (title, description, photo_url) VALUES (?, ?, ?)',
    [title, description, photoUrl]
  );
};

// ============ IMAGE CATEGORIES ============
/**
 * Retrieves all available image categories
 * @returns {Promise<Array>} Array of category objects
 */
const getAllImageCategories = () => {
  return runQuery('SELECT * FROM image_categories ORDER BY name');
};

/**
 * Retrieves a single category by ID
 * @param {number} id - Category ID
 * @returns {Promise<Array>} Category object wrapped in array
 */
const getImageCategoryById = (id) => {
  return runQuery('SELECT * FROM image_categories WHERE id = ?', [id]);
};

/**
 * Adds a new image category
 * @param {string} name - Category name (e.g., 'film_friday', 'staff', 'member_work')
 * @param {string} description - Category description
 * @returns {Promise<Object>} Object with id and changes
 */
const addImageCategory = (name, description) => {
  return runModify(
    'INSERT INTO image_categories (name, description) VALUES (?, ?)',
    [name, description]
  );
};

// ============ IMAGE ASSETS ============
/**
 * Retrieves all image assets, optionally filtered by category
 * @param {number} categoryId - Optional category ID to filter by
 * @returns {Promise<Array>} Array of image asset objects
 */
const getAllImageAssets = (categoryId = null) => {
  const query = categoryId
    ? 'SELECT * FROM image_assets WHERE category_id = ? ORDER BY created_at DESC'
    : 'SELECT * FROM image_assets ORDER BY created_at DESC';
  const params = categoryId ? [categoryId] : [];
  return runQuery(query, params);
};

/**
 * Retrieves a single image asset by ID
 * @param {number} id - Image asset ID
 * @returns {Promise<Array>} Image asset object wrapped in array
 */
const getImageAssetById = (id) => {
  return runQuery('SELECT * FROM image_assets WHERE id = ?', [id]);
};

/**
 * Adds a new image asset to the database
 * @param {string} filename - Original filename
 * @param {string} storagePath - Path where image is stored
 * @param {number} categoryId - Image category ID
 * @param {string} uploaderName - Name of person who uploaded
 * @param {string} imageTitle - Title/name of the image
 * @param {string} imageDescription - Description of the image
 * @returns {Promise<Object>} Object with id and changes
 */
const addImageAsset = (filename, storagePath, categoryId, uploaderName, imageTitle, imageDescription) => {
  return runModify(
    `INSERT INTO image_assets (filename, storage_path, category_id, uploader_name, image_title, image_description)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [filename, storagePath, categoryId, uploaderName, imageTitle, imageDescription]
  );
};

/**
 * Deletes an image asset by ID
 * @param {number} id - Image asset ID to delete
 * @returns {Promise<Object>} Object with changes count
 */
const deleteImageAsset = (id) => {
  return runModify('DELETE FROM image_assets WHERE id = ?', [id]);
};

/**
 * Updates an image asset's featured status
 * @param {number} id - Image asset ID
 * @param {boolean} isFeatured - Whether image should be featured
 * @returns {Promise<Object>} Object with changes count
 */
const updateImageAssetFeatured = (id, isFeatured) => {
  return runModify(
    'UPDATE image_assets SET is_featured = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
    [isFeatured ? 1 : 0, id]
  );
};

// ============ FILM FRIDAY SUBMISSIONS ============
/**
 * Retrieves all Film Friday submissions
 * @param {string} status - Optional status filter ('pending', 'approved', 'featured')
 * @returns {Promise<Array>} Array of submission objects
 */
const getFilmFridaySubmissions = (status = null) => {
  const query = status
    ? `SELECT fs.*, ia.filename, ia.storage_path, ia.image_title, ia.image_description
       FROM film_friday_submissions fs
       JOIN image_assets ia ON fs.image_asset_id = ia.id
       WHERE fs.status = ? ORDER BY fs.submitted_at DESC`
    : `SELECT fs.*, ia.filename, ia.storage_path, ia.image_title, ia.image_description
       FROM film_friday_submissions fs
       JOIN image_assets ia ON fs.image_asset_id = ia.id
       ORDER BY fs.submitted_at DESC`;
  const params = status ? [status] : [];
  return runQuery(query, params);
};

/**
 * Retrieves featured Film Friday images for a specific week
 * @param {string} weekIdentifier - Week identifier (e.g., '2024-04-28')
 * @returns {Promise<Array>} Array of featured images for that week
 */
const getFeaturedFilmFridayByWeek = (weekIdentifier) => {
  return runQuery(
    `SELECT fs.*, ia.* FROM film_friday_submissions fs
     JOIN image_assets ia ON fs.image_asset_id = ia.id
     WHERE fs.featured_week = ? AND fs.status = 'featured'
     ORDER BY fs.featured_at DESC`,
    [weekIdentifier]
  );
};

/**
 * Adds a new Film Friday submission
 * @param {number} imageAssetId - Reference to image_assets table
 * @param {string} photographerName - Photographer's name
 * @param {string} submissionNotes - Optional notes from photographer
 * @returns {Promise<Object>} Object with id and changes
 */
const addFilmFridaySubmission = (imageAssetId, photographerName, submissionNotes = null) => {
  return runModify(
    `INSERT INTO film_friday_submissions (image_asset_id, photographer_name, submission_notes)
     VALUES (?, ?, ?)`,
    [imageAssetId, photographerName, submissionNotes]
  );
};

/**
 * Updates a Film Friday submission's status and featured week
 * @param {number} submissionId - Film Friday submission ID
 * @param {string} status - New status ('pending', 'approved', 'featured', 'rejected')
 * @param {string} featuredWeek - Week to feature on (e.g., '2024-05-03')
 * @returns {Promise<Object>} Object with changes count
 */
const updateFilmFridaySubmissionStatus = (submissionId, status, featuredWeek = null) => {
  return runModify(
    `UPDATE film_friday_submissions
     SET status = ?, featured_week = ?, featured_at = CASE WHEN ? THEN CURRENT_TIMESTAMP ELSE featured_at END
     WHERE id = ?`,
    [status, featuredWeek, status === 'featured' ? 1 : 0, submissionId]
  );
};

module.exports = {
  getDatabase,
  // Photographers
  getAllPhotographers,
  getPhotographerById,
  addPhotographer,
  // Galleries
  getGalleriesByPhotographer,
  getGalleryById,
  addGallery,
  // Photos
  getPhotosByGallery,
  getPhotoById,
  addPhoto,
  // Staff
  getAllStaff,
  addStaffMember,
  // Open Calls
  getAllOpenCalls,
  getOpenCallById,
  addOpenCall,
  // Resources
  getAllResources,
  getResourceById,
  addResource,
  // Magazines
  getAllMagazines,
  getMagazineById,
  addMagazine,
  // Image Categories
  getAllImageCategories,
  getImageCategoryById,
  addImageCategory,
  // Image Assets
  getAllImageAssets,
  getImageAssetById,
  addImageAsset,
  deleteImageAsset,
  updateImageAssetFeatured,
  // Film Friday Submissions
  getFilmFridaySubmissions,
  getFeaturedFilmFridayByWeek,
  addFilmFridaySubmission,
  updateFilmFridaySubmissionStatus,
};
