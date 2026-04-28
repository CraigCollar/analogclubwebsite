// API Service - All endpoints for the backend
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// ============ PHOTOGRAPHERS ============
export const getPhotographers = async () => {
  const response = await fetch(`${API_URL}/photographers`);
  if (!response.ok) throw new Error('Failed to fetch photographers');
  return response.json();
};

export const getPhotographer = async (id) => {
  const response = await fetch(`${API_URL}/photographers/${id}`);
  if (!response.ok) throw new Error('Failed to fetch photographer');
  return response.json();
};

export const addPhotographer = async (name) => {
  const response = await fetch(`${API_URL}/photographers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
  if (!response.ok) throw new Error('Failed to add photographer');
  return response.json();
};

// ============ GALLERIES ============
export const getGalleriesByPhotographer = async (photographerId) => {
  const response = await fetch(`${API_URL}/galleries/${photographerId}`);
  if (!response.ok) throw new Error('Failed to fetch galleries');
  return response.json();
};

export const getGallery = async (id) => {
  const response = await fetch(`${API_URL}/gallery/${id}`);
  if (!response.ok) throw new Error('Failed to fetch gallery');
  return response.json();
};

export const addGallery = async (photographerId, name) => {
  const response = await fetch(`${API_URL}/galleries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ photographer_id: photographerId, name }),
  });
  if (!response.ok) throw new Error('Failed to add gallery');
  return response.json();
};

// ============ PHOTOS ============
export const getPhotosByGallery = async (galleryId) => {
  const response = await fetch(`${API_URL}/photos/${galleryId}`);
  if (!response.ok) throw new Error('Failed to fetch photos');
  return response.json();
};

export const addPhoto = async (galleryId, photoUrl, photoName) => {
  const response = await fetch(`${API_URL}/photos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ gallery_id: galleryId, photo_url: photoUrl, photo_name: photoName }),
  });
  if (!response.ok) throw new Error('Failed to add photo');
  return response.json();
};

// ============ STAFF ============
export const getStaff = async () => {
  const response = await fetch(`${API_URL}/staff`);
  if (!response.ok) throw new Error('Failed to fetch staff');
  return response.json();
};

export const addStaffMember = async (name, role, photoUrl) => {
  const response = await fetch(`${API_URL}/staff`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, role, photo_url: photoUrl }),
  });
  if (!response.ok) throw new Error('Failed to add staff member');
  return response.json();
};

// ============ OPEN CALLS ============
export const getOpenCalls = async () => {
  const response = await fetch(`${API_URL}/opencalls`);
  if (!response.ok) throw new Error('Failed to fetch open calls');
  return response.json();
};

export const getOpenCall = async (id) => {
  const response = await fetch(`${API_URL}/opencalls/${id}`);
  if (!response.ok) throw new Error('Failed to fetch open call');
  return response.json();
};

export const addOpenCall = async (title, description, photoUrl, deadline) => {
  const response = await fetch(`${API_URL}/opencalls`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, description, photo_url: photoUrl, deadline }),
  });
  if (!response.ok) throw new Error('Failed to add open call');
  return response.json();
};

// ============ RESOURCES ============
export const getResources = async () => {
  const response = await fetch(`${API_URL}/resources`);
  if (!response.ok) throw new Error('Failed to fetch resources');
  return response.json();
};

export const getResource = async (id) => {
  const response = await fetch(`${API_URL}/resources/${id}`);
  if (!response.ok) throw new Error('Failed to fetch resource');
  return response.json();
};

export const addResource = async (title, description, photoUrl) => {
  const response = await fetch(`${API_URL}/resources`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, description, photo_url: photoUrl }),
  });
  if (!response.ok) throw new Error('Failed to add resource');
  return response.json();
};

// ============ MAGAZINES ============
export const getMagazines = async () => {
  const response = await fetch(`${API_URL}/magazines`);
  if (!response.ok) throw new Error('Failed to fetch magazines');
  return response.json();
};

export const getMagazine = async (id) => {
  const response = await fetch(`${API_URL}/magazines/${id}`);
  if (!response.ok) throw new Error('Failed to fetch magazine');
  return response.json();
};

export const addMagazine = async (title, description, photoUrl) => {
  const response = await fetch(`${API_URL}/magazines`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, description, photo_url: photoUrl }),
  });
  if (!response.ok) throw new Error('Failed to add magazine');
  return response.json();
};

// ============ IMAGE CATEGORIES ============
/**
 * Fetch all image categories
 */
export const getImageCategories = async () => {
  const response = await fetch(`${API_URL}/image-categories`);
  if (!response.ok) throw new Error('Failed to fetch image categories');
  return response.json();
};

/**
 * Fetch a single image category
 */
export const getImageCategory = async (id) => {
  const response = await fetch(`${API_URL}/image-categories/${id}`);
  if (!response.ok) throw new Error('Failed to fetch image category');
  return response.json();
};

/**
 * Create a new image category (admin only)
 */
export const createImageCategory = async (name, description) => {
  const response = await fetch(`${API_URL}/image-categories`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, description }),
  });
  if (!response.ok) throw new Error('Failed to create image category');
  return response.json();
};

// ============ IMAGE ASSETS ============
/**
 * Fetch all image assets, optionally filtered by category
 */
export const getImageAssets = async (categoryId = null) => {
  const url = categoryId
    ? `${API_URL}/image-assets?category_id=${categoryId}`
    : `${API_URL}/image-assets`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch image assets');
  return response.json();
};

/**
 * Fetch a single image asset
 */
export const getImageAsset = async (id) => {
  const response = await fetch(`${API_URL}/image-assets/${id}`);
  if (!response.ok) throw new Error('Failed to fetch image asset');
  return response.json();
};

/**
 * Create a new image asset
 */
export const createImageAsset = async (filename, storagePath, categoryId, uploaderName, imageTitle, imageDescription) => {
  const response = await fetch(`${API_URL}/image-assets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      filename,
      storage_path: storagePath,
      category_id: categoryId,
      uploader_name: uploaderName,
      image_title: imageTitle,
      image_description: imageDescription,
    }),
  });
  if (!response.ok) throw new Error('Failed to create image asset');
  return response.json();
};

