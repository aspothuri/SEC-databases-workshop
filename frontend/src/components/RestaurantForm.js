import React, { useState } from "react";
import MenuItemForm from "./MenuItemForm";
import "../styles/Form.css";

export default function RestaurantForm({ restaurant = {}, onSubmit, onClose }) {
  const [name, setName] = useState(restaurant.name || "");
  const [address, setAddress] = useState(restaurant.address || "");
  const [menuItems, setMenuItems] = useState(restaurant.menuItems || []);

  const addMenuItem = (item) => {
    const newItem = { ...item, id: Date.now() + Math.floor(Math.random() * 10000) };
    setMenuItems([...menuItems, newItem]);
  };

  const updateMenuItem = (index, updatedItem) => {
    const newItems = [...menuItems];
    newItems[index] = updatedItem;
    setMenuItems(newItems);
  };

  const deleteMenuItem = (index) => {
    setMenuItems(menuItems.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    const id = restaurant.id || Date.now();
    const normalized = menuItems.map((it, i) => (it.id ? it : { ...it, id: Date.now() + i }));
    onSubmit({ id, name, address, menuItems: normalized });
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>{restaurant.id ? "Edit Restaurant" : "Add Restaurant"}</h2>
        <input
          type="text"
          placeholder="Restaurant Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <h3>Menu Items</h3>
        {menuItems.map((item, i) => (
          <MenuItemForm
            key={i}
            item={item}
            onChange={(updated) => updateMenuItem(i, updated)}
            onDelete={() => deleteMenuItem(i)}
          />
        ))}
        <button
          onClick={() =>
            addMenuItem({ name: "", description: "", price: "" })
          }
        >
          + Add Menu Item
        </button>
        <div className="form-actions">
          <button onClick={handleSubmit}>Save</button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
