import express from "express";
import { config } from "dotenv";
import { connectDB } from "./config/prisma.js";
//import routes
import movieRoutes from "./routes/movieRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();
config();
connectDB();
//Body parsing middleware
app.use(express.json());

app.use("/movies", movieRoutes);
app.use("/auth", authRoutes);

const PORT = 5001;
const server = app.listen(PORT, () => {
  console.log(`server running on post ${PORT}`);
});
