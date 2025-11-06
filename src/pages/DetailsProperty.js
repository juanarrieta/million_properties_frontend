import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import './DetailsProperty.css';
import { useNavigate } from 'react-router-dom';

function DetailsProperty() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(process.env.REACT_APP_API_URL+`?name=${id}`)
      .then(res => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setProperty(res.data[0]); 
        }
      });     
  }, [id]);

  if (!property) return <p>Cargando Datos...</p>;

  return (
    <div className="details-wrapper">
      <div className="details-card">
        <h2 className="details-title">Detalle de la propiedad</h2>
        <div className="details-info">
          <p><strong>Nombre:</strong> {property?.name}</p>
          <p><strong>Dirección:</strong> {property?.address}</p>
          <p><strong>Precio:</strong> ${property?.price?.toLocaleString()}</p>
          <p><strong>Año:</strong> {property?.year}</p>
          <p><strong>Código interno:</strong> {property?.codeInternal}</p>          
        </div>
        <hr></hr>
        <div className="text-center">
          <button className="btn btn-primary" onClick={() => navigate(-1)}>Volver</button>
        </div>
      </div>      
    </div>
  );
}

export default DetailsProperty;