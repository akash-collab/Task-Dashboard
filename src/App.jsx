import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard filter="all" />} />
        <Route path="/completed" element={<Dashboard filter="completed" />} />
        <Route path="/pending" element={<Dashboard filter="pending" />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}

export default App;