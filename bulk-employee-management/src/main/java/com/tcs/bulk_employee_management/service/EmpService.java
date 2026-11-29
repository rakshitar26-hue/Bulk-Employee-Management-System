package com.tcs.bulk_employee_management.service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.tcs.bulk_employee_management.dto.EmployeeDTO;
import com.tcs.bulk_employee_management.entity.Employee;
import com.tcs.bulk_employee_management.repository.EmpRepo;

@Service
public class EmpService {
	
	
	@Autowired
	private EmpRepo empRepo;
	
	public List<Employee> getAllEmployees(){
		return empRepo.findAll();
	}
	
	public Employee getById(Integer id) {
		return empRepo.findById(id).orElseThrow(() ->
		new RuntimeException("Employee not found with id: " + id));
	}
	
	public Employee insert(EmployeeDTO dto) {
		Employee emp = new Employee();
		emp.setId(dto.getId());
		emp.setName(dto.getName());
		emp.setDepartment(dto.getDepartment());
		emp.setSalary(dto.getSalary());
		
		return empRepo.save(emp);
	}
	
	public List<Employee> insertAll(List<EmployeeDTO> employees){
		Set<Integer> empId = new HashSet<Integer>();
		List<EmployeeDTO> uniqueEmployees = new ArrayList<>();
		for(EmployeeDTO emp : employees) {
			if(empId.add(emp.getId())) {
				uniqueEmployees.add(emp);
			}
		}
		
		uniqueEmployees.sort(
				Comparator.comparing(EmployeeDTO::getId)
			);
		
		List<Employee> employeeList = uniqueEmployees.stream()
				.map(dto ->{
					Employee emp = new Employee();
					emp.setId(dto.getId());
					emp.setName(dto.getName());
					emp.setDepartment(dto.getDepartment());
					emp.setSalary(dto.getSalary());
					return emp;
							
				})
				.collect(Collectors.toList());
		return empRepo.saveAll(employeeList);
				
		}
	
	public Employee updateEmployee(Integer id, EmployeeDTO dto) {
		Employee emp = empRepo.findById(id).orElseThrow(() ->
		new RuntimeException("Employee not found with id: " + id));
		
		emp.setName(dto.getName() != null ? dto.getName() : emp.getName());
		emp.setDepartment(dto.getDepartment() != null ? dto.getDepartment() : emp.getDepartment());
		emp.setSalary(dto.getSalary() != null ? dto.getSalary() : emp.getSalary());
		
		return empRepo.save(emp);
	 }
	
	public String deleteEmployee(Integer id) {
		Employee emp = empRepo.findById(id).orElseThrow(() ->
		new RuntimeException("Employee not found with id: " + id));
		
		empRepo.delete(emp);
		return "Employee deleted successfully with id: " + id;
	   }
	
	public Page<Employee> getEmployeesByPage(int page, int size) {

	    Pageable pageable = PageRequest.of(page, size);

	    return empRepo.findAll(pageable);
	}
	
		
	}

