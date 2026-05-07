require("dotenv").config();
const express = require("express");
const connectDB = require("./db/connect");
const cors = require('cors');

const app = express();
app.use(cors());

app.use(express.json());

const AuthRoutes = require("./routes/auth");
const BlogsRoutes = require("./routes/blogs");
const leaderboardRoutes = require('./routes/leaderboard')

app.use("/api/v1/auth", AuthRoutes);
app.use("/api/v1/blogs", BlogsRoutes);
app.use("/api/leaderboard", leaderboardRoutes);

const PORT = process.env.PORT || 8080;

const start = async () => {
  try {
    await connectDB(process.env.MONGODB_URL);
    console.log("Connected to Database");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
};

start();
