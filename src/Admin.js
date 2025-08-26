import "./Admin.css"
import { useEffect, useState} from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import config from "./Config";

function Admin(){
     const adminId = localStorage.getItem("adminId");
     const[users,setUsers]=useState([])

     

       useEffect(() => {
          const fetchEmployees = async () => {
               try {
                 const res = await axios.get(`${config.BASE_API}/employees/${adminId}`);
                 setUsers(res.data);
               } catch (error) {
                  console.error("Error fetching employees:", error);
               }
            };

            fetchEmployees();
          }, [adminId]);
    
      const handleDelete = (id)=>{
         axios.delete(`${config.BASE_API}/delete/`+id)
            .then(result=> {console.log(result)
              window.location.reload()
            })
            .catch(err=>console.log(err))
      }   

    return ( 
        <div className="body">
        <header className="page-header">
               <div className="search-actions">
                 <Link to="/create" className="btn btn-success">Add Employee +</Link>
               </div>
        </header>

        <section className="employee-info">
            <div className='w-100 d-flex justify-content-center align-items-center'>
            <div className="w-50">
              <h3>Employee List</h3>
              <table className='table table-bordered'>
                <thead  className="table-success">
                    <tr>
                        <th scope="col">NAME</th>
                        <th scope="col">EMAIL</th>
                        <th scope="col">ACTIONS</th>
                    </tr>   
                </thead>
                <tbody>
                     {
                       users.map((user) => {
                            return (
                               <tr key={user._id}>
                                 <td>{user.name}</td>
                                 <td>{user.email}</td>
                                 <td>
                                    <div className="btn-actions gap-3">
                                    <Link to={`/edit/${user._id}`} className="btn btn-success"><i className="fas fa-pen me-2"></i>Edit</Link>
                                    <button className="btn btn-danger" onClick={(e)=>handleDelete(user._id)}>
                                      <i className="fas fa-trash me-2"></i>Delete
                                    </button>
                                    </div>
                                 </td>
                               </tr>
                          );
                       })
                     }
               </tbody>
             </table>
            </div>
          </div>
        </section>

    </div>
  );

}
export default Admin;