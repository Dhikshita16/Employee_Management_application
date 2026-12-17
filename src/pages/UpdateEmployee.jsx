import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import Form from 'react-bootstrap/Form';
import axiosInstance from '../services/axiosInstance';
import { Button, Container } from 'react-bootstrap';



const UpdateEmployee = () => {
    const[id , setId] = useState("");
    const[name , setName] = useState("");
    const[department , setDepartment] = useState("");
    const[salary , setSalary] = useState("");

    let navigate = useNavigate();

    const {eid} = useParams();

    useEffect(()=>{
        axiosInstance.get(`http://localhost:8080/getEmp/${eid}`)
        .then(res=>{
            const data = res.data;
            setId(data.id);
            setName(data.name);
            setDepartment(data.department);
            setSalary(data.salary);
        }).catch(err=>console.log(err));
    },[]);
  

    let handleSubmit=async e=>{
        e.preventDefault();
  const data= {
        id,
        name,
        department,
        salary
    };
        try {
            await axiosInstance.put("http://localhost:8080/updateEmp",data);
            navigate("/");
        } catch (error) {
            console.log(error);
        }
    }
  return (
     <Container className='mt-5 d-flex flex-column align-items-center justify-content-center'>
        <h1>Add Employee</h1>
        <Form className='w-50' onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Eployee ID : </Form.Label>
        <Form.Control type="number" placeholder="Enter employee id" readOnly
        name='id'
        value={id}
        onChange={e=>setId(e.target.value)}
        />
      </Form.Group>

       <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Eployee Name : </Form.Label>
        <Form.Control type="text" placeholder="Enter employee name" 
        name='name'
        value={name}
        onChange={e=>setName(e.target.value)}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Employee Department : </Form.Label>
        <Form.Control type="text" placeholder="enter employee department" 
        name='department'
        value={department}
        onChange={e=>setDepartment(e.target.value)}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Employee Salary : </Form.Label>
        <Form.Control type="number" placeholder="enter employee salary" 
        name='salary'
        value={salary}
        onChange={e=>setSalary(e.target.value)}
        />
      </Form.Group>
      <Button variant="primary" type="submit">
        Submit
      </Button>
    </Form>
        </Container>

  )
}

export default UpdateEmployee