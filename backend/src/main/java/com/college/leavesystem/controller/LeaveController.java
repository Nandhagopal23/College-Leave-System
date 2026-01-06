package com.college.leavesystem.controller;

import com.college.leavesystem.enums.LeaveStatus;
import com.college.leavesystem.model.LeaveRequest;
import com.college.leavesystem.service.LeaveService;
import com.college.leavesystem.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.lang.NonNull;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/leaves")
public class LeaveController {

    @Autowired
    private LeaveService leaveService;

    @Autowired
    private UserRepository userRepository;

    @PostMapping
    public ResponseEntity<LeaveRequest> applyLeave(@RequestBody Map<String, Object> payload) {
        // Parsing payload manually since we need to fetch User object
        // In real app, we use DTOs
        long userId = Long.parseLong(payload.get("userId").toString());
        String type = payload.get("leaveType").toString();
        String startDate = payload.get("startDate").toString();
        String endDate = payload.get("endDate").toString();
        String reason = payload.get("reason").toString();

        LeaveRequest req = new LeaveRequest();
        req.setUser(userRepository.findById(userId).orElseThrow());
        req.setLeaveType(com.college.leavesystem.enums.LeaveType.valueOf(type));
        req.setStartDate(java.time.LocalDate.parse(startDate));
        req.setEndDate(java.time.LocalDate.parse(endDate));
        req.setReason(reason);

        return ResponseEntity.ok(leaveService.applyLeave(req));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<LeaveRequest>> getUserLeaves(@PathVariable Long userId) {
        return ResponseEntity.ok(leaveService.getLeavesByUser(userId));
    }

    @GetMapping
    public ResponseEntity<List<LeaveRequest>> getAllLeaves() {
        return ResponseEntity.ok(leaveService.getAllLeaves());
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<LeaveRequest> updateStatus(@NonNull @PathVariable Long id,
            @RequestBody Map<String, String> payload) {
        String status = payload.get("status");
        return ResponseEntity.ok(leaveService.updateStatus(id, LeaveStatus.valueOf(status)));
    }
}
