require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/dbConn");

const authRoutes = require("./routes/user");
const taskRoutes = require("./routes/task");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => res.json({ ok: true }));

app.use("/api/user", authRoutes);
app.use("/api/tasks", taskRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
      await connectDB(); 
      console.log("Connected to MongoDB");
  
      app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server running on port ${PORT}`);
      });
    } catch (err) {
      console.error("Failed to start server:", err);
      process.exit(1); 
    }
  };
  
  startServer();