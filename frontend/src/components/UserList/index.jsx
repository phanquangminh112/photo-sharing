import { Fragment } from "react";
import { Divider, List, ListItem, ListItemText } from "@mui/material";

import "./styles.css";
import { Link } from "react-router-dom";
import { API_BASE } from "../../lib/api";
import useApiResultOrLogin from "../../hooks/useApiResultOrLogin";

/**
 * Define UserList, a React component of Project 4.
 */
function UserList({ seq, suppressError }) {
  const users = useApiResultOrLogin(`${API_BASE}/user/list`, false, seq);
  if (users && users.error) {
    if (suppressError) {
      return <></>;
    }
    return <>Error: {users.error}</>;
  }
  if (!users) {
    return <>Loading</>;
  }
  return (
    <div>
      <List component="nav">
        {users.map((item) => (
          <Fragment key={item._id}>
            <ListItem>
              <Link to={`/users/${item._id}`}>
                <ListItemText primary={item.first_name} />
              </Link>
            </ListItem>
            <Divider />
          </Fragment>
        ))}
      </List>
    </div>
  );
}

export default UserList;
