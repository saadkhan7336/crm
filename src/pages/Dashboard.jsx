// import React, { useState } from "react";
// import { ShoppingBag, DollarSign, BarChart3, AlertTriangle } from "lucide-react";

// const Dashboard = () => {
//   // Demo data for now — later we’ll pull from billing & product data
//   const [summary, setSummary] = useState({
//     totalSales: 34000,
//     totalProfit: 7200,
//     totalProducts: 12,
//     lowStock: 3,
//   });

//   const cards = [
//     {
//       title: "Total Sales",
//       value: `₨ ${summary.totalSales.toLocaleString()}`,
//       icon: <ShoppingBag size={28} className="text-blue-600" />,
//       bg: "bg-blue-100",
//     },
//     {
//       title: "Total Profit",
//       value: `₨ ${summary.totalProfit.toLocaleString()}`,
//       icon: <DollarSign size={28} className="text-green-600" />,
//       bg: "bg-green-100",
//     },
//     {
//       title: "Total Products",
//       value: summary.totalProducts,
//       icon: <BarChart3 size={28} className="text-purple-600" />,
//       bg: "bg-purple-100",
//     },
//     {
//       title: "Low Stock",
//       value: summary.lowStock,
//       icon: <AlertTriangle size={28} className="text-red-600" />,
//       bg: "bg-red-100",
//     },
//   ];

//   return (
//     <div className="p-6">
//       <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard Overview</h1>

//       {/* Summary Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         {cards.map((card, index) => (
//           <div
//             key={index}
//             className={`${card.bg} p-5 rounded-xl shadow-md flex items-center justify-between`}
//           >
//             <div>
//               <h2 className="text-gray-700 text-sm font-semibold">{card.title}</h2>
//               <p className="text-2xl font-bold text-gray-800">{card.value}</p>
//             </div>
//             {card.icon}
//           </div>
//         ))}
//       </div>

//       {/* Placeholder for charts or tables */}
//       <div className="mt-10 bg-white p-6 rounded-xl shadow-md text-gray-600">
//         <h2 className="text-xl font-semibold mb-3">Sales Summary (Coming Soon)</h2>
//         <p>
//           Here you’ll see sales and profit charts once data is connected from Billing
//           and Products sections.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

// import React, { useEffect, useState } from "react";
// import { ShoppingBag, DollarSign, BarChart3, AlertTriangle } from "lucide-react";
// import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
// import { db } from "../firebase/config";

// const Card = ({ title, value, icon, bg = "bg-white" }) => (
//   <div className={`${bg} p-5 rounded-2xl shadow-sm flex items-center justify-between`}>
//     <div>
//       <div className="text-sm text-gray-500">{title}</div>
//       <div className="text-2xl font-bold text-gray-800">{value}</div>
//     </div>
//     <div>{icon}</div>
//   </div>
// );

// const Dashboard = () => {
//   const [productsCount, setProductsCount] = useState(0);
//   const [lowStockCount, setLowStockCount] = useState(0);
//   const [salesSummary, setSalesSummary] = useState({ totalSales: 0, totalProfit: 0 });
//   const [recentSales, setRecentSales] = useState([]);
//   const productsRef = collection(db, "products");
//   const salesRef = collection(db, "sales");

//   useEffect(() => {
//     const qP = query(productsRef, orderBy("name", "asc"));
//     const unsubP = onSnapshot(qP, (snap) => {
//       const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
//       setProductsCount(items.length);
//       setLowStockCount(items.filter(it => Number(it.stock || 0) <= 5).length);
//     });

//     const qS = query(salesRef, orderBy("createdAt", "desc"));
//     const unsubS = onSnapshot(qS, (snap) => {
//       const arr = snap.docs.map(d => ({ id: d.id, ...d.data() }));
//       const totalSale = arr.reduce((s, r) => s + (r.totalSale || 0), 0);
//       const totalProfit = arr.reduce((s, r) => s + (r.totalProfit || 0), 0);
//       setSalesSummary({ totalSales: totalSale, totalProfit });
//       setRecentSales(arr.slice(0, 6));
//     });

//     return () => {
//       unsubP();
//       unsubS();
//     };
//   }, []);

//   const cards = [
//     {
//       title: "Total Sales",
//       value: `₨ ${salesSummary.totalSales.toLocaleString()}`,
//       icon: <ShoppingBag size={28} className="text-blue-600" />,
//       bg: "bg-blue-50",
//     },
//     {
//       title: "Total Profit",
//       value: `₨ ${salesSummary.totalProfit.toLocaleString()}`,
//       icon: <DollarSign size={28} className="text-green-600" />,
//       bg: "bg-green-50",
//     },
//     {
//       title: "Total Products",
//       value: productsCount,
//       icon: <BarChart3 size={28} className="text-purple-600" />,
//       bg: "bg-purple-50",
//     },
//     {
//       title: "Low Stock",
//       value: lowStockCount,
//       icon: <AlertTriangle size={28} className="text-red-600" />,
//       bg: "bg-red-50",
//     },
//   ];

