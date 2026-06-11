package com.finance.backend.controller;

import com.finance.backend.entity.Loan;
import com.finance.backend.service.LoanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/loans")
public class LoanController {

    @Autowired
    private LoanService service;

    @PostMapping
    public Loan saveLoan(@RequestBody Loan loan) {
        return service.saveLoan(loan);
    }

    @GetMapping
    public List<Loan> getAllLoans() {
        return service.getAllLoans();
    }
    @PutMapping("/{id}")
public Loan updateLoan(
        @PathVariable Long id,
        @RequestBody Loan loan) {

    loan.setId(id);
    return service.saveLoan(loan);
}
@GetMapping("/totalAmount")
public Double getTotalLoanAmount() {
    return service.getTotalLoanAmount();
}

@GetMapping("/averageAmount")
public Double getAverageLoanAmount() {
    return service.getAverageLoanAmount();
}
@DeleteMapping("/{id}")
public void deleteLoan(@PathVariable Long id) {
    service.deleteLoan(id);
}
}