import React, { useState, useEffect } from "react";

function PaymentPage() {
  const [loanId, setLoanId] = useState("");
  const [paidAmount, setPaidAmount] = useState("");

  const [payments, setPayments] = useState([]);
const totalCollected = payments.reduce(
  (sum, payment) => sum + Number(payment.paidAmount || 0),
  0
);

const pendingPayments = payments.filter(
  (payment) => payment.remainingAmount > 0
).length;

const completedPayments = payments.filter(
  (payment) => payment.remainingAmount <= 0
).length;
  const [searchLoan, setSearchLoan] = useState("");

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {
    const res = await fetch("http://localhost:8080/payments");
    const data = await res.json();
    setPayments(data);
  };

  const savePayment = async () => {
    const paymentData = {
  loanId: parseInt(loanId),
  paidAmount: parseFloat(paidAmount),
  paymentDate: new Date().toISOString().split("T")[0]
};
const totalCollected = payments.reduce(
  (sum, p) => sum + Number(p.paidAmount || 0),
  0
);

const pendingPayments = payments.filter(
  (p) => p.remainingAmount > 0
).length;

const completedPayments = payments.filter(
  (p) => p.remainingAmount === 0
).length;

    try {
      const response = await fetch("http://localhost:8080/payments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(paymentData)
      });

      if (!response.ok) {
        throw new Error("Failed to save payment");
      }

      await loadPayments();

      setLoanId("");
      setPaidAmount("");

      alert("Payment Added Successfully");
    } catch (error) {
      console.error(error);
      alert("Error saving payment");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Payment Management</h2>

<div className="row">

<div className="col-md-4 mb-3">
<div className="card bg-success text-white p-3 shadow">
<h5>Total Collected</h5>
<h3>₹{totalCollected}</h3>
</div>
</div>

<div className="col-md-4 mb-3">
<div className="card bg-warning text-dark p-3 shadow">
<h5>Pending Payments</h5>
<h3>{pendingPayments}</h3>
</div>
</div>

<div className="col-md-4 mb-3">
<div className="card bg-primary text-white p-3 shadow">
<h5>Completed Payments</h5>
<h3>{completedPayments}</h3>
</div>
</div>

</div>
      <h2>Payment Management</h2>

      <input
        className="form-control mb-2"
        placeholder="Loan ID"
        value={loanId}
        onChange={(e) => setLoanId(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Paid Amount"
        value={paidAmount}
        onChange={(e) => setPaidAmount(e.target.value)}
      />

      <button
        className="btn btn-success mb-4"
        onClick={savePayment}
      >
        Add Payment
      </button>

      <h3>Payment History</h3>
      <input
 className="form-control mb-3"
 placeholder="Search by Loan ID..."
 value={searchLoan}
 onChange={(e) => setSearchLoan(e.target.value)}
/>

      <table className="table table-hover table-striped">
        <thead className="table-dark">
  <tr>
    <th>ID</th>
    <th>Loan ID</th>
    <th>Paid Amount</th>
    <th>Remaining Amount</th>
    <th>Status</th>
    <th>Payment Date</th>
  </tr>
</thead>

        <tbody>
  {payments
    .filter((p) =>
      String(p.loan?.id).includes(searchLoan)
    )
    .map((p) => (
      <tr key={p.id}>
        <td>{p.id}</td>

        <td>
          <span className="badge bg-dark">
            #{p.loan?.id}
          </span>
        </td>

        <td className="text-success">
          ₹{p.paidAmount}
        </td>

        <td>
          <span
            className={
              p.remainingAmount > 0
                ? "badge bg-danger"
                : "badge bg-success"
            }
          >
            ₹{p.remainingAmount}
          </span>
        </td>

        <td>{p.paymentDate}</td>

        <td>
          {p.remainingAmount > 0 ? (
            <span className="badge bg-warning text-dark">
              Pending
            </span>
          ) : (
            <span className="badge bg-success">
              Completed
            </span>
          )}
        </td>
      </tr>
    ))}
</tbody>
      </table>
    </div>
  );
}

export default PaymentPage;