import { BrowserRouter, Routes, Route } from "react-router-dom";
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// components

// pages
import Home from "./components/pages/Home";

// context
import { UserProvider } from "./context/UserContext";
import TableUsers from "./components/pages/TableUsers";
import EditHome from "./components/pages/EditHome";

function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<TableUsers />} />
          <Route path="/users/edit" element={<EditHome />} />
        </Routes>
      </UserProvider>
    </BrowserRouter>
  );
}

export default App;
