import "./App.css"
import {Link} from 'react-router-dom';
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import config from "./Config";

function Login(){

    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const navigate= useNavigate();

    const handlelogin = (e) => {
          e.preventDefault();

          axios.post(`${config.BASE_API}/Login`, { email, password })
            .then(result => {
              const user = result.data;

              if (user.userType === "Admin") {
                alert("Welcome Back Admin");
                localStorage.setItem("adminId", user._id);
                navigate('/Admin');
              } 
              else if (user.userType === "User" || user.userType === "Empl") {
                alert("Login Successful");
                navigate('/Dashboard');
              } 
              else {
                alert("Login failed: unknown user type");
              }
            })
            .catch(err => {
              if (err.response && err.response.data && err.response.data.error) {
                alert(err.response.data.error);
              } else {
                console.error(err);
                alert("Something went wrong");
              }
            });
        };


               

    return(
        <div className="signin-container">
            <div className="signin-card">
               <div>
                <h2 className="brand-title">LOGIN</h2>
                <p className="brand-subtitle">Welcome Back</p>
               </div>
               <form id="signinForm" onSubmit={handlelogin}>
                  <div className="form-floating">
                    <input type="email" name='email' className="form-control" id="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="name@example.com" required/>
                    <label htmlFor="email"><i className="fas fa-envelope me-2"></i>Email address</label>
                  </div>
                
                  <div className="form-floating">
                    <input type="password" name="password"className="form-control" id="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" required/>
                    <label htmlFor="password"><i className="fas fa-lock me-2"></i>Password</label>
                  </div>
                
                  <button type="submit" className="botn">
                    <i className="fas fa-sign-in-alt me-3"></i>Login
                  </button>
               </form>
               <div className="to_login">
                    <span>Don't have an account?</span>
                    <Link to="/Signup" className="login-link">Signup</Link>
               </div> 
            </div>
        </div>
    );
}
export default Login;