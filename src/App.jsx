import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import withAuth from "./hoc/withAuth";

function App() {
  const ProtectedProfile = withAuth(Profile);

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<ProtectedProfile />} />
      </Routes>
    </div>
  );
}

export default App;