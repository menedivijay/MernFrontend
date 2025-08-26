import "./App.css"
import {Link} from 'react-router-dom';
import {useState} from 'react';
import { useNavigate } from "react-router-dom";
import axios from 'axios';  
import config from "./Config";


function Signup(){

    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const navigate = useNavigate();

    const userType="Admin";

    const handleSignup = (e)=>{
      if(userType==="User"){
        e.preventDefault();
        alert("invalid admin")
      }else{
        e.preventDefault();
      axios.post(`${config.BASE_API}/Signup`,{name, email, password, userType})
         .then(result=>{
          if(result.status===201){
            console.log("User created successfully");
            navigate("/Login");
          }
        })
         .catch(err=>{
            if(err.response && err.response.status===400){
               window.alert("Email already exists. please use different email")
            }else{
              console.log(err);
            }
          })
          
      }
}

    return(
        <div className="signin-container">
            <div className="signin-card">
               <div>
                <h2 className="brand-title">SIGN UP</h2>
                <p className="brand-subtitle">Create your new account</p>
               </div>
               <form id="signinForm" onSubmit={handleSignup}>
                    <div className="admin">
                      <label>Only Admin</label>
                    </div>
                  <div className="form-floating">
                    <input type="name" className="form-control" value={name} id="fullname" placeholder="Full Name" required 
                      onChange={(e)=>setName(e.target.value)}/>
                    <label htmlFor="fullname"><i className="fas fa-user me-2"></i>Full Name</label>
                  </div>

                  <div className="form-floating">
                    <input type="email" className="form-control" id="email" value={email} placeholder="name@example.com" required
                      onChange={(e)=>setEmail(e.target.value)}/>
                    <label htmlFor="email"><i className="fas fa-envelope me-2"></i>Email address</label>
                  </div>
                
                  <div className="form-floating">
                    <input type="password" className="form-control" id="password" value={password} placeholder="Password" required
                    onChange={(e)=>setPassword(e.target.value)}/>
                    <label htmlFor="password"><i className="fas fa-lock me-2"></i>Password</label>
                  </div>
                
                  <div className="form-check mb-3">
                    <input className="form-check-input" type="checkbox" id="rememberMe"/>
                    <label className="form-check-label" htmlFor="rememberMe">Remember me</label>
                  </div>
                
                  <button type="submit" className="botn">
                    <i className="fas fa-sign-in-alt me-3"></i>Sign up
                  </button>
               </form>
               <div className="to_login">
                    <span>Already have an account?</span>
                    <Link to="/Login" className="login-link">Login</Link>
               </div>
            </div>
        </div>
    );

}
export default Signup;