const express = require("express");
const { getAllBlogs, createBlogs, getSingleBlogs, getMyBlogs, updateBlogs, deleteBlogs} = require("../contrrollers/blogs")
const authorizationMiddleware = require('../middlewares/authorization')
const router = express.Router();

router.get("/", getAllBlogs);
router.get("/profile", authorizationMiddleware, getMyBlogs);
router.post("/create", authorizationMiddleware, createBlogs);
router.get("/:id", getSingleBlogs);
router.put("/:id", authorizationMiddleware, updateBlogs);
router.delete("/:id", authorizationMiddleware, deleteBlogs);


module.exports = router;


