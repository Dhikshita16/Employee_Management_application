import React, { useState } from 'react'
import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axiosInstance from '../services/axiosInstance';

const AddEmployee = () => {
    const[formData , setFormData] = useState({
        name:"",
        department:"",
        salary:""
    });

    let navigate = useNavigate();
    let handleSubmit= async e=>{
        e.preventDefault();
        try{
            await axiosInstance.post("http://localhost:8080/addEmployee", {
                name: formData.name,
                department: formData.department,
                salary: Number(formData.salary)
            })
            toast.success("Employee created successfully");
            navigate("/"); 
        }catch(error)
        {
            toast.error("Employee not created");
        }
    }

    let handleInputchange =e=>{
        setFormData({...formData , [e.target.name] : e.target.value});
    }
  return (
     <Container className='mt-5 d-flex flex-column align-items-center justify-content-center'>
        <h1>Add Employee</h1>
        <Form className='w-50' onSubmit={handleSubmit}>
       <Form.Group className="mb-3" controlId="employeeName">
        <Form.Label>Employee Name : </Form.Label>
        <Form.Control type="text" placeholder="Enter employee name" 
        name='name'
        value={formData.name}
        onChange={handleInputchange}
        required
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="employeeDepartment">
        <Form.Label>Employee Department : </Form.Label>
        <Form.Control type="text" placeholder="enter employee department" 
        name='department'
        value={formData.department}
        onChange={handleInputchange}
        required
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="employeeSalary">
        <Form.Label>Employee Salary : </Form.Label>
        <Form.Control type="number" placeholder="enter employee salary" 
        name='salary'
        min="0"
        step="0.01"
        value={formData.salary}
        onChange={handleInputchange}
        required
        />
      </Form.Group>
      <Button variant="primary" type="submit">
        Submit
      </Button>
    </Form>
        </Container>

  )
}

export default AddEmployee