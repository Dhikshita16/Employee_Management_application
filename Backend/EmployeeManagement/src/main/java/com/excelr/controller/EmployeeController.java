
package com.excelr.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.web.bind.annotation.*;

import com.excelr.entity.Employee;
import com.excelr.service.EmployeeService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // Create employee
    @PostMapping("/addEmployee")
    public Employee addEmployee(@RequestBody Employee employee) {
        return employeeService.addEmployee(employee);
    }

    // Get all employees
    @GetMapping("/getAllEmps")
    public List<Employee> getAllEmployees() {
        return employeeService.getAllEmployee();
    }

    // Get employee by ID
    @GetMapping("/getEmp/{id}")
    public Optional<Employee> getEmpById(@PathVariable Integer id) {
        return employeeService.getEmpById(id);
    }

    // Update employee
    @PutMapping("/updateEmp")
    public Employee updateEmployee(@RequestBody Employee employee) {
        return employeeService.updateEmployee(employee);
    }

    // Delete employee
    @DeleteMapping("/deleteEmp/{id}")
    public Boolean deleteEmp(@PathVariable Integer id) {
        return employeeService.deleteEmployeeById(id);
    }
}

