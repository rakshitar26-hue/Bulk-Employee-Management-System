package com.tcs.bulk_employee_management.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.tcs.bulk_employee_management.entity.Employee;

public interface EmpRepo extends JpaRepository<Employee, Integer> {

}
