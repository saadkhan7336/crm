// src/pages/Profit.jsx
import React, { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../firebase/config";
import { Trash2 } from "lucide-react";
import { deleteDoc, doc } from "firebase/firestore";

// CHANGE THIS PIN to whatever you want before handing over to employee
const PROFIT_PIN = "2468"; // <<-- change to a secure pin
const SESSION_KEY = "profit_unlocked_v1";

const formatDate = (ts) => {
  if (!ts) return "";
  if (ts.toDate) return ts.toDate().toLocaleString();
  return ts;
};

const Profit = () => {
  const [records, setRecords] = useState([]);
  const [filterFrom, setFilterFrom] = useState("");
  const [filterTo, setFilterTo] = useState("");
  const [isLocked, setIsLocked] = useState(() => !sessionStorage.getItem(SESSION_KEY));
  const [showAllSales, setShowAllSales] = useState(false);
  const salesRef = collection(db, "sales");

  useEffect(() => {
    const q = query(salesRef, orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      const arr = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      setRecords(arr);
    });
    return () => unsub();
  }, []);

  const unlock = () => {
    const pin = prompt("Enter profit PIN:");
    if (pin === PROFIT_PIN) {
      sessionStorage.setItem(SESSION_KEY, "1");
      setIsLocked(false);
      alert("Profit unlocked for this session.");
    } else {
      alert("Invalid PIN");
    }
  };

  const filtered = records.filter(r => {
    if (!filterFrom && !filterTo) return true;
    const time = r.createdAt?.toDate ? r.createdAt.toDate().getTime() : 0;
    const from = filterFrom ? new Date(filterFrom).getTime() : -Infinity;
    const to = filterTo ? new Date(filterTo).getTime() + 24*60*60*1000 - 1 : Infinity;
    return time >= from && time <= to;
  });

  const totalSale = filtered.reduce((s, r) => s + (r.totalSale || 0), 0);
  const totalProfit = filtered.reduce((s, r) => s + (r.totalProfit || 0), 0);

  const exportCSV = () => {
    // CSV includes item names and per-item profit for each sale
    const headers = ["saleId","date","customer","totalSale","totalProfit","itemsCount","items"];
    const rows = filtered.map(r => {
      const itemsStr = (r.items || []).map(it => `${it.name} (x${it.qty}) profit:${it.profit}`).join(" | ");
      return [
        r.id,
        r.createdAt?.toDate ? r.createdAt.toDate().toLocaleString() : "",
        r.customer || "",
        r.totalSale || 0,
        r.totalProfit || 0,
        (r.items?.length) || 0,
        `"${itemsStr}"`
      ];
    });
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sales_export_${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // IMPORTANT: removal of sales is disabled in UI to keep immutability.
  const handleDelete = async (id) => {
    alert("Sale deletion is disabled to preserve records. To remove a sale you must modify Firestore security rules and use an admin-only workflow.");
  };

  return (
    <div className="p-2">
      <h1 className="text-3xl font-bold mb-4">Profit Overview</h1>

      {isLocked ? (
        <div className="bg-yellow-50 p-6 rounded mb-4">
          <div className="mb-2">This page is protected. Enter PIN to reveal profit details.</div>
          <div>
            <button onClick={unlock} className="px-3 py-2 bg-blue-600 text-white rounded">Enter PIN</button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex gap-3 mb-4">
            <div>
              <label className="text-sm text-gray-600 block mb-1">From</label>
              <input type="date" value={filterFrom} onChange={(e)=>setFilterFrom(e.target.value)} className="border p-2 rounded"/>
            </div>
            <div>
              <label className="text-sm text-gray-600 block mb-1">To</label>
              <input type="date" value={filterTo} onChange={(e)=>setFilterTo(e.target.value)} className="border p-2 rounded"/>
            </div>
            <div className="ml-auto flex items-end gap-3">
              <button onClick={()=>{ setFilterFrom(""); setFilterTo(""); }} className="px-3 py-2 border rounded">Clear</button>
              <button onClick={exportCSV} className="px-3 py-2 bg-blue-600 text-white rounded">Export CSV</button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div className="bg-green-50 p-4 rounded">
              <div className="text-sm text-gray-600">Filtered Sales</div>
              <div className="text-2xl font-bold">₨ {totalSale.toLocaleString()}</div>
            </div>
            <div className="bg-blue-50 p-4 rounded">
              <div className="text-sm text-gray-600">Filtered Profit</div>
              <div className="text-2xl font-bold">₨ {totalProfit.toLocaleString()}</div>
            </div>
          </div>

          <div className="bg-white rounded shadow overflow-x-auto mb-4">
            <div className="p-3 border-b flex items-center justify-between">
              <div className="font-medium">All Sales</div>
              <div>
                <button onClick={() => setShowAllSales(!showAllSales)} className="px-3 py-1 rounded border">
                  {showAllSales ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {showAllSales && (
              <table className="min-w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-2">Date</th>
                    <th className="p-2">Customer</th>
                    <th className="p-2">Total Sale</th>
                    <th className="p-2">Profit</th>
                    <th className="p-2">Items</th>
                    <th className="p-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(r => (
                    <tr key={r.id} className="border-t">
                      <td className="p-2">{formatDate(r.createdAt)}</td>
                      <td className="p-2">{r.customer || "Walk-in"}</td>
                      <td className="p-2">₨ { (r.totalSale||0).toLocaleString() }</td>
                      <td className="p-2">₨ { (r.totalProfit||0).toLocaleString() }</td>
                      <td className="p-2">{ (r.items?.length)||0 }</td>
                      <td className="p-2 text-center">
                        <button onClick={()=>handleDelete(r.id)} className="text-red-600" disabled>
                          <Trash2 size={16}/>
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filtered.length===0 && <tr><td colSpan="6" className="p-4 text-center text-gray-500">No records</td></tr>}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Profit;
