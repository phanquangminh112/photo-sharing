import { Card, CardContent, Typography } from "@mui/material";

import "./styles.css";
import { Link, useParams } from "react-router-dom";
import { API_BASE } from "../../lib/api";
import useApiResultOrLogin from "../../hooks/useApiResultOrLogin";

/**
 * Define UserDetail, a React component of Project 4.
 */
function UserDetail() {
  const user = useParams();
  const userModel = useApiResultOrLogin(`${API_BASE}/user/${user.userId}`);
  if (userModel && userModel.error) {
    return <>Error: {userModel.error}</>;
  }
  if (!userModel) {
    return <>Loading</>;
  }
  return (
    <>
      <Card>
        <CardContent>
          <Typography variant="h5" sx={{ mb: 1.5 }}>
            {userModel.first_name} {userModel.last_name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Location: {userModel.location}
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }} color="text.secondary">
            Occupation: {userModel.occupation}
          </Typography>
          <Typography variant="body1" sx={{ mb: 1.5 }}>
            {userModel.description}
          </Typography>
          <Link to={`/photos/${userModel._id}`}>
            <Typography variant="body1">Photos</Typography>
          </Link>
        </CardContent>
      </Card>
    </>
  );
}

export default UserDetail;
