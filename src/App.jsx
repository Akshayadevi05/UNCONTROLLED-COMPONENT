import { Routes, Route, Link } from "react-router-dom";
import Home from "./PAGES/Home";
import About from "./PAGES/About";
import Users from "./PAGES/Users";
import "./App.css";

function App() {
  return (
    <div>
      <nav className="navbar">
        <h1 className="logo">My App</h1>
        <div className="links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/users">Users</Link>
        </div>
      </nav>
      <h1>My Website</h1>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/users" element={<Users />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;