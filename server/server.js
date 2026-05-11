import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI);

// Define two simple schemas
const CollectionOne = mongoose.model(
  "CollectionOne",
  new mongoose.Schema({ timestamp: Date }),
);
const CollectionTwo = mongoose.model(
  "CollectionTwo",
  new mongoose.Schema({ timestamp: Date }),
);

// Routes
app.post("/api/action1", async (req, res) => {
  const entry = await CollectionOne.create({ timestamp: new Date() });
  res.status(201).json(entry);
});

app.post("/api/action2", async (req, res) => {
  const entry = await CollectionTwo.create({ timestamp: new Date() });
  res.status(201).json(entry);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
