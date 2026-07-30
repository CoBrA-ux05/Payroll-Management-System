package com.example.payroll.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.payroll.entity.Attendance;

public interface AttendanceRepository 
		extends JpaRepository<Attendance, Integer>{

}
