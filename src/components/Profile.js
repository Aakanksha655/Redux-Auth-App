import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";

const Profile = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  return isAuthenticated ? (
    <div>
      <h2>Welcome, {user.name} 👋</h2>
      <p>Email: {user.email}</p>
      <button onClick={() => dispatch(logout())}>Logout</button>
    </div>
  ) : (
    <p>Please log in.</p>
  );
};

export default Profile;
