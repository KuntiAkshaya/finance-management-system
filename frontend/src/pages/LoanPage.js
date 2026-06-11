import React, { useState, useEffect } from "react";

function LoanPage() {
  const [loan, setLoan] = useState({
    amount: "",
    customerId: ""
  });

  const [loans, setLoans] = useState([]);
  const [interestRate, setInterestRate] = useState("");
  const [time, setTime] = useState("");

  const [interestResult, setInterestResult] = useState(null);
  const [emi, setEmi] = useState(null);
  const [searchLoan, setSearchLoan] = useState("");

  useEffect(() => {
    loadLoans();
  }, []);

  const loadLoans = async () => {
    const res = await fetch("http://localhost:8080/loans");
    const data = await res.json();
    setLoans(data);
  };

  const saveLoan = async () => {
    if (!loan.amount) {
      alert("Please enter Loan Amount");
      return;
    }
    if (!loan.status) {
      alert("Please select loan status");
      return;
    }

    const method = loan.id ? "PUT" : "POST";

    const url = loan.id
      ? `http://localhost:8080/loans/${loan.id}`
      : "http://localhost:8080/loans";

    await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(loan)
    });

    await loadLoans();

    setLoan({
  amount: "",
  customerId: "",
  totalPaid: 0,
  remainingAmount: 0
});

    alert(
      loan.id
        ? "Loan Updated Successfully!"
        : "Loan Saved Successfully!"
    );
  };

  const deleteLoan = async (id) => {
    if (!window.confirm("Delete this loan?")) return;

    try {
      await fetch(`http://localhost:8080/loans/${id}`, {
        method: "DELETE"
      });

      await loadLoans();

      alert("Loan deleted successfully!");
    } catch (error) {
      console.error(error);
      alert("Error deleting loan");
    }
  };

  const calculateInterest = () => {
    const principal = parseFloat(loan.amount || 0);
    const rate = parseFloat(interestRate || 0);
    const years = parseFloat(time || 0);

    const interest = (principal * rate * years) / 100;
    const total = principal + interest;

    setInterestResult({ interest, total });
  };

  const calculateEMI = () => {
    const P = parseFloat(loan.amount || 0);
    const R = parseFloat(interestRate || 0) / 12 / 100;
    const N = parseFloat(time || 0) * 12;

    if (P <= 0 || R <= 0 || N <= 0) {
      alert("Please enter valid values");
      return;
    }

    const emiValue =
      (P * R * Math.pow(1 + R, N)) /
      (Math.pow(1 + R, N) - 1);

    setEmi(emiValue.toFixed(2));
  };

  return (
    <div className="container mt-4">

      <h2>{loan.id ? "Edit Loan" : "Add Loan"}</h2>

      <input
        placeholder="Loan Amount"
        className="form-control mb-2"
        value={loan.amount || ""}
        onChange={(e) =>
          setLoan({ ...loan, amount: e.target.value })
        }
      />

      <input
        placeholder="Customer ID"
        className="form-control mb-2"
        value={loan.customerId || ""}
        onChange={(e) =>
          setLoan({ ...loan, customerId: e.target.value })
        }
      />

      <select
        className="form-control mb-2"
        value={loan.status || ""}
        onChange={(e) =>
          setLoan({ ...loan, status: e.target.value })
        }
      >
        <option value="">Select Status</option>
        <option value="Pending">Pending</option>
        <option value="Approved">Approved</option>
        <option value="Closed">Closed</option>
      </select>

      <button
        className="btn btn-success shadow-sm mb-4"
        onClick={saveLoan}
      >
        {loan.id ? "Update Loan" : "Save Loan"}
      </button>

      <hr />

      <h3>Loan Calculator</h3>

      <input
        className="form-control mb-2"
        placeholder="Interest Rate (%)"
        value={interestRate}
        onChange={(e) => setInterestRate(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Time (Years)"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <button
        className="btn btn-warning me-2"
        onClick={calculateInterest}
      >
        Calculate Interest
      </button>

      <button
        className="btn btn-primary"
        onClick={calculateEMI}
      >
        Calculate EMI
      </button>

      {interestResult && (
        <div className="alert alert-info mt-3">
          <h5>
            Interest Amount: ₹{interestResult.interest.toFixed(2)}
          </h5>
          <h5>
            Total Amount: ₹{interestResult.total.toFixed(2)}
          </h5>
        </div>
      )}

      {emi && (
        <div className="alert alert-success mt-3">
          <h5>Monthly EMI: ₹{emi}</h5>
        </div>
      )}

      <hr />

      <h2>Loan Records</h2>

      <input
        className="form-control mb-3"
        placeholder="Search Customer ID..."
        value={searchLoan}
        onChange={(e) => setSearchLoan(e.target.value)}
      />

      {/* ✅ CARD WRAPPER ADDED HERE */}
      <div className="card shadow">
        <div className="card-body">

          <table className="table table-hover table-striped">
            <thead>
  <tr>
    <th>ID</th>
    <th>Customer ID</th>
    <th>Loan Amount</th>
    <th>Total Paid</th>
    <th>Remaining</th>
    <th>Status</th>
    <th>Action</th>
  </tr>
</thead>

            <tbody>
              {loans
                .filter((l) =>
                  String(l.customerId).includes(searchLoan)
                )
                .map((l) => (
                  <tr key={l.id}>
  <td>{l.id}</td>
  <td>{l.customerId}</td>
  <td>₹{l.amount}</td>

  <td className="text-success fw-bold">
    ₹{l.totalPaid || 0}
  </td>

  <td className="text-danger fw-bold">
    ₹{l.remainingAmount || l.amount}
  </td>

  <td>
    <span
      className={
        l.status === "Closed"
          ? "badge bg-success"
          : "badge bg-warning text-dark"
      }
    >
      {l.status}
    </span>
  </td>

                    <td>
                      <span
                        className={
                          l.status === "Approved"
                            ? "badge bg-success"
                            : l.status === "Pending"
                            ? "badge bg-warning text-dark"
                            : "badge bg-danger"
                        }
                      >
                        {l.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2 shadow-sm"
                        onClick={() => setLoan(l)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm shadow-sm"
                        onClick={() => deleteLoan(l.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>

        </div>
      </div>
    </div>
  );
}

export default LoanPage;