import "./App.css";

import { useState } from "react";
import { Grid, Paper } from "@mui/material";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";
import LoginRegister from "./components/LoginRegister";
import DefaultRouteDispatcher from "./components/DefaultRouteDispatcher";
import UploadImage from "./components/UploadImage";

let g_incSeq;

export function refreshLoginStatus() {
  if (g_incSeq != null) {
    g_incSeq();
  }
}

const App = (props) => {
  const [seq, setSeq] = useState(0);
  g_incSeq = () => setSeq(seq + 1);
  return (
    <Router>
      <div>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TopBar seq={seq} />
          </Grid>
          <div className="main-topbar-buffer" />
          <Grid item sm={3}>
            <Paper className="main-grid-item">
              <UserList seq={seq} suppressError={true} />
            </Paper>
          </Grid>
          <Grid item sm={9}>
            <Paper className="main-grid-item">
              <Routes>
                <Route path="/users/:userId" element={<UserDetail />} />
                <Route path="/photos/:userId" element={<UserPhotos />} />
                <Route path="/users" element={<UserList />} />
                <Route path="/login" element={<LoginRegister />} />
                <Route path="/" element={<DefaultRouteDispatcher />} />
                <Route path="/upload" element={<UploadImage />} />
              </Routes>
            </Paper>
          </Grid>
        </Grid>
      </div>
    </Router>
  );
};

export default App;
