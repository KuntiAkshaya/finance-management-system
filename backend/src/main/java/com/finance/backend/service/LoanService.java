package com.finance.backend.service;

import com.finance.backend.entity.Customer;
import com.finance.backend.entity.Loan;
import com.finance.backend.repository.LoanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LoanService {

    @Autowired
    private LoanRepository repository;

    public Loan saveLoan(Loan loan) {

    
    if (loan.getId() == null) {
        loan.setTotalPaid(0.0);
        loan.setRemainingAmount(loan.getAmount());
    }

    return repository.save(loan);
}

    public List<Loan> getAllLoans() {
        return repository.findAll();
    }
    public Double getTotalLoanAmount() {
        return repository.getTotalLoanAmount();
}

    public Double getAverageLoanAmount() {
        return repository.getAverageLoanAmount();
}
    public void deleteLoan(Long id) {
        repository.deleteById(id);
}

}