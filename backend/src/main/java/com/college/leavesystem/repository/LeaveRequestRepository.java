package com.college.leavesystem.repository;

import com.college.leavesystem.model.LeaveRequest;
import com.college.leavesystem.enums.LeaveStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LeaveRequestRepository extends JpaRepository<LeaveRequest, Long> {
    List<LeaveRequest> findByUserId(Long userId);
    List<LeaveRequest> findByStatus(LeaveStatus status);
}
