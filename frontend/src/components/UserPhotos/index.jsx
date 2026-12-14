import { useState } from "react";
import {
  Card,
  CardContent,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";

import "./styles.css";
import { useParams } from "react-router-dom";
import { API_BASE } from "../../lib/api";
import useApiResultOrRedirectLogin from "../../hooks/useApiResultOrLogin";
import SendIcon from "@mui/icons-material/Send";

/**
 * Define UserPhotos, a React component of Project 4.
 */
function UserPhotos() {
  const [seq, setSeq] = useState(0);
  const [pendingComments, setPendingComments] = useState({});
  const user = useParams();
  const photos = useApiResultOrRedirectLogin(
    `${API_BASE}/photosOfUser/${user.userId}`,
    true,
    seq,
  );
  const userModel = useApiResultOrRedirectLogin(
    `${API_BASE}/user/${user.userId}`,
  );
  if (!photos) {
    return <>Loading</>;
  }
  if (photos.error) {
    return <>Error: {photos.error}</>;
  }
  async function submitComment(photo_id, comment) {
    await fetch(`${API_BASE}/commentsOfPhoto/${photo_id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        comment,
      }),
    });
    setSeq(seq + 1);
    setPendingComments({ ...pendingComments, [photo_id]: "" });
  }
  return (
    <>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Photos of {userModel?.first_name ?? ""}
      </Typography>
      {photos.map((photo) => (
        <Card sx={{ mb: 2 }} key={photo._id}>
          <CardContent>
            <img
              style={{ maxWidth: "100%" }}
              src={`${API_BASE}/images/` + photo.file_name}
              alt="alt text"
            />
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {new Date(photo.date_time).toLocaleString()}
            </Typography>
            {photo.comments && (
              <>
                <Typography variant="h5" sx={{ mt: 2 }}>
                  Comments
                </Typography>
                {photo.comments.map((comment) => (
                  <div key={comment._id} style={{ marginTop: 16 }}>
                    <div style={{ display: "flex", flexDirection: "row" }}>
                      <Typography variant="h6">
                        {comment.user.first_name} {comment.user.last_name}
                      </Typography>
                      <div style={{ flex: 1 }} />
                      <Typography variant="body2" color="text.secondary">
                        {new Date(comment.date_time).toLocaleString()}
                      </Typography>
                    </div>
                    <Typography variant="body1">{comment.comment}</Typography>
                  </div>
                ))}
              </>
            )}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                marginTop: "16px",
              }}
            >
              <TextField
                variant="outlined"
                label="Comment"
                style={{ flex: 1 }}
                multiline
                value={pendingComments[photo._id] ?? ""}
                onChange={(e) =>
                  setPendingComments({
                    ...pendingComments,
                    [photo._id]: e.target.value,
                  })
                }
              />
              <IconButton
                sx={{ ml: 1, mr: 1 }}
                onClick={(e) =>
                  submitComment(photo._id, pendingComments[photo._id])
                }
                disabled={(pendingComments[photo._id] ?? "") === ""}
              >
                <SendIcon />
              </IconButton>
            </div>
          </CardContent>
        </Card>
      ))}
    </>
  );
}

export default UserPhotos;
