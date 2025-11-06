import React from 'react';

function CardProperty({ property }) {
  return (
    <div className="container mt-4">
      <div className="property-grid">
        <div className="property-card">
          <h3 className="property-title">{property.name}</h3>
          <img
            src={`/images/${property.file}`}
            alt={`Imagen de ${property.name}`}
            className="property-image"
            style={{ width: '300px', height: '200px', objectFit: 'cover', marginBottom: '10px' }}
          />
          <p className="property-price">${property.price.toLocaleString()}</p>
          <p className="property-address">{property.address}</p>
          <button className="btn btn-outline-primary mt-2" onClick={() => window.location.href = `/DetailsProperty/${property.name}`}>
            Ver detalles
          </button>
        </div>
      </div>
    </div>
  );
}

export default CardProperty;