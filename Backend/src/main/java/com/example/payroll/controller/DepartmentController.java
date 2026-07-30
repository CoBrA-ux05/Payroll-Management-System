package com.example.payroll.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.payroll.entity.Department;
import com.example.payroll.repository.DepartmentRepository;

@RestController
@RequestMapping("/department")
@CrossOrigin(origins = "*")

public class DepartmentController {
	
	@Autowired
	private DepartmentRepository repository;
	
	//Get All Departments
	@GetMapping
	public List<Department> getAllDepartments(){
		return repository.findAll();
	}
	
	//Save Department
	@PostMapping
	public Department saveDepartment(
			@RequestBody Department department) {
		return repository.save(department);
	}
	
	//Get Department By Id
	@GetMapping("/{id}")
	public Department getDepartmentById(
			@PathVariable Integer id,
			@RequestBody Department department) {
		
		department.setDeptid(id);
		return repository.save(department);
	}
	
	//Update Department
	@PutMapping("/{id}")
	public Department updateDepartment(
			@PathVariable Integer id,
			@RequestBody Department department) {
		department.setDeptid(id);
		return repository.save(department);
	}
	
	//Delete Department
	@DeleteMapping("/{id}")
	public String deleteDepartment(
			@PathVariable Integer id) {
		repository.deleteById(id);
		return "Department Deleted Successfully!";
	}
	

}
