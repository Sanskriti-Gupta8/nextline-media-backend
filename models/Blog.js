
const mongoose = require("mongoose");

const BlogSchema = mongoose.Schema(
  {
    title: {
      type: String,
      maxlength: 2000,
      required: [true, "Please provide Title"],
    },
    content: {
      type: String,
      maxlength: 2000,
      required: [true, "Please provide Content"],
    },
    category: {
      type: String,
      enum: ["All","Entertainment","Business","Technology","Health","Politics"],
      default: "pending",
    },
    desc: {
      type: String,
    },
    createdBy: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: [true],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Blog", BlogSchema);
