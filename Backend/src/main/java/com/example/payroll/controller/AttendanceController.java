package com.example.payroll.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.payroll.entity.Attendance;
import com.example.payroll.repository.AttendanceRepository;


@RestController
@RequestMapping("/attendance")
@CrossOrigin(origins = "*")

public class AttendanceController {
	
	@Autowired
	private AttendanceRepository repository;
	
	@GetMapping
	public List<Attendance> getAllAttendance(){
		return repository.findAll();
	}
	
	@PostMapping
	public Attendance saveAttendance(
	        @RequestBody Attendance attendance) {

	    return repository.save(attendance);
	}
	
	@PutMapping("/{id}")
	public Attendance updateAttendance(
	        @PathVariable Integer id,
	        @RequestBody Attendance attendance) {

	    attendance.setAttid(id);
	    return repository.save(attendance);
	}
	
	@DeleteMapping("/{id}")
	public String deleteAttendance(
			@PathVariable Integer id) {
		repository.deleteById(id);
		return "Attendance Deleted";
	}
	
	

}
