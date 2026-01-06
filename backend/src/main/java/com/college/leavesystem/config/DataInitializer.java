package com.college.leavesystem.config;

import com.college.leavesystem.enums.Role;
import com.college.leavesystem.model.User;
import com.college.leavesystem.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(UserRepository userRepository) {
        return args -> {
            if (userRepository.count() == 0) {
                User student = new User();
                student.setName("Nandha Student");
                student.setEmail("student@college.edu");
                student.setPassword("password");
                student.setRole(Role.STUDENT);
                student.setDepartment("CSE");
                student.setYear(3);
                userRepository.save(student);

                User faculty = new User();
                faculty.setName("Prof. Smith");
                faculty.setEmail("faculty@college.edu");
                faculty.setPassword("password");
                faculty.setRole(Role.FACULTY);
                faculty.setDepartment("CSE");
                userRepository.save(faculty);
                
                System.out.println("Database initialized with test users.");
            }
        };
    }
}
