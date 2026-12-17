import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../services/axiosInstance';
import { Col, Container, Row } from 'react-bootstrap';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import { toast } from 'react-toastify';

const ViewEmployee = () => {
    const[employee , setEmployee] = useState([]);

    const navigate = useNavigate();

    const fetchEmp = async()=>{
        const baseURL = "http://localhost:8080/getAllEmps";
        const res = await axiosInstance.get(baseURL);
        setEmployee(res.data);
    }

    useEffect(()=>{
        fetchEmp();
    },[]);

    // to update
    let handleUpdate = id =>{
        navigate(`/updateEmp/${id}`);
    }

    // to delete
    const deleteEmployee = async (id)=>{
        try{
            await axiosInstance.delete(`http://localhost:8080/deleteEmp/${id}`);
            toast.success("Employee deleted");
            fetchEmp();
        }
        catch(error)
        {
            toast.error("Employee not deleted");
        }
    }

    // console.log(employee);
  return (
    <Container>
        <Col>
         <Row className="align-items-center">
            <Col><h1>List of Employees</h1></Col>
            <Col xs="auto">
              <Button onClick={() => navigate('/addEmp')} variant="success">Add Employee</Button>
            </Col>
         </Row>
        </Col>
        <Col>
        <Table striped bordered hover>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Department</th>
          <th>Salary</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
       {
        employee.map((emp,i)=>{
            return(
                <tr key={i}>
                    <td>{emp.id}</td>
                    <td>{emp.name}</td>
                    <td>{emp.department}</td>
                    <td>{emp.salary}</td>
                    <td>
                         <Button onClick={()=>handleUpdate(emp.id)} variant="primary">Update Employee</Button>
                         <Button onClick={()=>deleteEmployee(emp.id)} variant="danger">Delete Employee</Button>
                    </td>
                </tr>
            )
        })
       }
      </tbody>
    </Table>
        </Col>
    </Container>
  )
}

export default ViewEmployee