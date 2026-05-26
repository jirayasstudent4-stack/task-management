import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import testRoutes from "./routes/testRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";



dotenv.config();

const app = express();
app.use("/api/test", testRoutes);
app.use(cors());
app.use(express.json());
app.use("/api/tasks", taskRoutes);
app.use(
  cors({
    origin: "https://your-frontend.vercel.app",
    credentials: true,
  })
);

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});