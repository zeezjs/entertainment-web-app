import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import Home from "./pages/home.jsx";
import Login from "./pages/auth/login.jsx";
import Signup from "./pages/auth/Signup.jsx";
import UpcomingPreview from "./components/Upcoming.jsx";

function App() {
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />

        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/upcoming" element={<UpcomingPreview />} />
      </Routes>
    </BrowserRouter>
  );

}

export default App;