import React from 'react';
import CardProperty from './CardProperty';
import './Grids.css';

function Grids({ properties }) {
  return (
    <div className="row">
      {properties.map((prop) => (
        <div key={prop.id} className="col-sm-12 col-md-6 col-lg-4 mb-4">
          <CardProperty property={prop} />
        </div>
      ))}
    </div>
  );
}

export default Grids;