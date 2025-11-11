import React from "react";

export default function MenuItemForm({ item, onChange, onDelete, readOnly = false }) {
  const handleChange = (field, value) => {
    if (readOnly) return;
    onChange({ ...item, [field]: value });
  };

  if (readOnly) {
    return (
      <div className="menu-item-form">
        <div style={{width: '33%'}}>{item.name}</div>
        <div style={{width: '44%'}}>{item.description}</div>
        <div style={{width: '20%'}}>${item.price}</div>
      </div>
    );
  }

  return (
    <div className="menu-item-form">
      <input
        type="text"
        placeholder="Name"
        value={item.name}
        onChange={(e) => handleChange("name", e.target.value)}
      />
      <input
        type="text"
        placeholder="Description"
        value={item.description}
        onChange={(e) => handleChange("description", e.target.value)}
      />
      <input
        type="number"
        placeholder="Price"
        value={item.price}
        onChange={(e) => handleChange("price", parseFloat(e.target.value))}
      />
      <button onClick={onDelete}>🗑️</button>
    </div>
  );
}
