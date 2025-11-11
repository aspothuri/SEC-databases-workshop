import React from "react";
import MenuItemForm from "./MenuItemForm";
import "../styles/Form.css";

export default function RestaurantView({ restaurant, onClose }) {
  if (!restaurant) return null;
  return (
    <div className="modal">
      <div className="modal-content">
        <h2>{restaurant.name}</h2>
        <p>{restaurant.address}</p>
        <h3>Menu Items</h3>
        {(restaurant.menuItems || []).map((item, i) => (
          <MenuItemForm key={i} item={item} readOnly={true} />
        ))}
        <div className="form-actions">
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
