const express = require("express");
const Blog = require("../models/Blog");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { category } = req.query;

    const filter =
      category && category !== "All" ? { category } : {};

    const blogs = await Blog.find(filter)
      .populate("createdBy", "name")
      .lean();

    const leaderboard = {};

    blogs.forEach((blog) => {
      const userId = blog.createdBy?._id?.toString();
      const userName = blog.createdBy?.name || "Unknown User";

      if (!leaderboard[userId]) {
        leaderboard[userId] = { _id: userId, name: userName, blogCount: 0 };
      }
      leaderboard[userId].blogCount++;
    });

    const result = Object.values(leaderboard).sort(
      (a, b) => b.blogCount - a.blogCount
    );

    res.status(200).json(result);
  } catch (err) {
    console.error("Leaderboard Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
