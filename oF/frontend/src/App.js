import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Landing from "./pages/Landing";
import Feed from "./pages/Feed";
import ProjectDetail from "./pages/ProjectDetail";
import CreateProject from "./pages/CreateProject";
import Profile from "./pages/Profile";
import Proposals from "./pages/Proposals";
import Workspace from "./pages/Workspace";
import Hub from "./pages/Hub";
import Pro from "./pages/Pro";
import University from "./pages/University";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/create" element={<CreateProject />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/proposals" element={<Proposals />} />
          <Route path="/workspace/:id" element={<Workspace />} />
          <Route path="/hub" element={<Hub />} />
          <Route path="/pro" element={<Pro />} />
          <Route path="/university" element={<University />} />
        </Routes>
        <Footer />
        <Toaster position="bottom-right" richColors />
      </BrowserRouter>
    </div>
  );
}

export default App;
