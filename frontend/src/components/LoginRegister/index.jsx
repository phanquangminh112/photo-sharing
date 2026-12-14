import {
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { API_BASE } from "../../lib/api";
import { useNavigate } from "react-router-dom";
import { refreshLoginStatus } from "../../App";

export default function LoginRegister() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState();
  const [regData, setRegData] = useState({});
  const navigate = useNavigate();
  const [regError, setRegError] = useState();
  const [regSuccess, setRegSuccess] = useState();

  async function handleLoginSubmit(e) {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE}/admin/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          login_name: username,
          password,
        }),
      });
      const responseJson = await response.json();
      if (responseJson.error) {
        setError(responseJson.error);
      } else {
        setError();
        refreshLoginStatus();
        navigate(`/users/${responseJson._id}`);
      }
    } catch (error) {
      setError(error.toString());
    }
  }

  async function handleRegister(e) {
    e.preventDefault();
    if (regData.password !== regData.confirm_password) {
      setRegSuccess(false);
      setRegError("Confirm password must match password");
      return;
    }
    try {
      setRegSuccess(false);
      const response = await fetch(`${API_BASE}/user`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(regData),
      });
      const responseJson = await response.json();
      if (responseJson.error) {
        setRegError(responseJson.error);
      } else {
        setRegError();
        setRegSuccess(true);
        setRegData({});
      }
    } catch (error) {
      setRegError(error.toString());
    }
  }

  return (
    <>
      <Card>
        <CardContent>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Login
          </Typography>
          <form
            onSubmit={handleLoginSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              alignItems: "start",
            }}
          >
            <TextField
              variant="outlined"
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <TextField
              variant="outlined"
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button variant="contained" type="submit">
              Login
            </Button>
            {error != null && (
              <Typography color="red">Error: {error}</Typography>
            )}
          </form>
        </CardContent>
      </Card>
      <Card sx={{ mt: 2 }}>
        <CardContent>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Register
          </Typography>
          <form
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              alignItems: "start",
            }}
            onSubmit={handleRegister}
          >
            <TextField
              variant="outlined"
              label="Username"
              required
              value={regData.login_name ?? ""}
              onChange={(e) =>
                setRegData({ ...regData, login_name: e.target.value })
              }
            />
            <TextField
              variant="outlined"
              label="Password"
              type="password"
              required
              value={regData.password ?? ""}
              onChange={(e) =>
                setRegData({ ...regData, password: e.target.value })
              }
            />
            <TextField
              variant="outlined"
              label="Confirm password"
              type="password"
              required
              value={regData.confirm_password ?? ""}
              onChange={(e) =>
                setRegData({ ...regData, confirm_password: e.target.value })
              }
            />
            <TextField
              variant="outlined"
              label="First name"
              required
              value={regData.first_name ?? ""}
              onChange={(e) =>
                setRegData({ ...regData, first_name: e.target.value })
              }
            />
            <TextField
              variant="outlined"
              label="Last name"
              required
              value={regData.last_name ?? ""}
              onChange={(e) =>
                setRegData({ ...regData, last_name: e.target.value })
              }
            />
            <TextField
              variant="outlined"
              label="Location"
              required
              value={regData.location ?? ""}
              onChange={(e) =>
                setRegData({ ...regData, location: e.target.value })
              }
            />
            <TextField
              variant="outlined"
              label="Description"
              required
              multiline
              value={regData.description ?? ""}
              style={{ alignSelf: "stretch" }}
              onChange={(e) =>
                setRegData({ ...regData, description: e.target.value })
              }
            />
            <TextField
              variant="outlined"
              label="Occupation"
              required
              value={regData.occupation ?? ""}
              onChange={(e) =>
                setRegData({ ...regData, occupation: e.target.value })
              }
            />
            <Button type="submit" variant="contained">
              Register
            </Button>
            {regError != null && (
              <Typography color="red">Error: {regError}</Typography>
            )}
            {regSuccess && (
              <Typography>
                Registered successfully. You can now log in.
              </Typography>
            )}
          </form>
        </CardContent>
      </Card>
    </>
  );
}
