import React, { useState, useEffect } from "react";
import NewPlantForm from "./NewPlantForm";
import PlantList from "./PlantList";
import Search from "./Search";

/**
 * PlantPage Component
 * Manages the state for the list of plants and the search term.
 * Fetches plant data from the backend and handles adding new plants.
 */
function PlantPage() {
  const [plants, setPlants] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch plants from the backend on component mount
  useEffect(() => {
    fetch("http://localhost:6001/plants")
      .then((r) => r.json())
      .then((plants) => setPlants(plants));
  }, []);

  /**
   * Adds a new plant to the state.
   * @param {Object} newPlant - The plant object returned from the POST request.
   */
  function handleAddPlant(newPlant) {
    setPlants([...plants, newPlant]);
  }

  // Filter the plants list based on the search term
  const displayedPlants = plants.filter((plant) => {
    return plant.name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <main>
      <NewPlantForm onAddPlant={handleAddPlant} />
      <Search searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <PlantList plants={displayedPlants} />
    </main>
  );
}

export default PlantPage;
