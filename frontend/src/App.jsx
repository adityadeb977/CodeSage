import { BrowserRouter, Routes, Route } from "react-router-dom";
import ReviewDetails from "./pages/ReviewDetails";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import History from "./pages/History";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/history" element={<History />} />
        <Route
  path="/reviews/:id"
  element={<ReviewDetails />}
/>
      </Routes>

    </BrowserRouter>
  );
}

export default App;