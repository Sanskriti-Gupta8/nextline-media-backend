const Blog = require("../models/Blog");


const { StatusCodes } = require("http-status-codes");

const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({});
    res.status(StatusCodes.OK).json({ blogs: blogs });
  } catch (error) {
    res.status(500).json({ msg: "Internal server error" });
  }
};

const createBlogs = async (req, res) => {
  const { userId } = req.user;
  const { title, content, category, desc } = req.body;

  if (!title || !content || !category) {
  return res.status(400).json({ msg: "Please provide title, content and category" });
}

  try {
    const blog = await Blog.create({
      title,
      content,
      category,
      desc,
      createdBy: userId,
    });
    return res.status(StatusCodes.CREATED).json({ blog });
  } catch (error) {
    res.status(500).json({ msg: "Internal Server Error", error: error });
  }

  
};

const getSingleBlogs = async (req, res) => {
  const { id } = req.params;
  try {
    const blog = await Blog.findById(id);
    if (!blog) return res.status(404).json({ msg: "Blog not found" });
    res.status(StatusCodes.OK).json({ blog: blog });
  } catch (error) {
    res.status(500).json({ msg: "Internal server error" });
  }
};

const getMyBlogs = async (req, res)=>{
  try {
    const {userId} = req.user;
    const blogs = await Blog.find({createdBy: userId})
    res.status(StatusCodes.OK).json({ blogs: blogs });
  } catch (error) {
    res.status(500).json({ msg: "Internal server error" });
  }
  
}


const updateBlogs = async (req, res) => {
};


const deleteBlogs = async (req, res) => {
};

module.exports = {
  getAllBlogs,
  createBlogs,
  getSingleBlogs,
  getMyBlogs,
  updateBlogs,
  deleteBlogs,
};
