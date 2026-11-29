package com.tcs.bulk_employee_management.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.tcs.bulk_employee_management.dto.EmployeeDTO;
import com.tcs.bulk_employee_management.entity.Employee;
import com.tcs.bulk_employee_management.service.EmpService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/employees")
public class EmpController {

	@Autowired
	private EmpService empService;
	
	@PostMapping
	public List<Employee> insertAll( @RequestBody List<EmployeeDTO> employees){
		return empService.insertAll(employees);
	}
	
	@PostMapping("/insert")
	public Employee insert(@RequestBody EmployeeDTO dto) {
		return empService.insert(dto);
	}
	
	@GetMapping("/{id}")
	public Employee getById(@PathVariable Integer id) {
		return empService.getById(id);
	}
	
	@GetMapping
	public List<Employee> getAllEmployees(){
		return empService.getAllEmployees();
	}
	
	@PutMapping("/{id}")
	public Employee updateEmployee(@PathVariable Integer id, @RequestBody EmployeeDTO dto) {
		return empService.updateEmployee(id,dto);
	}
	
	@DeleteMapping("/{id}")
	public String deleteEmployee(@PathVariable Integer id) {
		return empService.deleteEmployee(id);
	}
	
	@GetMapping("/page")
	public Page<Employee> getEmployeesByPage(
	        @RequestParam(defaultValue = "0") int page,
	        @RequestParam(defaultValue = "5") int size) {

	    return empService.getEmployeesByPage(page, size);
	}
}
