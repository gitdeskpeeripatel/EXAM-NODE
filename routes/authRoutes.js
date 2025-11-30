const express = require('express');
const router = express.Router();
const { getLogin, getRegister, registerUser, loginUser, logoutUser } = require('../controllers/authController');

router.get("/", (req, res) => {
  res.redirect("/login");
});
router.get('/login', getLogin);
router.get('/register', getRegister);
router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/logout', logoutUser);

module.exports = router;
