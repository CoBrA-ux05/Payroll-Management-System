package com.example.payroll.entity;

import jakarta.persistence.*;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;

import java.time.LocalDate;

@Entity
@Table(name = "attendance")


public class Attendance {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "attid")
	private Integer attid;
	
	@ManyToOne
    @JoinColumn(name = "empid")
    private Employee employee;
	
	
	private LocalDate attendance_date;
	private String status;
	
	public Integer  getAttid() {
		return attid;
	}
	
	public void setAttid(Integer attid) {
		this.attid = attid;
	}
	
	public LocalDate getAttendance_date() {
		return attendance_date;
	}
	
	public void setAttendance_date(LocalDate attendance_date) {
		this.attendance_date = attendance_date;
	}
	
	public String getStatus() {
		return status;
	}
	
	public void setStatus(String status) {
		this.status = status;
	}
	
	 public Employee getEmployee() { return employee; }


	    public void setEmployee(Employee employee) {
	        this.employee = employee;
	    }

}
