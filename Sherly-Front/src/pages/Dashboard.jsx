import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl">Welcome, {user?.name}</h1>
        <div>
          <Link to="/customers" className="mr-4 p-2 rounded bg-blue-700">
            Customers
          </Link>
          <button onClick={logout} className="p-2 bg-gray-200 rounded">
            Logout
          </button>
        </div>
      </div>
      <div className="bg-white p-6 rounded shadow">
        <p>
          This is your CRM dashboard. Use the Customers page to create, read,
          update and delete customers.
        </p>
      </div>
    </div>
  );
}
