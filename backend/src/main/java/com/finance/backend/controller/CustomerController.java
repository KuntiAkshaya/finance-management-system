package com.finance.backend.controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import com.finance.backend.service.LoanService;
import com.finance.backend.entity.Customer;
import com.finance.backend.service.CustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/customers")
public class CustomerController {

    @Autowired
    private CustomerService service;
    @Autowired
    private LoanService loanService;

    @PostMapping
    public Customer addCustomer(@RequestBody Customer customer) {
        return service.saveCustomer(customer);
    }
    @GetMapping
    public List<Customer> getAllCustomers() {
        return service.getAllCustomers();
}
   @DeleteMapping("/{id}")
public void deleteCustomer(@PathVariable Long id) {

    Customer customer = new Customer();
    customer.setId(id);
    service.deleteCustomer(id);
}
    @PutMapping("/{id}")
public Customer updateCustomer(
        @PathVariable Long id,
        @RequestBody Customer customer) {

    customer.setId(id);
    return service.saveCustomer(customer);
}
}