/**
 * Delete an image asset
 */
export const deleteImageAsset = async (id) => {
  const response = await fetch(`${API_URL}/image-assets/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete image asset');
  return response.json();
};

/**
 * Update image asset featured status
 */
export const updateImageAssetFeatured = async (id, isFeatured) => {
  const response = await fetch(`${API_URL}/image-assets/${id}/featured`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ is_featured: isFeatured }),
  });
  if (!response.ok) throw new Error('Failed to update image asset');
  return response.json();
};

// ============ FILM FRIDAY SUBMISSIONS ============
/**
 * Fetch all Film Friday submissions, optionally filtered by status
 */
export const getFilmFridaySubmissions = async (status = null) => {
  const url = status
    ? `${API_URL}/film-friday?status=${status}`
    : `${API_URL}/film-friday`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch Film Friday submissions');
  return response.json();
};

/**
 * Fetch featured Film Friday images for a specific week
 */
export const getFeaturedFilmFridayByWeek = async (weekIdentifier) => {
  const response = await fetch(`${API_URL}/film-friday/featured?week=${weekIdentifier}`);
  if (!response.ok) throw new Error('Failed to fetch featured Film Friday images');
  return response.json();
};

/**
 * Create a new Film Friday submission
 */
export const createFilmFridaySubmission = async (imageAssetId, photographerName, submissionNotes = null) => {
  const response = await fetch(`${API_URL}/film-friday`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      image_asset_id: imageAssetId,
      photographer_name: photographerName,
      submission_notes: submissionNotes,
    }),
  });
  if (!response.ok) throw new Error('Failed to create Film Friday submission');
  return response.json();
};

/**
 * Update Film Friday submission status
 */
export const updateFilmFridaySubmissionStatus = async (submissionId, status, featuredWeek = null) => {
  const response = await fetch(`${API_URL}/film-friday/${submissionId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status, featured_week: featuredWeek }),
  });
  if (!response.ok) throw new Error('Failed to update Film Friday submission');
  return response.json();
};

// ============ HEALTH CHECK ============
export const healthCheck = async () => {
  const response = await fetch(`${API_URL}/health`);
  if (!response.ok) throw new Error('API is not available');
  return response.json();
};
