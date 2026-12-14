import { useState, useEffect } from "react";
import { AppBar, Button, Toolbar, Typography } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import UploadIcon from "@mui/icons-material/Upload";

import "./styles.css";
import { useNavigate, useParams } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import { API_BASE } from "../../lib/api";
import useApiResultOrLogin from "../../hooks/useApiResultOrLogin";
import { refreshLoginStatus } from "../../App";

function useUserModel(id) {
  const [userModel, setUserModel] = useState();
  useEffect(() => {
    (async () => {
      setUserModel();
      try {
        const model = await fetchModel(`${API_BASE}/user/${id}`);
        setUserModel(model);
      } catch (error) {
        setUserModel({ error });
      }
    })();
  }, [id]);

  return userModel;
}

//eslint-disable-next-line
function TopBarUser() {
  const params = useParams();
  const userModel = useUserModel(params.userId);
  if (!userModel || userModel.error) {
    return <></>;
  }
  return (
    <>
      {userModel.first_name} {userModel.last_name}
    </>
  );
}

//eslint-disable-next-line
function TopBarUserPhotos() {
  const params = useParams();
  const userModel = useUserModel(params.userId);
  if (!userModel || userModel.error) {
    return <></>;
  }
  return (
    <>
      Photos of {userModel.first_name} {userModel.last_name}
    </>
  );
}

function Whoami({ seq }) {
  const navigate = useNavigate();
  async function handleLogout() {
    await fetch(`${API_BASE}/admin/logout`, {
      method: "POST",
    });
    refreshLoginStatus();
    navigate("/login");
  }
  const whoami = useApiResultOrLogin(`${API_BASE}/admin/whoami`, false, seq);
  if (!whoami || whoami.error) {
    return (
      <Typography variant="h5" color="inherit">
        Please Login
      </Typography>
    );
  }
  return (
    <>
      <Typography variant="h5" color="inherit">
        Hi {whoami.first_name}
      </Typography>
      <div style={{ minWidth: "16px" }} />
      <Button
        color="inherit"
        startIcon={<UploadIcon />}
        onClick={(e) => navigate("/upload")}
      >
        Upload image
      </Button>
      <Button color="inherit" startIcon={<LogoutIcon />} onClick={handleLogout}>
        Logout
      </Button>
    </>
  );
}

/**
 * Define TopBar, a React component of Project 4.
 */
function TopBar({ seq }) {
  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar>
        <Typography variant="h5" color="inherit">
          Phan Quang Minh
        </Typography>
        <div style={{ flex: 1 }} />
        {/* <Typography variant="h5" color="inherit">
          <Routes>
            <Route path="/users/:userId" element={<TopBarUser />} />
            <Route path="/photos/:userId" element={<TopBarUserPhotos />} />
            <Route path="/users" element={"All users"} />
          </Routes>
        </Typography> */}
        <Whoami seq={seq} />
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
