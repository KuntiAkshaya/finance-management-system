package com.finance.backend.service;

import com.finance.backend.entity.Payment;
import com.finance.backend.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.finance.backend.entity.Loan;
import com.finance.backend.repository.LoanRepository;
import java.util.Optional;

import java.util.List;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository repository;
    @Autowired
    private LoanRepository loanRepository;

    public Payment savePayment(Payment payment) {

    Optional<Loan> optionalLoan =
            loanRepository.findById(payment.getLoanId());

    if (optionalLoan.isEmpty()) {
        throw new RuntimeException("Loan not found");
    }

    Loan loan = optionalLoan.get();
    Double oldPaid = loan.getTotalPaid();

    if (oldPaid == null) {
        oldPaid = 0.0;
    }
    Double newPaid = oldPaid + payment.getPaidAmount();
    loan.setTotalPaid(newPaid);

    Double remaining =
            loan.getAmount() - newPaid;

    loan.setRemainingAmount(remaining);
    if (remaining <= 0) {
        loan.setStatus("Closed");
    } else {
        loan.setStatus("Pending");
    }
    loanRepository.save(loan);
    payment.setRemainingAmount(remaining);
    return repository.save(payment);
}

    public List<Payment> getAllPayments() {
        return repository.findAll();
    }
}