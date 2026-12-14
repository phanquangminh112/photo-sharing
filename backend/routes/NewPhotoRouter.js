const express = require("express");
const multer = require("multer");
const { enforceAuthenticated } = require("../middleware/enforceAuthenticated");
const Photo = require("../db/photoModel");

const upload = multer({ dest: "images/" });

const router = express.Router();

router.post(
  "/new",
  enforceAuthenticated,
  upload.single("photo"),
  async (req, res) => {
    const photo = new Photo({
      user_id: req.session.user_id,
      file_name: req.file.filename,
    });
    await photo.save();
    res.status(200).send(photo);
  },
);

module.exports = router;
