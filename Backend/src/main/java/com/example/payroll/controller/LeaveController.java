package com.example.payroll.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.payroll.entity.Leave;

import com.example.payroll.repository.LeaveRepository;


@RestController
@RequestMapping("/leave")
@CrossOrigin(origins = "*")


public class LeaveController {
	
	@Autowired
	private LeaveRepository repository;
	
	//Get All Leaves
		@GetMapping
		public List<Leave> getAllLeaves(){
			return repository.findAll();
		}
		
		@PostMapping
		public Leave saveLeave(@RequestBody Leave leave) {
			return repository.save(leave);
		}

}
