package com.example.payroll.entity;

import jakarta.persistence.*;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;

@Entity
@Table(name = "salary")

public class Salary {
	

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "salaryid")
	
	    private Integer salaryId;
	    private Double basicsalary;
	    private Double hra;
	    private Double da;
	    private Double pf;
	    private Double bonus;
	    private Double deductions;
	    private Double netsalary;
	    
	    @ManyToOne
	    @JoinColumn(name = "empid")
	    private Employee employee;
	    
	    public Integer getSalaryId() {
	        return salaryId;
	    }

	    public void setSalaryId(Integer salaryId) {
	        this.salaryId = salaryId;
	    }
	    
	    public Employee getEmployee() { return employee; }


	    public void setEmployee(Employee employee) {
	        this.employee = employee;
	    }


	    public Double getBasicsalary() {
	        return basicsalary;
	    }

	    public void setBasicsalary(Double basicsalary) {
	        this.basicsalary = basicsalary;
	    }

	    public Double getHra() {
	        return hra;
	    }

	    public void setHra(Double hra) {
	        this.hra = hra;
	    }

	    public Double getDa() {
	        return da;
	    }

	    public void setDa(Double da) {
	        this.da = da;
	    }

	    public Double getPf() {
	        return pf;
	    }

	    public void setPf(Double pf) {
	        this.pf = pf;
	    }

	    public Double getBonus() {
	        return bonus;
	    }

	    public void setBonus(Double bonus) {
	        this.bonus = bonus;
	    }

	    public Double getDeductions() {
	        return deductions;
	    }

	    public void setDeductions(Double deductions) {
	        this.deductions = deductions;
	    }

	    public Double getNetsalary() {
	        return netsalary;
	    }

	    public void setNetsalary(Double netsalary) {
	        this.netsalary = netsalary;
	    }
	    
	    

}
