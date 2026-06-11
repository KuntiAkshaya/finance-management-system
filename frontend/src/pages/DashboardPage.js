import React, { useState, useEffect } from "react";

function DashboardPage() {
  const [customers, setCustomers] = useState([]);
  const [loans, setLoans] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [averageAmount, setAverageAmount] = useState(0);

  useEffect(() => {
    fetch("http://localhost:8080/customers")
      .then(res => res.json())
      .then(data => setCustomers(data))
      .catch(err => console.log(err));

    fetch("http://localhost:8080/loans")
      .then(res => res.json())
      .then(data => setLoans(data))
      .catch(err => console.log(err));
    fetch("http://localhost:8080/loans/totalAmount")
      .then(res => res.json())
      .then(data => setTotalAmount(data || 0));

    fetch("http://localhost:8080/loans/averageAmount")
      .then(res => res.json())
      .then(data => setAverageAmount(data || 0));
  }, []);

  const totalLoanAmount = loans.reduce(
    (sum, loan) => sum + Number(loan.amount || 0),
    0
  );

  const averageLoanAmount =
    loans.length > 0
      ? (totalLoanAmount / loans.length).toFixed(2)
      : 0;
      const approvedLoans = loans.filter(
  (loan) => loan.status === "Approved"
).length;

const pendingLoans = loans.filter(
  (loan) => loan.status === "Pending"
).length;

const closedLoans = loans.filter(
  (loan) => loan.status === "Closed"
).length;
  return (
    <div className="container mt-4">

      <h1 className="fw-bold mb-1">
  Finance Management System
</h1>

<p className="text-muted">
  Manage customers, loans and payments
</p>

      <div className="row">

        <div className="col-md-3 mb-3">
          <div className="card border-0 shadow-lg h-100">
            <h6 className="text-muted">Total Customers</h6>
            <h2>{customers.length}</h2>
            <h5>Total Customers</h5>
            <h2>{customers.length}</h2>
          </div>
        </div>


        <div className="col-md-3 mb-3">
         <div
  className="card border-0 shadow-lg p-3"
  style={{
    borderRadius: "20px",
    background:
      "linear-gradient(135deg,#4e73df,#224abe)",
    color: "white"
  }}
>
            <h5>Total Loans</h5>
            <h2>{loans.length}</h2>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card bg-warning text-dark p-3 shadow">
            <h5>Total Loan Amount</h5>
            <h2>₹{totalLoanAmount}</h2>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div
  className="card border-0 shadow-lg p-3"
  style={{
    borderRadius: "20px",
    background:
      "linear-gradient(135deg,#e74a3b,#be2617)",
    color: "white"
  }}
>
            <h5>Average Loan</h5>
            <h2>₹{averageLoanAmount}</h2>
          </div>
        </div>
        <div className="col-md-3 mb-3">
    <div
  className="card border-0 shadow-lg p-3"
  style={{
    borderRadius: "20px",
    background:
      "linear-gradient(135deg,#1cc88a,#13855c)",
    color: "white"
  }}
>
    <h5>Approved Loans</h5>
    <h2>{approvedLoans}</h2>
  </div>
</div>

<div className="col-md-3 mb-3">
  <div
  className="card border-0 shadow-lg p-3"
  style={{
    borderRadius: "20px",
    background:
      "linear-gradient(135deg,#f6c23e,#dda20a)",
    color: "white"
  }}
>
    <h5>Pending Loans</h5>
    <h2>{pendingLoans}</h2>
  </div>
</div>

<div className="col-md-3 mb-3">
  <div
  className="card border-0 shadow-lg p-3"
  style={{
    borderRadius: "20px",
    background:
      "linear-gradient(135deg,#e74a3b,#be2617)",
    color: "white"
  }}
>
    <h5>Closed Loans</h5>
    <h2>{closedLoans}</h2>
  </div>
</div>

      </div>
      <div className="alert alert-info mt-4 shadow">
  <h5>System Summary</h5>

  <p>
    Total Customers: {customers.length}
    <br />
    Total Loans: {loans.length}
    <br />
    Total Loan Amount: ₹{totalLoanAmount}
  </p>
</div>

      <div className="card mt-4 shadow">
        <div className="card-body">
          <h4>Recent Loans</h4>

          <table className="table table-striped">
            <thead>
              <tr>
                <th>ID</th>
                <th>Amount</th>
              </tr>
            </thead>

            <tbody>
              {loans.slice(-5).reverse().map(loan => (
                <tr key={loan.id}>
                  <td>{loan.id}</td>
                  <td>₹{loan.amount}</td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>

    </div>
  );
}

export default DashboardPage;