//   return (
//     <div>
//       <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
//         {cards.map((c, i) => (
//           <Card key={i} {...c} />
//         ))}
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm">
//           <h2 className="text-lg font-semibold mb-3">Recent Sales</h2>
//           {recentSales.length === 0 ? (
//             <div className="text-center text-gray-400 py-10">No sales yet</div>
//           ) : (
//             <ul className="space-y-3">
//               {recentSales.map((r) => (
//                 <li key={r.id} className="flex items-center justify-between border p-3 rounded">
//                   <div>
//                     <div className="text-sm text-gray-600">{r.items?.length} items</div>
//                     <div className="font-medium">₨ { (r.totalSale || 0).toLocaleString() }</div>
//                   </div>
//                   <div className="text-sm text-gray-500">
//                     {r.createdAt?.toDate ? r.createdAt.toDate().toLocaleString() : ""}
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow-sm">
//           <h2 className="text-lg font-semibold mb-3">Quick Stats</h2>
//           <div className="space-y-3 text-sm text-gray-700">
//             <div className="flex justify-between">
//               <span>Monthly projection</span>
//               <strong>—</strong>
//             </div>
//             <div className="flex justify-between">
//               <span>Best selling product</span>
//               <strong>—</strong>
//             </div>
//             <div className="flex justify-between">
//               <span>Low stock alerts</span>
//               <strong>{lowStockCount}</strong>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { ShoppingBag, DollarSign, BarChart3, AlertTriangle } from "lucide-react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../firebase/config";

const Card = ({ title, value, icon, bg = "bg-white" }) => (
  <div className={`${bg} p-5 rounded-2xl shadow-sm flex items-center justify-between`}>
    <div>
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-2xl font-bold text-gray-800">{value}</div>
    </div>
    <div>{icon}</div>
  </div>
);

const Dashboard = () => {
  const [productsCount, setProductsCount] = useState(0);
  const [lowStockCount, setLowStockCount] = useState(0);
  const [salesSummary, setSalesSummary] = useState({ totalSales: 0, totalProfit: 0 });
  const [sales, setSales] = useState([]);
  const [showAllSales, setShowAllSales] = useState(false);

  const productsRef = collection(db, "products");
  const salesRef = collection(db, "sales");

  useEffect(() => {
    const qP = query(productsRef, orderBy("name", "asc"));
    const unsubP = onSnapshot(qP, (snap) => {
      const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setProductsCount(items.length);
      setLowStockCount(items.filter(it => Number(it.stock || 0) <= 5).length);
    });

    const qS = query(salesRef, orderBy("createdAt", "desc"));
    const unsubS = onSnapshot(qS, (snap) => {
      const arr = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      const totalSale = arr.reduce((s, r) => s + (r.totalSale || 0), 0);
      const totalProfit = arr.reduce((s, r) => s + (r.totalProfit || 0), 0);
      setSalesSummary({ totalSales: totalSale, totalProfit });
      setSales(arr);
    });

    return () => {
      unsubP();
      unsubS();
    };
  }, []);

  const recent = sales.slice(0, 6);

  const cards = [
    {
      title: "Total Sales",
      value: `₨ ${salesSummary.totalSales.toLocaleString()}`,
      icon: <ShoppingBag size={28} className="text-blue-600" />,
      bg: "bg-blue-50",
    },
    {
      title: "Total Profit",
      value: `₨ ${salesSummary.totalProfit.toLocaleString()}`,
      icon: <DollarSign size={28} className="text-green-600" />,
      bg: "bg-green-50",
    },
    {
      title: "Total Products",
      value: productsCount,
      icon: <BarChart3 size={28} className="text-purple-600" />,
      bg: "bg-purple-50",
    },
    {
      title: "Low Stock",
      value: lowStockCount,
      icon: <AlertTriangle size={28} className="text-red-600" />,
      bg: "bg-red-50",
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {cards.map((c, i) => (
          <Card key={i} {...c} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Sales</h2>
            <button onClick={() => setShowAllSales(!showAllSales)} className="px-3 py-1 rounded border">
              {showAllSales ? "Hide All Sales" : "Show All Sales"}
            </button>
          </div>

          {!showAllSales ? (
            <div className="text-gray-500 py-8 text-center">Click "Show All Sales" to view all records.</div>
          ) : (
            <ul className="space-y-3">
              {sales.length === 0 ? (
                <div className="text-center text-gray-400 py-10">No sales yet</div>
              ) : (
                sales.map((r) => (
                  <li key={r.id} className="flex items-center justify-between border p-3 rounded">
                    <div>
                      <div className="text-sm text-gray-600">{r.items?.length} items</div>
                      <div className="font-medium">₨ { (r.totalSale || 0).toLocaleString() }</div>
                    </div>
                    <div className="text-sm text-gray-500">{r.createdAt?.toDate ? r.createdAt.toDate().toLocaleString() : ""}</div>
                  </li>
                ))
              )}
            </ul>
          )}
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-lg font-semibold mb-3">Quick Stats</h2>
          <div className="space-y-3 text-sm text-gray-700">
            <div className="flex justify-between">
              <span>Monthly projection</span>
              <strong>—</strong>
            </div>
            <div className="flex justify-between">
              <span>Best selling product</span>
              <strong>—</strong>
            </div>
            <div className="flex justify-between">
              <span>Low stock alerts</span>
              <strong>{lowStockCount}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
