const express = require("express");
const { enforceAuthenticated } = require("../middleware/enforceAuthenticated");
const Photo = require("../db/photoModel");

const router = express.Router();

router.post("/:photo_id", enforceAuthenticated, async (req, res) => {
  try {
    if ((req.body.comment ?? "") === "") {
      res.status(400).send({ error: "Invalid comment" });
      return;
    }
    const photo_id = req.params.photo_id;
    const photo = await Photo.findOne({ _id: photo_id });
    photo.comments.push({
      comment: req.body.comment,
      user_id: req.session.user_id,
    });
    await photo.save();
    res.status(200).send(photo.comments[photo.comments.length - 1]);
  } catch (error) {
    res.status(400).send({ error: "Unable to add comment" });
  }
});

module.exports = router;
