import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import RestaurantList from "./components/RestaurantList";
import RestaurantForm from "./components/RestaurantForm";
import RestaurantView from "./components/RestaurantView";
import "./styles/App.css";

export default function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);

  useEffect(() => {
    async function load(){
      try{
        const res = await fetch('http://localhost:3001/restaurants')
        if (!res.ok) throw new Error('fetch')
        const json = await res.json()
        setRestaurants(json)
        setFiltered(json)
      }catch(e){
        setRestaurants([])
        setFiltered([])
      }
    }
    load()
  }, []);

  const handleSearch = (query) => {
    const lower = query.toLowerCase();
    setFiltered(
      restaurants.filter((r) => r.name.toLowerCase().includes(lower))
    );
  };

  const handleAddRestaurant = (newRestaurant) => {
    (async ()=>{
      try{
        const res = await fetch('http://localhost:3001/restaurants',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(newRestaurant)})
        const saved = await res.json()
        setRestaurants(prev => [...prev, saved])
        setFiltered(prev => [...prev, saved])
      }catch(e){
      }
    })()
  };

  const handleEditRestaurant = (updated) => {
    (async ()=>{
      try{
        const res = await fetch(`http://localhost:3001/restaurants/${updated.id}`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(updated)})
        const saved = await res.json()
        setRestaurants(prev => prev.map(r => r.id === saved.id ? saved : r))
        setFiltered(prev => prev.map(r => r.id === saved.id ? saved : r))
        setEditing(null)
      }catch(e){
      }
    })()
  };

  const handleViewRestaurant = (r) => {
    setViewing(r);
  };

  return (
    <div className="app">
      <h1>🍽️ Restaurant Menu Manager</h1>
      <SearchBar onSearch={handleSearch} />
      <button className="add-btn" onClick={() => setEditing({})}>
        + Add Restaurant
      </button>
      <RestaurantList
        restaurants={filtered}
        onEdit={(r) => setEditing(r)}
        onView={(r) => handleViewRestaurant(r)}
      />
      {editing && (
        <RestaurantForm
          restaurant={editing}
          onSubmit={editing.id ? handleEditRestaurant : handleAddRestaurant}
          onClose={() => setEditing(null)}
        />
      )}
      {viewing && (
        <RestaurantView restaurant={viewing} onClose={() => setViewing(null)} />
      )}
    </div>
  );
}
