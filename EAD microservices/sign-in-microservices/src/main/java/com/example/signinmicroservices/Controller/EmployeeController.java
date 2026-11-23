package com.example.signinmicroservices.Controller;

import com.example.signinmicroservices.Data.Employee;
import com.example.signinmicroservices.Service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
public class EmployeeController {

    @Autowired
    private EmployeeService employeeService;

    @GetMapping(path = "/health")
    public Map<String, String> health() {
        Map<String, String> status = new HashMap<>();
        status.put("status", "ok");
        status.put("service", "sign-in-microservices");
        return status;
    }

    @GetMapping(path = "/employees")
    public List<Employee> getAllEmployee(){
        return employeeService.getAllEmployee();
    }

    @PostMapping(path = "/employees")
    public Employee createEmployee(@RequestBody Employee employee){
        return employeeService.createEmployee(employee);
    }
    @GetMapping(path = "/employees", params = {"username","password"})
    public boolean findEmployeeByUsernameAndPassword(@RequestParam String username, @RequestParam String password){
        try{
            if (employeeService.findEmployeeByUsernameAndPassword(username, password).getEid() != 0) {
                return true;
            } else
                return false;
        }catch(Exception e){
            return false;
        }
    }

    @GetMapping(path = "/employees", params = "username")
    public Employee checkUsernameExist(@RequestParam String username){
        return employeeService.checkUsernameExist(username);
    }
}
