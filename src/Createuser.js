import "./App.css"
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import config from "./Config";

function Createuser(){
    
    const adminId = localStorage.getItem("adminId"); 
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[department,setDepartment]=useState("");
    const navigate=useNavigate();
   
    const handleAdd = async (e) => {
              e.preventDefault();
              await axios.post(`${config.BASE_API}/add-employee`, { name, email, department, adminId })
              .then(result=>{
                 if(result.status===201){
                  console.log("User created successfully");
                  navigate("/Admin");
                  } 
                })
             .catch(err=>{
              if(err.response && err.response.status===500){
                 window.alert("Email already exists. please use different email")
               }else{
                  console.log(err);
                }
              })
              
           };

    return(
        <div className="signin-container">
            <div className="signin-card">
               <div>
                <h2 className="brand-title">Create New Employee</h2>
                <p className="brand-subtitle">Welcome!</p>
               </div>

               <form onSubmit={handleAdd}>

                  <div className="form-floating">
                    <input type="name" className="form-control" value={name} id="fullname" placeholder="Full Name" required 
                      onChange={(e)=>setName(e.target.value)}/>
                    <label htmlFor="fullname"><i className="fas fa-user me-2"></i>Full Name</label>
                  </div>

                  <div className="form-floating">
                    <input type="email" name='email' className="form-control" id="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="name@example.com" required/>
                    <label htmlFor="email"><i className="fas fa-envelope me-2"></i>Email address</label>
                  </div>
                
                  <div className="form-floating">
                    <input type="department" className="form-control" value={department} id="department" placeholder="Department" required 
                      onChange={(e)=>setDepartment(e.target.value)}/>
                    <label htmlFor="Department"><i className="fas fa-building me-2"></i>Department</label>
                  </div>
                
                  <button type="submit" className="botn">
                    <i className="fas fa-plus me-3"></i>Create

                  </button>
               </form>
            </div>
        </div>
    );

};
export default Createuser;