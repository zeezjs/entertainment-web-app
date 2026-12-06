import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import Login from "./pages/auth/login.jsx";
import Signup from "./pages/auth/Signup.jsx";
import UpcomingPreview from "./components/Upcoming.jsx";

function App() {
  return(
    <BrowserRouter>
      <Routes>
        {/* Default route redirects to login */}
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/upcoming" element={<UpcomingPreview />} />
      </Routes>
    </BrowserRouter>
  );

}

export default App;