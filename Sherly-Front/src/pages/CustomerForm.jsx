import React, { useState } from "react";
import api from "../api/axios";
import { useNavigate, useLocation } from "react-router-dom";

export default function CustomerForm() {
  const loc = useLocation();
  const nav = useNavigate();
  const editingCustomer = loc.state?.customer || null;

  const [form, setForm] = useState({
    name: editingCustomer?.name || "",
    company: editingCustomer?.company || "",
    email: editingCustomer?.email || "",
    phone: editingCustomer?.phone || "",
    notes: editingCustomer?.notes || "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (editingCustomer) {
        await api.put(`/customers/${editingCustomer._id}`, form);
      } else {
        await api.post("/customers", form);
      }
      nav("/customers");
    } catch (err) {
      setError(err.response?.data?.message || "Save failed");
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
      {/* Back Button */}
      <button
        onClick={() => window.history.back()}
        className="p-2 mb-4 bg-gray-300 rounded hover:bg-gray-400"
      >
        Back
      </button>

      <h2 className="text-2xl mb-4">
        {editingCustomer ? "Edit Customer" : "New Customer"}
      </h2>

      {error && <div className="text-red-600 mb-2">{error}</div>}

      <form onSubmit={submit} className="space-y-3">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          className="w-full p-2 border rounded"
        />
        <input
          name="company"
          value={form.company}
          onChange={handleChange}
          placeholder="Company"
          className="w-full p-2 border rounded"
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full p-2 border rounded"
        />
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="w-full p-2 border rounded"
        />
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          placeholder="Notes"
          className="w-full p-2 border rounded"
        ></textarea>

        <div className="flex gap-2">
          <button type="submit" className="p-2 bg-blue-600 text-white rounded">
            Save
          </button>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="p-2 bg-gray-200 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
