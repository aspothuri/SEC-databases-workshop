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
    const fetchGraph = async (query, variables) => {
      const res = await fetch("http://localhost:4000/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, variables }),
      });
      const json = await res.json();
      if (json.errors) throw new Error("GraphQL error");
      return json.data;
    };

    (async () => {
      try {
        const q = `query { restaurants { id name address menuItems { id name description price } } }`;
        const data = await fetchGraph(q);
        setRestaurants(data.restaurants || []);
        setFiltered(data.restaurants || []);
      } catch (e) {
        setRestaurants([]);
        setFiltered([]);
      }
    })();
  }, []);

  const handleSearch = (query) => {
    const lower = query.toLowerCase();
    setFiltered(
      restaurants.filter((r) => r.name.toLowerCase().includes(lower))
    );
  };

  const handleAddRestaurant = (newRestaurant) => {
    (async () => {
      const mutation = `mutation($input: RestaurantInput!) { createRestaurant(input: $input) { id name address menuItems { id name description price } } }`;
      try {
        const input = {
          name: newRestaurant.name,
          address: newRestaurant.address,
          menuItems: (newRestaurant.menuItems || []).map((m) => ({ name: m.name, description: m.description, price: parseFloat(m.price) || 0 })),
        };
        const res = await fetch("http://localhost:4000/graphql", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: mutation, variables: { input } }),
        });
        const json = await res.json();
        if (json.errors) {
          console.warn("create errors", json.errors);
          return;
        }
        const saved = json.data.createRestaurant;
        setRestaurants((prev) => [...prev, saved]);
        setFiltered((prev) => [...prev, saved]);
        setEditing(null);
      } catch (e) {
        console.error(e);
      }
    })();
  };

  const handleEditRestaurant = (updated) => {
    (async () => {
      const mutation = `mutation($id: ID!, $input: RestaurantInput!) { updateRestaurant(id: $id, input: $input) { id name address menuItems { id name description price } } }`;
      try {
        const input = {
          name: updated.name,
          address: updated.address,
          menuItems: (updated.menuItems || []).map((m) => ({ name: m.name, description: m.description, price: parseFloat(m.price) || 0 })),
        };
        const res = await fetch("http://localhost:4000/graphql", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: mutation, variables: { id: updated.id, input } }),
        });
        const json = await res.json();
        if (json.errors) {
          console.warn("update errors", json.errors);
          return;
        }
        const saved = json.data.updateRestaurant;
        setRestaurants((prev) => prev.map((r) => (r.id === saved.id ? saved : r)));
        setFiltered((prev) => prev.map((r) => (r.id === saved.id ? saved : r)));
        setEditing(null);
      } catch (e) {
        console.error(e);
      }
    })();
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
