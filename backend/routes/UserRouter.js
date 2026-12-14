const express = require("express");
const argon2 = require("argon2");
const User = require("../db/userModel");
const { enforceAuthenticated } = require("../middleware/enforceAuthenticated");
const router = express.Router();

router.get("/list", enforceAuthenticated, async (request, response) => {
  const users = await User.find();
  response.send(
    users.map((user) => ({
      _id: user._id,
      first_name: user.first_name,
      last_name: user.last_name,
    })),
  );
});

router.get("/:id", enforceAuthenticated, async (request, response) => {
  try {
    const user = await User.findOne({ _id: request.params.id });
    response.send({
      _id: user._id,
      first_name: user.first_name,
      last_name: user.last_name,
      location: user.location,
      description: user.description,
      occupation: user.occupation,
    });
  } catch (error) {
    console.error(error);
    response.status(400).send({ error: "Unable to get user" });
  }
});

router.post("/", async (request, response) => {
  const existUser = await User.findOne({ login_name: request.body.login_name });
  if (existUser) {
    response.status(400).send({ error: "Username already exist" });
    return;
  }

  const newUser = new User({
    login_name: request.body.login_name,
    password: await argon2.hash(request.body.password),
    first_name: request.body.first_name,
    last_name: request.body.last_name,
    location: request.body.location,
    description: request.body.description,
    occupation: request.body.occupation,
  });
  await newUser.save();

  response.status(200).send({
    _id: newUser._id,
    login_name: newUser.login_name,
    first_name: newUser.first_name,
    last_name: newUser.last_name,
  });
});

module.exports = router;
