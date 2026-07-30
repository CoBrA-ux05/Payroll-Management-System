package com.example.payroll.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.payroll.entity.Salary;
import com.example.payroll.repository.SalaryRepository;



@RestController
@RequestMapping("/salary")
@CrossOrigin(origins = "*")


public class SalaryController {
	
	@Autowired
	private SalaryRepository repository;
	
	//Get All Salaries
		@GetMapping
		public List<Salary> getAllSalaries(){
			return repository.findAll();
		}
		
		@PostMapping
		public Salary saveSalary(@RequestBody Salary salary) {
			return repository.save(salary);
		}
		
		@PutMapping("/{id}")
		public Salary updateSalary(
				@PathVariable Integer id,
				@RequestBody Salary salary) {
			salary.setSalaryId(id);
			
			return repository.save(salary);
		}
		
		@DeleteMapping("/{id}")
		public String deleteSalary(
				@PathVariable Integer id) {
			repository.deleteById(id);
			return "Salary Deleted";
		}

}
