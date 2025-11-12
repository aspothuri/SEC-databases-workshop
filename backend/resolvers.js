import Restaurant from "./models/Restaurant.js";

const resolvers = {
  Query: {
    restaurants: async (_, { name }) => {
      if (name) {
        return await Restaurant.find({ name: { $regex: name, $options: "i" } });
      }
      return await Restaurant.find();
    },
    restaurant: async (_, { id }) => await Restaurant.findById(id)
  },
  Mutation: {
    createRestaurant: async (_, { input }) => {
      const restaurant = new Restaurant(input);
      return await restaurant.save();
    },
    updateRestaurant: async (_, { id, input }) => {
      return await Restaurant.findByIdAndUpdate(id, input, { new: true });
    },
    deleteRestaurant: async (_, { id }) => {
      await Restaurant.findByIdAndDelete(id);
      return true;
    }
  }
};

export default resolvers;
