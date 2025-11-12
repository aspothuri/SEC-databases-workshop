import { gql } from "apollo-server-express";

const typeDefs = gql`
  type MenuItem {
    id: ID!
    name: String!
    description: String
    price: Float
  }

  type Restaurant {
    id: ID!
    name: String!
    address: String
    menuItems: [MenuItem]
  }

  type Query {
    restaurants(name: String): [Restaurant]
    restaurant(id: ID!): Restaurant
  }

  input MenuItemInput {
    name: String!
    description: String
    price: Float
  }

  input RestaurantInput {
    name: String!
    address: String
    menuItems: [MenuItemInput]
  }

  type Mutation {
    createRestaurant(input: RestaurantInput!): Restaurant
    updateRestaurant(id: ID!, input: RestaurantInput!): Restaurant
    deleteRestaurant(id: ID!): Boolean
  }
`;

export default typeDefs;
