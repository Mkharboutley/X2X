import React, { useState } from 'react';
import { Heart } from 'lucide-react';

const PropertyCard = ({ 
  id,
  images = [],
  title,
  location,
  price,
  rating,
  dates,
  isFavorite = false,
  onFavoriteToggle,
  onClick 
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isImageLoading, setIsImageLoading] = useState(true);

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onFavoriteToggle?.(id);
  };

  const handleCardClick = () => {
    onClick?.(id);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  return (
    <div 
      className="property-card group cursor-pointer"
      onClick={handleCardClick}
    >
      {/* Image Container */}
      <div className="property-card__image-container">
        <div className="property-card__image-wrapper">
          {images.length > 0 && (
            <img
              src={images[currentImageIndex]}
              alt={title}
              className={`property-card__image ${isImageLoading ? 'loading' : ''}`}
              onLoad={() => setIsImageLoading(false)}
              onError={() => setIsImageLoading(false)}
            />
          )}
          
          {/* Loading placeholder */}
          {isImageLoading && (
            <div className="property-card__image-placeholder">
              <div className="animate-pulse bg-gray-200 w-full h-full rounded-xl"></div>
            </div>
          )}
        </div>

        {/* Favorite Button */}
        <button
          className={`property-card__favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={handleFavoriteClick}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart 
            className={`w-6 h-6 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-white'}`}
          />
        </button>

        {/* Guest Favorite Badge */}
        <div className="property-card__badge">
          Guest favorite
        </div>

        {/* Image Navigation */}
        {images.length > 1 && (
          <>
            <button
              className="property-card__nav-btn property-card__nav-btn--prev"
              onClick={prevImage}
              aria-label="Previous image"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M7.5 9L4.5 6L7.5 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              className="property-card__nav-btn property-card__nav-btn--next"
              onClick={nextImage}
              aria-label="Next image"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M4.5 3L7.5 6L4.5 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </>
        )}

        {/* Image Dots Indicator */}
        {images.length > 1 && (
          <div className="property-card__dots">
            {images.map((_, index) => (
              <button
                key={index}
                className={`property-card__dot ${index === currentImageIndex ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentImageIndex(index);
                }}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="property-card__content">
        {/* Title and Rating */}
        <div className="property-card__header">
          <h3 className="property-card__title">{title}</h3>
          {rating && (
            <div className="property-card__rating">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 1L7.545 4.13L11 4.635L8.5 7.07L9.09 10.5L6 8.885L2.91 10.5L3.5 7.07L1 4.635L4.455 4.13L6 1Z" fill="currentColor"/>
              </svg>
              <span>{rating}</span>
            </div>
          )}
        </div>

        {/* Location */}
        <p className="property-card__location">{location}</p>

        {/* Dates */}
        <p className="property-card__dates">{dates}</p>

        {/* Price */}
        <div className="property-card__price">
          <span className="property-card__price-amount">${price}</span>
          <span className="property-card__price-period"> night</span>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
