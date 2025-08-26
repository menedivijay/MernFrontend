import "./App.css"
import { useState ,useEffect} from "react";
import { useNavigate , useParams} from "react-router-dom";
import axios from "axios";


function Update(){
     const {id}=useParams();
     const[email,setEmail]=useState("");
     const[name,setName]=useState("");
     const navigate= useNavigate();
     
     useEffect(()=>{
            axios.get('http://localhost:3001/getUser/'+id)
            .then(users=> console.log(users))
               navigate('/Admin')
            .catch(err=>console.log(err))
    },[])

    return(
        <div className="signin-container">
            <div className="signin-card">
               <form>

                  <div className="form-floating">
                    <input type="name" className="form-control" value="name" id="fullname" placeholder="Name" required 
                      onChange={(e)=>setName(e.target.value)}/>
                    <label htmlFor="fullname"><i className="fas fa-user me-2"></i>Name</label>
                  </div>
                  <div className="form-floating">
                    <input type="email" name='email' className="form-control" id="email" value="email" onChange={(e)=>setEmail(e.target.value)} placeholder="name@example.com" required/>
                    <label htmlFor="email"><i className="fas fa-envelope me-2"></i>Email address</label>
                  </div>
                
                  <button type="submit" className="botn">
                    <i className="fas fa-update-in-alt me-3"></i>Update
                  </button>
               </form>
            </div>
        </div>
    );
}
export default Update;