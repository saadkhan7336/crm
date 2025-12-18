// import React from "react"; // 👈 add this line

// import { Routes, Route, Navigate } from "react-router-dom";
// import { useAuth } from "./context/AuthContext";
// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import Products from "./pages/Products";
// import Billing from "./pages/Billing";
// import Profit from "./pages/Profit";
// import AdminLayout from "./layouts/AdminLayout";

// const App = () => {
//   const { user } = useAuth();

//   return (
//     <Routes>
//       <Route
//         path="/login"
//         element={!user ? <Login /> : <Navigate to="/" />}
//       />
//       <Route
//         path="/"
//         element={user ? <AdminLayout /> : <Navigate to="/login" />}
//       >
//         <Route index element={<Dashboard />} />
//         <Route path="products" element={<Products />} />
//         <Route path="billing" element={<Billing />} />
//         <Route path="profit" element={<Profit />} />
//       </Route>
//     </Routes>
//   );
// };

// export default App;

import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Billing from "./pages/Billing";
import Profit from "./pages/Profit";
import AdminLayout from "./layouts/AdminLayout";

const App = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
      <Route path="/" element={user ? <AdminLayout /> : <Navigate to="/login" />}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="billing" element={<Billing />} />
        <Route path="profit" element={<Profit />} />
      </Route>
    </Routes>
  );
};

export default App;
