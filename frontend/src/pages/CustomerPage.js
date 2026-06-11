import React, { useState, useEffect } from "react";

function CustomerPage() {
  const [customer, setCustomer] = useState({});
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    const res = await fetch("http://localhost:8080/customers");
    const data = await res.json();
    setCustomers(data);
  };
  const deleteCustomer = async (id) => {
    if (!window.confirm("Delete this customer?")) {
  return;
}
  try {
    const response = await fetch(
      `http://localhost:8080/customers/${id}`,
      {
        method: "DELETE"
      }
    );

    if (!response.ok) {
      throw new Error("Delete failed");
    }

    await loadCustomers();

    alert("Customer deleted successfully!");
  } catch (error) {
    console.error(error);
    alert("Error deleting customer");
  }
};

  

  const saveCustomer = async () => {
    const method = customer.id ? "PUT" : "POST";

    const url = customer.id
      ? `http://localhost:8080/customers/${customer.id}`
      : "http://localhost:8080/customers";

    await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(customer)
    });

    await loadCustomers();

    setCustomer({});

    alert(
      customer.id
        ? "Customer updated successfully!"
        : "Customer saved successfully!"
    );
  };

  const editCustomer = (cust) => {
    setCustomer(cust);
  };

  return (
    <div className="container mt-4">

      <h2>{customer.id ? "Edit Customer" : "Add Customer"}</h2>

      <input
        placeholder="Name"
        className="form-control mb-2"
        value={customer.name || ""}
        onChange={(e) =>
          setCustomer({
            ...customer,
            name: e.target.value
          })
        }
      />

      <input
  placeholder="Phone"
  className="form-control mb-2"
  value={customer.phone || ""}
  onChange={(e) =>
    setCustomer({
      ...customer,
      phone: e.target.value
    })
  }
/>

<input
  placeholder="Aadhaar Number"
  className="form-control mb-2"
  value={customer.aadhaarNumber || ""}
  onChange={(e) =>
    setCustomer({
      ...customer,
      aadhaarNumber: e.target.value
    })
  }
/>

<input
  placeholder="Address"
  className="form-control mb-2"
  value={customer.address || ""}
  onChange={(e) =>
    setCustomer({
      ...customer,
      address: e.target.value
    })
  }
/>

      <button
        className="btn btn-primary shadow-sm"
        onClick={saveCustomer}
      >
        {customer.id ? "Update Customer" : "Save Customer"}
      </button>

      <h2 className="mt-4">Customers</h2>

      <input
        className="form-control mb-3"
        placeholder="Search customers..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="card shadow">
  <div className="card-body"></div>

      <table className="table table-hover table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Aadhaar</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>


        <tbody>
          {customers
            .filter(
  (c) =>
    c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.phone?.includes(search) ||
    c.aadhaarNumber?.includes(search)
)
            .map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.name}</td>
                <td>{c.phone}</td>
                <td>{c.aadhaarNumber}</td>
                <td>{c.address}</td>

                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => editCustomer(c)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteCustomer(c.id)}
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
  );
}

export default CustomerPage;