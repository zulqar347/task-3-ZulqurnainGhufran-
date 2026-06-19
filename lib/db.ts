import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    "Please define the MONGODB_URI environment variable inside .env.local",
  );
}

const connectDB = async () => {
  const state = mongoose.connection.readyState;

  // If already connected (1) or connecting (2), skip and return
  if (state === 1) {
    console.log("Using existing MongoDB connection.");
    return;
  }

  if (state === 2) {
    console.log("MongoDB is currently connecting... waiting.");
    return;
  }

  // If disconnected (0), initiate a new connection
  if (state === 0) {
    try {
      console.log("No active connection found. Connecting to MongoDB...");
      await mongoose.connect(MONGODB_URI, {
        bufferCommands: false,
      });
      console.log("Successfully connected to MongoDB.");
    } catch (error) {
      console.error("Failed to connect to MongoDB:", error);
      throw error;
    }
  }
};

export default connectDB;
