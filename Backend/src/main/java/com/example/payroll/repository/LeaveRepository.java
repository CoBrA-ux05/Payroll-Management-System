package com.example.payroll.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.payroll.entity.Leave;


public interface LeaveRepository 
extends JpaRepository<Leave, Integer>{

}
