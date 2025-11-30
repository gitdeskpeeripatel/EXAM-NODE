const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

exports.getLogin = (req, res) => res.render("login");
exports.getRegister = (req, res) => res.render("register");

exports.registerUser = async (req, res) => {
  const { username, email,password, role } = req.body;
  await User.create({ username,email, password, role });
  res.redirect("/login");
};

exports.loginUser = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });

  if (!user || !(await user.comparePassword(password))) {
    return res.send("Invalid credentials");
  }

  const token = jwt.sign(
    { id: user._id, role: user.role, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: '3d' } 
  );

  res.cookie("jwt", token, { httpOnly: true, maxAge: 3*24*60*60*1000 }); 
  res.redirect("/tasks");
};


exports.logoutUser = (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
};
