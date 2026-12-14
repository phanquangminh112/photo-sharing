const express = require("express");
const app = express();
const cors = require("cors");
const session = require("express-session");
const path = require("path");
const dbConnect = require("./db/dbConnect");
const UserRouter = require("./routes/UserRouter");
const PhotoRouter = require("./routes/PhotoRouter");
const AdminRouter = require("./routes/AdminRouter");
const CommentsRouter = require("./routes/CommentsRouter");
const NewPhotoRouter = require("./routes/NewPhotoRouter");

dbConnect();

app.use(cors());
app.use(express.json());
app.use(
  session({
    secret: "VERY INSECURE SECRET",
  }),
);
app.use("/user", UserRouter);
app.use("/photosOfUser", PhotoRouter);
app.use("/admin", AdminRouter);
app.use("/commentsOfPhoto", CommentsRouter);
app.use("/photos", NewPhotoRouter);
app.use("/images", express.static(path.join(__dirname, "images")));

app.get("/", (request, response) => {
  response.send({ message: "Hello from photo-sharing app API!" });
});

app.listen(8081, () => {
  console.log("server listening on port 8081");
});
