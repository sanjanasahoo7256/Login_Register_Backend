import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./assets/Component/Login";
import Register from "./assets/Component/Register";
import Forgot from "./assets/Component/Forgot";
import ChangePW from "./assets/Component/ChangePW";
import Profile from "./assets/Component/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
         <Route path="/forgot" element={<Forgot />} />
        <Route path="/changepw" element={<ChangePW />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Login />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
    
