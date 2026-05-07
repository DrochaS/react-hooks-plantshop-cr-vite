import React, { useState } from "react";

/**
 * PlantCard Component
 * Displays individual plant details.
 * Tracks and toggles the "in stock" status of the plant.
 */
function PlantCard({ plant }) {
  const { name, image, price } = plant;
  const [isInStock, setIsInStock] = useState(true);

  /**
   * Toggles the local state for stock status.
   */
  function handleToggleStock() {
    setIsInStock((isInStock) => !isInStock);
  }

  return (
    <li className="card" data-testid="plant-item">
      <img src={image} alt={name} />
      <h4>{name}</h4>
      <p>Price: {price}</p>
      {isInStock ? (
        <button className="primary" onClick={handleToggleStock}>
          In Stock
        </button>
      ) : (
        <button onClick={handleToggleStock}>Out of Stock</button>
      )}
    </li>
  );
}

export default PlantCard;
