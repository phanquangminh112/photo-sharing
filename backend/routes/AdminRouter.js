const express = require("express");
const argon2 = require("argon2");
const userModel = require("../db/userModel");
const { enforceAuthenticated } = require("../middleware/enforceAuthenticated");

const router = express.Router();

router.post("/login", async (req, res) => {
  try {
    const user = await userModel.findOne({ login_name: req.body.login_name });
    if (!user || !(await argon2.verify(user.password, req.body.password))) {
      res.status(400).send({ error: "Incorrect username or password" });
      return;
    }
    req.session.user_id = user._id;
    res.status(200).send({
      _id: user._id,
      login_name: user.login_name,
      first_name: user.first_name,
      last_name: user.last_name,
    });
  } catch (error) {
    console.error(error);
    res.status(400).send({ error: "Unable to log in" });
  }
});

router.post("/logout", (req, res) => {
  if (req.session.user_id == null) {
    res.status(400).send({ error: "Not logged in" });
    return;
  }
  req.session.user_id = null;
  res.status(200).send({ success: true });
});

router.get("/whoami", enforceAuthenticated, async (req, res) => {
  try {
    const user_id = req.session.user_id;
    const user = await userModel.findOne({ _id: user_id });
    res.status(200).send({
      _id: user._id,
      login_name: user.login_name,
      first_name: user.first_name,
      last_name: user.last_name,
    });
  } catch (error) {
    console.error(error);
    res.status(400).send({ error: "Cannot fetch current user info" });
  }
});

module.exports = router;
