package com.finance.backend.repository;

import com.finance.backend.entity.Loan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;


public interface LoanRepository extends JpaRepository<Loan, Long> {
    @Query("SELECT SUM(l.amount) FROM Loan l")
Double getTotalLoanAmount();

@Query("SELECT AVG(l.amount) FROM Loan l")
Double getAverageLoanAmount();

}