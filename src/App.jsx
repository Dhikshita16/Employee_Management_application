import React from 'react'
import NavbarComp from './components/NavbarComp';
import { BrowserRouter , Routes , Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Registration from './pages/Registration';
import Login from './pages/Login';
import ViewEmployee from './pages/ViewEmployee';
import AddEmployee from './pages/AddEmployee';
import UpdateEmployee from './pages/UpdateEmployee';

const App = () => {
  return (
    <BrowserRouter>
      <NavbarComp/>
    <ToastContainer/>
      <Routes>
        <Route path='/register' element={<Registration/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/' element={<ViewEmployee/>}/>
        <Route path='/addEmp' element={<AddEmployee/>}/>
        <Route path='/updateEmp/:eid' element={<UpdateEmployee/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App