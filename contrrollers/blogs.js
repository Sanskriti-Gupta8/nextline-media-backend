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
  const { userId } = req.user;
  const { id: BlogId } = req.params;
  const { title, content, category } = req.body;

  if (!title || !content || !category) {
    return res.status(StatusCodes.BAD_REQUEST).json({ msg: "Please provide title, category and content " });
  }

  try {
    const blog = await Blog.findOneAndUpdate(
      { _id: BlogId, createdBy: userId },
      { title, content, category },
      { new: true, runValidators: true }
    );

    if (!blog) {
      return res.status(StatusCodes.NOT_FOUND).json({ msg: `No blog found with id ${BlogId}` });
    }

    return res.status(StatusCodes.OK).json({ msg: "Blog updated", blog });
  } catch (error) {
    return res.status(500).json({ msg: "Internal Server Error", error });
  }
};


const deleteBlogs = async (req, res) => {
  const {userId} = req.user;
  const {id: blogId} = req.params;
  try {
    const blog = await Blog.findOneAndDelete({_id: blogId, createdBy: userId})
    if(!blog){
      res.status(401).json({msg: `blog with id ${blogId} not found`})
    }
    return res.status(200).json({msg: `blog with id ${blogId} deleted`})

  } catch (error) {
    res.status(500).json({msg: `Internal Server Error`, error: error})
  }
};

module.exports = {
  getAllBlogs,
  createBlogs,
  getSingleBlogs,
  getMyBlogs,
  updateBlogs,
  deleteBlogs,
};
