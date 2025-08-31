import { Routes, Route } from "react-router-dom";
import AddStudent from "./Components/AddStudent";
import DisplayStudnet from "./Components/DisplayStudnet";

function App() {
  return (
    <Routes>
      <Route path="/" element={<DisplayStudnet />} />
      <Route path="/AddStudent" element={<AddStudent />} />
    </Routes>
  );
}

export default App;
