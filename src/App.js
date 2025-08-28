import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Welcome from "./components/Welcome.js";
import Login from "./components/Login.js";
import Signup from "./components/Signup.js";
import Account from "./components/Account.js";

function App() {
  const [user, setUser] = useState(null);

  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/login" element={<Login setUser={setUser} />} />
      <Route path="/signup" element={<Signup setUser={setUser} />} />
      <Route path="/account" element={<Account user={user} />} />
    </Routes>
  );
}

export default App;
