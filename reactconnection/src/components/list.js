import {useEffect,useState} from "react";
import EmployeeService from "../services/EmployeeService";
import {useNavigate} from "react-router-dom";

const ListEmployee = () => {

    const navigate = useNavigate();
    const [employees,setEmployees] = useState([]);

    const editEmployee = (employeeId) => {
        navigate(`add-employee/${employeeId}`)
    }

    const deleteEmployee = (employeeId) =>{
        EmployeeService.deleteEmployee(employeeId).then(() =>{
            setEmployees(employees.filter(emp => emp.id !== employeeId));
        });
    }

    const ViewEmployee = (employeeId) =>{
        navigate(`view-employee/${employeeId}`);
    }

    useEffect(()=>{
        EmployeeService.getEmployees().then((res)=>{
            setEmployees(res.data);
        }).catch(err => console.log(err));
    },[]);

    return(
        <>
        <h2 className="text-center">Employees</h2>
        <div className="row"></div>
        <table className="table table-striped table-bordered">
            <thead>
                <tr>
                    <th>Employee Name</th>
                    <th>Employee age</th>
                    <th>Employee phone</th>
                    <th>Employee gender</th>
                    <th>Employee designation</th>
                    <th>Employee level</th>
                    <th>Employee salary</th>
                    <th>Employee location</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>

                {
                    employees.map(
                        employee =>
                        <tr key={employee.id}>
                            <td key={employee.name}>{employee.name}</td>
                            <td key={employee.age}>{employee.age}</td>
                            <td key={employee.phone}>{employee.phone}</td>
                            <td key={employee.gender}>{employee.gender}</td>
                            <td key={employee.designation}>{employee.designation}</td>
                            <td key={employee.level}>{employee.level}</td>
                            <td key={employee.salary}>{employee.salary}</td>
                            <td key={employee.location}>{employee.location}</td>
                            <td><button className="btn btn-success" onClick={()=>editEmployee(employee.id)}>Update</button></td>
                            <td><button className="btn btn-danger" onClick={()=>deleteEmployee(employee.id)}>Delete</button></td>
                            <td><button className="btn btn-info" onClick={()=>ViewEmployee(employee.id)}>View</button></td>
                        </tr>
                    )
                }

            </tbody>
        </table>
        </>
    )

}

export default ListEmployee;