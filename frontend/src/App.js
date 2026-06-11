import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage";
import CustomerPage from "./pages/CustomerPage";
import LoanPage from "./pages/LoanPage";
import Login from "./Login";
import PaymentPage from "./pages/PaymentPage";
import "./styles.css";

function App() {

  const isLoggedIn =
    localStorage.getItem("isLoggedIn") === "true";

  if (!isLoggedIn) {
    return <Login />;
  }

  return (
    <BrowserRouter>

      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
        <div className="container">
          <span className="navbar-brand fw-bold">
              Finance Manager
          </span>

          <a href="/" btn btn-outline-light me-2>
            Dashboard
          </a>

          <a href="/customers" btn btn-outline-light me-2>
            Customers
          </a>

          <a href="/loans" btn btn-outline-light me-2>
            Loans
          </a>
          <a href="/payments" btn btn-outline-light me-2>
            Payments
          </a>

          <button
            className="btn btn-danger"
            onClick={() => {
              localStorage.removeItem("isLoggedIn");
              window.location.reload();
            }}
          >
            Logout
          </button>

        </div>
      </nav>

      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/customers" element={<CustomerPage />} />
        <Route path="/loans" element={<LoanPage />} />
        <Route path="*" element={<Navigate to="/" />} />
        <Route path="/payments" element={<PaymentPage />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;