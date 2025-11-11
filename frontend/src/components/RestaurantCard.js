import React from "react";

export default function RestaurantCard({ restaurant, onEdit, onView }) {
  return (
    <div className="restaurant-card">
      <div>
        <h3>{restaurant.name}</h3>
        <p>{restaurant.address}</p>
        <p>{restaurant.menuItems.length} menu items</p>
      </div>
      <div>
        <button onClick={() => onView && onView(restaurant)}>View</button>
        <button onClick={() => onEdit(restaurant)}>Edit</button>
      </div>
    </div>
  );
}
