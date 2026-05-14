import {useEffect,useState} from 'react'
import EmployeeService from '../services/EmployeeService'
import {useNavigate,useParams} from 'react-router-dom'

const CreateOrUpdate = () => {
    const navigate = useNavigate();
    const {id} = useParams();
    const [name,setName] = useState("");
    const [age,setage] = useState("");
    const [phone,setphone] = useState("");
    const [gender,setgender] = useState("");
    const [designation,setdesignation] = useState("");
    const [level,setlevel] = useState("");
    const [salary,setsalary] = useState("");
    const [location,setlocation] = useState("");

    const ChangeName = (event) => {
        setName(event.target.value)
    }

    const changeage = (event) => {
        setage(event.target.value)
    }

    const changephone = (event) => {
        setphone(event.target.value)
    }

    const changegender = (event) => {
        setgender(event.target.value)
    }

    const changedesignation = (event) => {
        setdesignation(event.target.value)
    }

    const changelevel = (event) => {
        setlevel(event.target.value)
    }

    const changesalary = (event) => {
        setsalary(event.target.value)
    }

    const changelocation = (event) => {
        setlocation(event.target.value)
    }

    const saveorupdate = (e) =>{
        e.preventDefault();
        const employee = {name: name,age: age, phone: phone, gender: gender, designation: designation, level: level, salary: salary, location: location};
        console.log(employee);
        if(id < 0){
            EmployeeService.createEmployee(employee).then(()=>{
                navigate("/");
            });
        }
        else{
            EmployeeService.updateEmployee(id,employee).then(()=>{
                navigate("/");
            });
        }
    }

    const cancel = () => {
        navigate("/");
    }

    useEffect(()=>{
        if(id<0){
            return;
        }

        EmployeeService.getEmployeeById(id).then(res =>{
            const employee = res.data;
            setName(employee.name);
            setage(employee.age);
            setphone(employee.phone);
            setgender(employee.gender);
            setdesignation(employee.designation);
            setlevel(employee.level);
            setsalary(employee.salary);
            setlocation(employee.location);
        }).catch(err => console.log(err));

    },[]);

    return(
        <>
        <div className='container' style={{marginTop:"4rem"}}>
            <div className='row'>
                <div className='card col-md-6 offset-md-3'>
                    <h3 className='text-center'>{id < 0 ? "Add" : "Update"} Employee</h3>
                    <div className='card-body'>
                        <form className='form' onSubmit={saveorupdate}>

                            <div className='form-group'>
                                <label> Name</label>
                                <input
                                    type='text'
                                    placeholder='Name'
                                    name='name'
                                    className='form-control'
                                    value={name}
                                    onChange={ChangeName}
                                ></input>
                            </div>

                            <div className='form-group'>
                                <label> age </label>
                                <input
                                    type='text'
                                    placeholder='age'
                                    name='age'
                                    className='form-control'
                                    value={age}
                                    onChange={changeage}
                                ></input>
                            </div>

                            <div className='form-group'>
                                <label>phone</label>
                                <input
                                    type='text'
                                    placeholder='phone'
                                    name='phone'
                                    className='form-control'
                                    value={phone}
                                    onChange={changephone}
                                ></input>
                            </div>

                             <div className='form-group'>
                                <label>gender</label>
                                <input
                                    type='text'
                                    placeholder='gender'
                                    name='gender'
                                    className='form-control'
                                    value={gender}
                                    onChange={changegender}
                                ></input>
                            </div>

                             <div className='form-group'>
                                <label>designation</label>
                                <input
                                    type='text'
                                    placeholder='designation'
                                    name='designation'
                                    className='form-control'
                                    value={designation}
                                    onChange={changedesignation}
                                ></input>
                            </div>

                             <div className='form-group'>
                                <label>level</label>
                                <input
                                    type='text'
                                    placeholder='level'
                                    name='level'
                                    className='form-control'
                                    value={level}
                                    onChange={changelevel}
                                ></input>
                            </div>

                             <div className='form-group'>
                                <label>salary</label>
                                <input
                                    type='text'
                                    placeholder='salary'
                                    name='salary'
                                    className='form-control'
                                    value={salary}
                                    onChange={changesalary}
                                ></input>
                            </div>

                             <div className='form-group'>
                                <label>location</label>
                                <input
                                    type='text'
                                    placeholder='location'
                                    name='location'
                                    className='form-control'
                                    value={location}
                                    onChange={changelocation}
                                ></input>
                            </div>

                            <div className='button-group'>
                                <button type='submit' className='btn btn-primary'>Save</button>
                                <button type='button' className='btn btn-danger' onClick={cancel}>Cancel</button>
                            </div>

                        </form>
                    </div>
                </div>
            </div>
        </div>
        </>
    )

}

export default CreateOrUpdate;