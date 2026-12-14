import { Button, Typography } from "@mui/material";
import { useState } from "react";
import { API_BASE } from "../../lib/api";
import { useNavigate } from "react-router-dom";
import useApiResultOrLogin from "../../hooks/useApiResultOrLogin";

export default function UploadImage() {
  const [file, setFile] = useState();
  const navigate = useNavigate();
  const whoami = useApiResultOrLogin(`${API_BASE}/admin/whoami`);

  async function doUpload() {
    const formData = new FormData();
    formData.set("photo", file);
    await fetch(`${API_BASE}/photos/new`, {
      method: "POST",
      body: formData,
    });
    navigate(`/photos/${whoami._id}`);
  }

  return (
    <>
      <Typography variant="h4">Upload</Typography>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <input
          type="file"
          style={{ marginTop: "16px" }}
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <div>
          <Button variant="contained" disabled={!file} onClick={doUpload}>
            Upload
          </Button>
        </div>
      </div>
    </>
  );
}
