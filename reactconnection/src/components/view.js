import { useEffect,useState } from "react";
import { useNavigate,useParams } from "react-router-dom";
import EmployeeService from "../services/EmployeeService";

const ViewEmployee = () => {

    const {id} = useParams();
    const navigate = useNavigate();
    const [employee,setEmployee] = useState({});

    useEffect(()=>{
        EmployeeService.getEmployeeById(id).then((res)=>{
            setEmployee(res.data);
            console.log(employee)
        }).catch(err => console.log(err));
    },[]);

    return(
        <>
            <div className="card" style={{width:"18rem",marginTop:"4rem",marginLeft:"auto"}}>
                <img className="card-img-top" style={{border:"2px solid"}} src="C:\Users\Hariharan\Downloads\pngtree-vector-design-employee-icon-style-png-image_6567433.png"></img>

                <div className="car-body">
                    <h5 className="card-title">Employee details</h5>
                    <ul className="list-group list-group-flush">
                        <li className="list-group-item">Name: {employee.name}</li>
                        <li className="list-group-item">age: {employee.age}</li>
                        <li className="list-group-item">phone: {employee.phone}</li>
                        <li className="list-group-item">gender: {employee.gender}</li>
                        <li className="list-group-item">designation: {employee.designation}</li>
                        <li className="list-group-item">level: {employee.level}</li>
                        <li className="list-group-item">salary: {employee.salary}</li>
                        <li className="list-group-item">location: {employee.location}</li>
                    </ul>
                    <button onClick={()=>{navigate('/')}} className="btn btn-primary">Back</button>
                </div>
            </div>
        </>
    )

}

export default ViewEmployee;