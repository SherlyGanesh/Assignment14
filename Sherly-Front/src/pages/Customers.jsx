import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [error, setError] = useState("");

  const fetchCustomers = async () => {
    try {
      const { data } = await api.get("/customers");
      setCustomers(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch customers");
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this customer?")) return;
    try {
      await api.delete(`/customers/${id}`);
      setCustomers((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => window.history.back()}
            className="p-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Back
          </button>
          <h2 className="text-xl">Customers</h2>
        </div>

        <Link
          to="/customers/new"
          className="p-2 bg-blue-600 text-white rounded"
        >
          New Customer
        </Link>
      </div>

      {error && <div className="text-red-600 mb-2">{error}</div>}

      <div className="grid gap-4">
        {customers.length === 0 && (
          <div className="bg-white p-4 rounded shadow">No customers yet.</div>
        )}
        {customers.map((c) => (
          <div
            key={c._id}
            className="bg-white p-4 rounded shadow flex justify-between items-center"
          >
            <div>
              <div className="font-semibold">{c.name}</div>
              <div className="text-sm">
                {c.company} • {c.email}
              </div>
            </div>
            <div className="space-x-2">
              <Link
                to={`/customers/new?edit=${c._id}`}
                state={{ customer: c }}
                className="p-2 bg-yellow-200 rounded"
              >
                Edit
              </Link>
              <button
                onClick={() => handleDelete(c._id)}
                className="p-2 bg-red-200 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
