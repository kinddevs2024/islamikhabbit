import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // MongoDB Connection
  const MONGODB_URI = process.env.MONGODB_URI || "mongodb://kinddevs2024_db_user:Kfg7XpChKRR1RaSb@ac-qrcnh1b-shard-00-00.lfu0tc5.mongodb.net:27017,ac-qrcnh1b-shard-00-01.lfu0tc5.mongodb.net:27017,ac-qrcnh1b-shard-00-02.lfu0tc5.mongodb.net:27017/Edmission?ssl=true&authSource=admin&replicaSet=atlas-2h5jdr-shard-0&retryWrites=true&w=majority";
  if (MONGODB_URI) {
    try {
      await mongoose.connect(MONGODB_URI);
      console.log("Connected to MongoDB successfully");
    } catch (err) {
      console.error("MongoDB connection error:", err);
    }
  } else {
    console.warn("MONGODB_URI not found in environment variables");
  }

  // API Routes
  app.use(express.json());
  
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", db: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
  });

  // Example Habit Schema/Route
  const habitSchema = new mongoose.Schema({
    title: String,
    completedDays: [String],
    userId: String
  });
  const HabitModel = mongoose.model("Habit", habitSchema);

  app.get("/api/habits", async (req, res) => {
    try {
      const habits = await HabitModel.find({});
      res.json(habits);
    } catch (err) {
      res.status(500).json({ error: "Failed to fetch habits" });
    }
  });

  app.post("/api/habits", async (req, res) => {
    try {
      const habit = new HabitModel(req.body);
      await habit.save();
      res.json(habit);
    } catch (err) {
      res.status(500).json({ error: "Failed to save habit" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
