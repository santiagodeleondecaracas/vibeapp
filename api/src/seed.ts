import { MongoClient } from "mongodb";
import fs from "fs";
import path from "path";

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017";
const DB_NAME = "vibeapp";

async function seed() {
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db(DB_NAME);
    const collection = db.collection("products");

    // Read products.json
    const filePath = path.join(__dirname, "data", "products.json");
    const fileData = fs.readFileSync(filePath, "utf-8");
    const products = JSON.parse(fileData);

    // Optional: clear existing collection
    await collection.deleteMany({});
    console.log("Cleared existing products");

    // Insert products
    const result = await collection.insertMany(products);
    console.log(`Inserted ${result.insertedCount} products`);

  } catch (err) {
    console.error("Error seeding database:", err);
  } finally {
    await client.close();
    console.log("MongoDB connection closed");
  }
}

seed();
