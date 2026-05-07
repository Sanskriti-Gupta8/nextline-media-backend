const mongoose = require("mongoose");

const User = require("../models/User");

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(401).json({ msg: "Please provide email, password" });
  }


  try {
    const user = await User.findOne({ email: email });
    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    const isPaswwordCorrect = await user.comparePassword(password);
    if (!isPaswwordCorrect) {
      return res.status(401).json({ msg: "Invalid credentials" });
    }
     token = user.createJWT();
    res.status(201).json({ user: { name: user.name }, token });
  } catch (error) {
    return res
      .status(500)
      .json({ msg: "There is some error, please try again later" });
  }

};

const register = async (req, res) => {
  const { name, email, password, bio } = req.body;

  try {
    const user = await User.create({ name, email, password, bio });
    const token = user.createJWT();
    return res.status(200).json({ user: { name: user.name, id: user._id, email: user.email }, token });
  } catch (error) {
    console.log(error)
    return res.status(500).json({ msg: "Error registering user", error });
  }
};

const currentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    res.status(200).json({
      user: {
        name: user.name,
        bio: user.bio,
        email: user.email,
        id: user._id,
      },
    });
  } catch (error) {
    console.log("Error fetching user", error);
  }
};

module.exports = { login, register, currentUser };
