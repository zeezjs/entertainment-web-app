import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import Home from "./pages/home.jsx";
import Login from "./pages/auth/login.jsx";
import Signup from "./pages/auth/signup.jsx";
import UpcomingPreview from "./components/Upcoming.jsx";

function App() {
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/Home" />} />

        <Route path="/Home" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/Upcoming" element={<UpcomingPreview />} />
      </Routes>
    </BrowserRouter>
  );

}

export default App;