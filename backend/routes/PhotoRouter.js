const express = require("express");
const multer = require("multer");
const Photo = require("../db/photoModel");
const { enforceAuthenticated } = require("../middleware/enforceAuthenticated");
const router = express.Router();

router.get("/:id", enforceAuthenticated, async (request, response) => {
  try {
    const photos = await Photo.find({ user_id: request.params.id })
      .populate("comments.user_id")
      .exec();
    response.send(
      photos.map((photo) => ({
        _id: photo._id,
        user_id: photo.user_id,
        date_time: photo.date_time,
        file_name: photo.file_name,
        comments: photo.comments.map((comment) => ({
          _id: comment._id,
          comment: comment.comment,
          date_time: comment.date_time,
          user: {
            _id: comment.user_id._id,
            first_name: comment.user_id.first_name,
            last_name: comment.user_id.last_name,
          },
        })),
      })),
    );
  } catch (error) {
    console.error(error);
    response.status(400).send({ error: "Unable to get photos of user" });
  }
});

module.exports = router;
