// import { Link, Outlet, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import React from "react";

// const AdminLayout = () => {
//   const { logout } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   return (
//     <div className="flex h-screen bg-gray-100">
//       <aside className="w-64 bg-white shadow-md p-4 flex flex-col">
//         <h2 className="text-2xl font-bold mb-6">CRM</h2>
//         <nav className="space-y-2 flex-1">
//           <Link to="/" className="block p-2 rounded hover:bg-gray-200">Dashboard</Link>
//           <Link to="/products" className="block p-2 rounded hover:bg-gray-200">Products</Link>
//           <Link to="/billing" className="block p-2 rounded hover:bg-gray-200">Billing</Link>
//           <Link to="/profit" className="block p-2 rounded hover:bg-gray-200">Profit</Link>
//         </nav>
//         <button onClick={handleLogout} className="bg-red-500 text-white p-2 rounded">
//           Logout
//         </button>
//       </aside>
//       <main className="flex-1 p-6 overflow-y-auto">
//         <Outlet />
//       </main>
//     </div>
//   );
// };

// export default AdminLayout;


import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Header from "../components/Header";

const navItems = [
  { to: "/", label: "Dashboard" },
  { to: "/products", label: "Products" },
  { to: "/billing", label: "Billing" },
  { to: "/profit", label: "Profit" },
];

const AdminLayout = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      <aside className="w-72 bg-white border-r shadow-sm">
        <div className="p-6 flex items-center gap-3 border-b">
          <div className="bg-blue-600 text-white rounded-lg w-10 h-10 flex items-center justify-center font-bold text-lg">
            H
          </div>
          <div>
            <div className="text-lg font-semibold">Hardware CRM</div>
            <div className="text-sm text-gray-500">Manage sales & stock</div>
          </div>
        </div>

        <nav className="p-4">
          {navItems.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === "/"}
              className={({ isActive }) =>
                `block px-4 py-2 rounded-md mb-1 text-sm font-medium ${
                  isActive ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto p-4">
          <div className="text-xs text-gray-500 mb-2">Signed in as</div>
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-medium">{user?.email ?? "Admin"}</div>
              <div className="text-xs text-gray-500">Administrator</div>
            </div>
            <button
              onClick={handleLogout}
              className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <Header />
        <main className="p-6 flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
