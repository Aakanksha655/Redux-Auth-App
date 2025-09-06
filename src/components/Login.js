import React from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/authSlice";

const Login = () => {
  const dispatch = useDispatch();

  const handleLogin = () => {
    const userData = {
      user: { id: 1, name: "Aakanksha", email: "aakanksha@example.com" },
      token: "sample-jwt-token",
    };
    dispatch(loginSuccess(userData));
  };

  return <button onClick={handleLogin}>Login</button>;
};

export default Login;
