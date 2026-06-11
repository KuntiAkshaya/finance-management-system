package com.finance.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Data
@Table(name = "loans")
public class Loan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double amount;
    @ManyToOne
@JoinColumn(name = "customer_id")
@JsonIgnoreProperties("loans")
private Customer customer;

    private String status;

    private Double remainingAmount;

    private Double totalPaid;
}