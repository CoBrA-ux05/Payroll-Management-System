package com.example.payroll.entity;

import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "LeaveApplication")

public class Leave {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "LeaveID")
	
	private Integer LeaveID;
	private String LeaveType;
	private LocalDate FromDate;
	private LocalDate ToDate;
	private String Reason;
	private LocalDate ApplyDate;
	private String Status;
	
	 @ManyToOne
	    @JoinColumn(name = "EmpID")
	    private Employee employee;
	 
	 public Integer getLeaveId() {
		 return LeaveID;
	 }
	 public void setLeaveId(Integer LeaveID) {
		 this.LeaveID = LeaveID;
	 }
	 
	 public String getLeavetype() {
		 return LeaveType;
	 }
	 
	 public void setLeavetype(String LeaveType) {
		 this.LeaveType = LeaveType;
	 }
	 
	 public LocalDate getFromdate() {
		 return FromDate;
	 }
	 
	 public void setFromdate(LocalDate FromDate) {
		 this.FromDate = FromDate;
	 }
	 
	 public LocalDate getTodate() {
		 return ToDate;
	 }
	 
	 public void setTodate(LocalDate ToDate) {
		 this.ToDate = ToDate;
	 }
	 
	 public String getreason() {
		 return Reason;
	 }
	 
	 public void setreason(String Reason) {
		 this.Reason = Reason;
	 }
	 
	 public LocalDate getApplydate() {
		 return ApplyDate;
	 }
	 
	 public void setApplydate(LocalDate ApplyDate) {
		 this.ApplyDate = ApplyDate;
	 }
	 public String getstatus() {
			return Status;
		}
		
		public void setstatus(String Status) {
			this.Status = Status;
		}
		
		public Employee getEmployee() { return employee; }


	    public void setEmployee(Employee employee) {
	        this.employee = employee;
	    }
}
