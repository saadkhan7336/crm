import React from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full max-w-lg">
          <div className="relative flex-1">
            <input
              placeholder="Search products or sales..."
              className="w-full border rounded-lg py-2 px-3 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  // small client-side behavior: navigate to products page and let user search there
                  navigate("/products");
                }
              }}
            />
            <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">Welcome, <span className="font-medium">{user?.email?.split('@')?.[0] ?? "Admin"}</span></div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold">
            {user?.email ? user.email[0].toUpperCase() : "A"}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
