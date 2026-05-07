const express = require('express');
const {login, register, currentUser} = require("../contrrollers/auth")
const authorizationMiddleware = require('../middlewares/authorization')
const router = express.Router();

router.post("/register",register);
router.post("/login",login);
router.get("/profile", authorizationMiddleware, currentUser);


module.exports = router;