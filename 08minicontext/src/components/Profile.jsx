import React, { useContext } from "react";
import UserContext from "../context/UserContext";

const Profile = () => {
  const { user } = useContext(UserContext);
  if (!user) {
    return <p>Not logged in</p>;
  }
  return <div>welcome {user.username}</div>;
};

export default Profile;
