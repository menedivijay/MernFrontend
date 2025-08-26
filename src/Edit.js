import "./App.css"
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from 'axios';
import config from "./Config";


function Edit(){
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const navigate=useNavigate();
    const {id}=useParams();

    useEffect(()=>{
            axios.get(`${config.BASE_API}/edituser/`+id)
            .then(result=> {console.log(result)
                setName(result.data.name)
                setEmail(result.data.email)
            })
            .catch(err=>console.log(err))
    },[id])

    const update=(e)=>{
        e.preventDefault()
        axios.put(`${config.BASE_API}/updateuser/${id}`,{name, email})
         .then(result=>{ 
             console.log(result)
              navigate('/Admin')
       })
      .catch(err=>console.log(err))
    }

    return(
        <div className="signin-container">
            <div className="signin-card">
                <div>
                    <h2 className="brand-title">Update Employee Details</h2>
                    <p className="brand-subtitle"></p>
               </div>
                   <form id="signinForm" onSubmit={update}>
                     <div className="form-floating">
                       <input type="name" className="form-control" value={name} id="fullname" placeholder="Full Name" required onChange={(e)=>setName(e.target.value)}/>
                       <label htmlFor="fullname"><i className="fas fa-user me-2"></i>Full Name</label>
                     </div>

                     <div className="form-floating">
                       <input type="email" name='email' className="form-control" id="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="name@example.com" required/>
                       <label htmlFor="email"><i className="fas fa-envelope me-2"></i>Email address</label>
                     </div>
                     <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                        <button type="cancel" className="btn btn-outline-danger">
                           <i className="fas fa-times me-2"></i>Cancel
                        </button>
                        <button type="submit" className="btn btn-outline-success">
                          <i className="fas fa-sync me-3"></i>Update
                        </button>
                    </div>
                  </form>
            </div>
        </div>
    );

};
 export default Edit;