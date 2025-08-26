import './App.css';
import './Nav.css';
import Signup from "./Signup.js"; 
import Login from "./Login.js";
import { BrowserRouter, Routes, Route, Link} from 'react-router-dom';
import logo from './VIJAY.png';
import Home from './Home.js';
import Admin from './Admin.js';
import Createuser from './Createuser.js';
import Edit from './Edit.js';
import Dashboard from './Dashboard.js';


function App() {
  return (
    <BrowserRouter>
        <nav className="navbar">
         <div className="nav-container">
            <div className="logo">
                <img className="logo-vijay" src={logo} alt="Logo"/> 
            </div>
            <ul className="nav-links">
                <li><Link to="" className="nav-item-chg">Home</Link></li>
                <li><Link to="/login" className="nav-item-chg">Login</Link></li>
                <li><Link to="/Signup" className="nav-btn-primary">Sign Up</Link></li>
            </ul>
        </div>
    </nav>
       <Routes>
        <Route path='' element={<Home/>}></Route>
        <Route path='/Signup' element={<Signup/>}></Route>
        <Route path='/Login' element={<Login/>}></Route>
        <Route path='/Admin' element={<Admin/>}></Route>
        <Route path='/create' element={<Createuser/>}></Route>
        <Route path='/edit/:id' element={<Edit/>}></Route>
        <Route path='/Dashboard' element={<Dashboard/>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
