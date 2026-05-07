import { Blog } from "../models/Blog.js";
import { User } from "../models/User.js";

export const getLeaderboard = async (req, res) => {
  try {
    const { category } = req.query;

    const result = await Blog.aggregate([
      { $match: { category } },
      { $group: { _id: "$author", blogCount: { $sum: 1 } } },
      { $sort: { blogCount: -1 } },
    ]);
    const users = await Promise.all(
      result.map(async (r) => {
        const user = await User.findById(r._id).select("name email");
        return {
          _id: user._id,
          name: user.name,
          blogCount: r.blogCount,
        };
      })
    );

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching leaderboard", error });
  }
};
