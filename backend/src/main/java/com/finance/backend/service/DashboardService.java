package com.finance.backend.service;

import com.finance.backend.entity.Loan;
import com.finance.backend.entity.Payment;
import com.finance.backend.repository.LoanRepository;
import com.finance.backend.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.HashMap;
import java.util.Map;

@Service
public class DashboardService {

    @Autowired
    private LoanRepository loanRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    public Map<String, Double> getDashboardData() {

        List<Loan> loans = loanRepository.findAll();
        List<Payment> payments = paymentRepository.findAll();

        double totalLent = 0;
        double totalExpected = 0;
        double totalCollected = 0;

        for (Loan loan : loans) {
    totalLent += loan.getAmount();
    totalExpected += loan.getAmount();
    }

        for (Payment payment : payments) {
            totalCollected += payment.getPaidAmount();
        }

        double pendingAmount = totalExpected - totalCollected;
        double profit = totalExpected - totalLent;

        Map<String, Double> dashboard = new HashMap<>();

        dashboard.put("Total Lent", totalLent);
        dashboard.put("Total Collected", totalCollected);
        dashboard.put("Pending Amount", pendingAmount);
        dashboard.put("Profit", profit);

        return dashboard;
    }
}