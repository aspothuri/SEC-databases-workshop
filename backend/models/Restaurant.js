import mongoose from "mongoose";

const MenuItemSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number
});

const RestaurantSchema = new mongoose.Schema({
  name: String,
  address: String,
  menuItems: [MenuItemSchema]
});

export default mongoose.model("Restaurant", RestaurantSchema);
