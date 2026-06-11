package com.finance.backend.service;

import com.finance.backend.entity.Customer;
import com.finance.backend.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository repository;

    public Customer saveCustomer(Customer customer) {
        return repository.save(customer);
    }
    public List<Customer> getAllCustomers() {
    return repository.findAll();
}
    public void deleteCustomer(Long id) {
        repository.deleteById(id);
}
}