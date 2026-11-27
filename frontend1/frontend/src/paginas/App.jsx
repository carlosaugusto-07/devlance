import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Inicial from "./Inicial";
import Login from "./Login";
import Principal from "./Principal";

export default function App(){
  return (
    <BrowserRouter>
      <nav style={{display:'flex', gap:12, padding:8}}>
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/principal">Projetos</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Inicial/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/principal" element={<Principal/>}/>
      </Routes>
    </BrowserRouter>
  );
}
