import express from "express";
import { ApolloServer } from "apollo-server-express";
import mongoose from "mongoose";
import cors from "cors";
import typeDefs from "./schema.js";
import resolvers from "./resolvers.js";

const app = express();
app.use(cors());

const server = new ApolloServer({ typeDefs, resolvers });
await server.start();
server.applyMiddleware({ app, path: "/graphql" });

// === MongoDB connection ===
const MONGO_URI = "mongodb+srv://abhinavspothuri_db_user:abhinavspothuri_db_password@restaurant-workshop.c9nxymv.mongodb.net/?appName=restaurant-workshop";
mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("MongoDB connection error:", err));

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server ready at http://localhost:${PORT}${server.graphqlPath}`);
});
