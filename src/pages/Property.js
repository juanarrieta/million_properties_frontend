import React, { useState, useEffect } from 'react';
import { getProperties } from '../services/ServiceProperty';
import Loader from '../components/Loader';
import Grids from '../components/Grids';
import './Property.css';

function Property() {
  const [loading, setLoading] = useState(false);
  const [properties, setProperties] = useState([]);
  const [options, setOptions] = useState({
    name: '',
    address: '',
    minPrice: '',
    maxPrice: ''
  });

  const datas = async () => {
    setLoading(true);
    const data = await getProperties(options);
    setProperties(data);
    setLoading(false);
  };

  useEffect(() => {
    datas();
  }, []);

  const changes = (e) => {
    setOptions({ ...options, [e.target.name]: e.target.value });
  };

  const search = () => {
    datas();
  };

  return (
    <div className="container mt-4 background">
      <h2 className="property-header">Propiedades Disponibles</h2>

      <div className="filter-card">
        <div className="filter-grid">
          <input name="name" placeholder="Nombre" onChange={changes} />
          <input name="address" placeholder="Dirección" onChange={changes} />
          <input name="minPrice" placeholder="Precio mínimo" onChange={changes} />
          <input name="maxPrice" placeholder="Precio máximo" onChange={changes} />
          <button onClick={search} className="btn btn-primary filter-button">Buscar</button>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <Grids properties={properties} />
      )}
    </div>
  );  
}

export default Property;