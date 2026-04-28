// import {PageDivider} from '../components/PageDivider'
import React, { useState, useEffect } from 'react';
import * as api from '../services/api';

export function Gallery() {
  const [galleries, setGalleries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  
  useEffect(() => {
    const fetchGalleries = async () => {
      try {
        setLoading(true);
        // Fetch all photographers first
        const photographers = await api.getPhotographers();
        
        // Fetch galleries for each photographer
        const allGalleries = [];
        for (const photographer of photographers) {
          const galleriesData = await api.getGalleriesByPhotographer(photographer.id);
          // Fetch photos for each gallery
          const galleriesWithPhotos = await Promise.all(
            galleriesData.map(async (gallery) => {
              const photos = await api.getPhotosByGallery(gallery.id);
              return { ...gallery, folderContent: photos, photographerName: photographer.name, photographerId: photographer.id };
            })
          );
          allGalleries.push(...galleriesWithPhotos);
        }
        setGalleries(allGalleries);
      } catch (err) {
        setError(err.message);
        console.error('Failed to fetch gallery data:', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchGalleries();
  }, []);
  
  const openModal = (imageUrl, alt, photographerName) => {
    setSelectedImage({ url: imageUrl, alt, photographerName });
    setModalOpen(true);
  };
  
  const closeModal = () => {
    setModalOpen(false);
  };

  if (loading) return <div className="section page"><p>Loading galleries...</p></div>;
  if (error) return <div className="section page"><p>Error: {error}</p></div>;

  /* isn't currently being used */
  const galleryCardSections = galleries.map((gallery) => {
    return (
      <div key={gallery.id}>
        <div className="gallery-card-wrapper">
          <GalleryCardHeader gallery={gallery}></GalleryCardHeader>
          <GalleryCard 
            photos={gallery.folderContent}
            onImageClick={openModal}
            photographerName={gallery.photographerName}
          ></GalleryCard>
        </div>
      </div>
    )
  });

  return (
    <div className="section page">
      <div className="gallery-section">
        {galleryCardSections}
      </div>
      
      <ImageModal 
        isOpen={modalOpen}
        imageUrl={selectedImage?.url}
        alt={selectedImage?.alt}
        photographerName={selectedImage?.photographerName}
        onClose={closeModal}
      />
    </div>
  );
}

export function GalleryCard(props) {
  const { photos = [], onImageClick, photographerName } = props;
  
  // Map photos to gallery card elements
  const galleryCardPhotos = photos.map((photo) => {
    const photoName = (photo.photo_name && photo.photo_name.length > 0) 
      ? `"${photo.photo_name}"`.toUpperCase() 
      : '';
    const photoUrl = photo.photo_url;
    return (
      <div className="gallery-card" key={photo.id}>
        <img 
          src={photoUrl} 
          alt={photoName} 
          className="gallery-img"
          onClick={() => onImageClick(photoUrl, photoName, photographerName)}
          style={{ cursor: 'pointer' }}
        />
        <div className="gallery-label">
          <div>{photoName}</div>
        </div>
      </div>
    )
  })
  // Wrap array of elements in fragment to ensure proper React reconciliation
  return <>{galleryCardPhotos}</>
}

export function GalleryCardHeader(props) {
  const { gallery } = props;
  const photographer = gallery.photographerName || '';
  const folderName = gallery.name || '';

  return (
      <div className="gallery-card">
          <div className="gallery-label">
            <div>{folderName.toUpperCase()}</div>
            <div>{photographer.toUpperCase()}</div>
          </div>
      </div>
  )
}

function ImageModal({ isOpen, imageUrl, alt, photographerName, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  
  return (
    <div className="image-modal-overlay" onClick={onClose}>
      <div className="image-modal-content">
        <div className="image-modal-main">
          <img src={imageUrl} alt={alt} className="image-modal-img" />
          <button className="image-modal-close" onClick={onClose}>×</button>
        </div>
        <div className="image-modal-sidebar">
          <p>{photographerName.toUpperCase()}</p>
        </div>
      </div>
    </div>
  );
}

export default Gallery;
