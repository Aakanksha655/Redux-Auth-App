import React from "react";
import Profile from "./components/Profile";
import Login from './components/Login'; 

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Redux Authentication Example</h1>
      <Login />
      <Profile />
    </div>
  );
}

export default App;
