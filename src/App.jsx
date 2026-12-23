import { BrowserRouter, Routes, Route } from "react-router";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import NotFoun from "./pages/NotFoun";
import Register from "./pages/Register";

const App = () => {
  return (
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      
        <Route path="*" element={<NotFoun/>} />
        
      </Routes>
    </BrowserRouter>
  )
}

export default App