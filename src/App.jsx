import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [plants, setPlants] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetch('http://localhost:6001/plants')
      .then(res => res.json())
      .then(data => setPlants(data));
  }, []);

  const handleAddPlant = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newPlant = {
      name: formData.get('name'),
      image: formData.get('image'),
      price: parseFloat(formData.get('price'))
    };

    fetch('http://localhost:6001/plants', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newPlant)
    })
      .then(res => res.json())
      .then(savedPlant => {
        setPlants([...plants, savedPlant]);
        e.target.reset();
      });
  };

  const handleSoldOut = (id) => {
    fetch(`http://localhost:6001/plants/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ soldOut: true })
    })
      .then(res => res.json())
      .then(updatedPlant => {
        setPlants(plants.map(plant => 
          plant.id === id ? updatedPlant : plant
        ));
      });
  };

  const filteredPlants = plants.filter(plant =>
    plant.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <header>
        <h1>
          Plantsy
          <span className="logo" role="img">🌱</span>
        </h1>
      </header>
      <main>
        <div className="new-plant-form">
          <h2>New Plant</h2>
          <form onSubmit={handleAddPlant}>
            <input name="name" placeholder="Plant name" type="text" required />
            <input name="image" placeholder="Image URL" type="text" required />
            <input name="price" placeholder="Price" step="0.01" type="number" required />
            <button type="submit">Add Plant</button>
          </form>
        </div>
        <div className="searchbar">
          <label htmlFor="search">Search Plants:</label>
          <input
            id="search"
            placeholder="Type a name to search..."
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <ul className="cards">
          {filteredPlants.map(plant => (
            <li key={plant.id} data-testid="plant-item">
              <img src={plant.image} alt={plant.name} />
              <h3>{plant.name}</h3>
              <p>Price: ${plant.price}</p>
              <button onClick={() => handleSoldOut(plant.id)}>
                {plant.soldOut ? 'Sold Out' : 'In Stock'}
              </button>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}

export default App;
