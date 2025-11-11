import React from "react";
import RestaurantCard from "./RestaurantCard";
import "../styles/List.css";

export default function RestaurantList({ restaurants, onEdit, onView }) {
  if (!restaurants.length) return <p>No restaurants found.</p>;
  return (
    <div className="restaurant-list">
      {restaurants.map((r) => (
        <RestaurantCard key={r.id} restaurant={r} onEdit={onEdit} onView={onView} />
      ))}
    </div>
  );
}
