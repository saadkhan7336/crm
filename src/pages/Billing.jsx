// // // src/pages/Billing.jsx
// // import React, { useState } from "react";
// // import { useProducts } from "../context/ProductContext";
// // import { recordSale } from "../services/salesService";
// // import { useAuth } from "../context/AuthContext";

// // const Billing = () => {
// //   const { products, updateStock } = useProducts();
// //   const { user } = useAuth();
// //   const [cart, setCart] = useState([]);
// //   const [selectedId, setSelectedId] = useState("");
// //   const [quantity, setQuantity] = useState("");

// //   const handleAddToBill = () => {
// //     const product = products.find((p) => p.id === selectedId || p.id === (selectedId && selectedId.toString()));
// //     // product.id from Firestore is a string id, so ensure types match:
// //     const prod = products.find(p => p.id === selectedId || p.id === String(selectedId) || p.id === Number(selectedId));
// //     const selected = prod;
// //     if (!selected) return alert("Select product");
// //     const qty = Number(quantity);
// //     if (!qty || qty <= 0) return alert("Enter quantity");
// //     if (qty > (selected.stock || 0)) return alert("Not enough stock");

// //     const item = {
// //       productId: selected.id,
// //       name: selected.name,
// //       qty,
// //       sellingPrice: selected.sellingPrice,
// //       purchasePrice: selected.purchasePrice,
// //       total: selected.sellingPrice * qty,
// //       profit: (selected.sellingPrice - selected.purchasePrice) * qty
// //     };

// //     setCart(prev => [...prev, item]);
// //     setSelectedId("");
// //     setQuantity("");
// //   };

// //   const totalAmount = cart.reduce((s, i) => s + i.total, 0);
// //   const totalProfit = cart.reduce((s, i) => s + i.profit, 0);

// //   const handleCompleteSale = async () => {
// //     if (cart.length === 0) return alert("Cart empty");
// //     try {
// //       // 1) update stock via transaction for each item
// //       for (const i of cart) {
// //         await updateStock(i.productId, i.qty);
// //       }
// //       // 2) record sale in sales collection
// //       await recordSale({
// //         items: cart,
// //         totalSale: totalAmount,
// //         totalProfit,
// //         adminUid: user?.uid || null
// //       });
// //       alert("Sale recorded!");
// //       setCart([]);
// //     } catch (err) {
// //       console.error(err);
// //       alert("Error recording sale: " + err.message);
// //     }
// //   };

// //   return (
// //     <div className="p-6">
// //       <h1 className="text-3xl font-bold mb-6">Billing</h1>

// //       <div className="bg-white p-4 rounded mb-6 flex gap-3">
// //         <select value={selectedId} onChange={(e)=>setSelectedId(e.target.value)} className="border p-2 rounded flex-1">
// //           <option value="">Select product</option>
// //           {products.map(p => (
// //             <option key={p.id} value={p.id}>
// //               {p.name} (Stock: {p.stock})
// //             </option>
// //           ))}
// //         </select>
// //         <input type="number" value={quantity} onChange={(e)=>setQuantity(e.target.value)} placeholder="Qty" className="border p-2 rounded w-40"/>
// //         <button onClick={handleAddToBill} className="bg-blue-600 text-white px-4 py-2 rounded">Add</button>
// //       </div>

// //       <div className="bg-white rounded shadow p-4">
// //         <table className="min-w-full">
// //           <thead className="bg-gray-100">
// //             <tr>
// //               <th className="p-2">Product</th>
// //               <th className="p-2">Qty</th>
// //               <th className="p-2">Price</th>
// //               <th className="p-2">Total</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {cart.map((c, idx)=>(
// //               <tr key={idx} className="border-t">
// //                 <td className="p-2">{c.name}</td>
// //                 <td className="p-2">{c.qty}</td>
// //                 <td className="p-2">₨ {c.sellingPrice}</td>
// //                 <td className="p-2 font-semibold">₨ {c.total}</td>
// //               </tr>
// //             ))}
// //             {cart.length===0 && <tr><td colSpan="4" className="p-4 text-center">No items</td></tr>}
// //           </tbody>
// //         </table>
// //       </div>

// //       <div className="mt-4 flex justify-between items-center">
// //         <div className="font-semibold">Total: ₨ {totalAmount}</div>
// //         <div>
// //           <button onClick={handleCompleteSale} className="bg-green-600 text-white px-4 py-2 rounded">Complete Sale</button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Billing;

// import React, { useMemo, useState } from "react";
// import { useProducts } from "../context/ProductContext";
// import { recordSale } from "../services/salesService";
// import { useAuth } from "../context/AuthContext";

// const Toast = ({ text, onClose }) => (
//   <div className="fixed bottom-6 right-6 bg-green-600 text-white px-4 py-2 rounded shadow-lg">
//     <div className="flex items-center gap-3">
//       <div>{text}</div>
//       <button onClick={onClose} className="text-white/80 text-sm">Close</button>
//     </div>
//   </div>
// );

// const Billing = () => {
//   const { products, updateStock } = useProducts();
//   const { user } = useAuth();
//   const [cart, setCart] = useState([]);
//   const [selectedId, setSelectedId] = useState("");
//   const [quantity, setQuantity] = useState("");
//   const [customer, setCustomer] = useState("");
//   const [toast, setToast] = useState("");

//   // for a better select UX - sorted list
//   const productOptions = useMemo(() => [...products].sort((a,b)=> (a.name||"").localeCompare(b.name||"")), [products]);

//   const handleAddToBill = () => {
//     const prod = products.find(p => p.id === selectedId);
//     if (!prod) return alert("Select product");
//     const qty = Number(quantity);
//     if (!qty || qty <= 0) return alert("Enter valid quantity");
//     if (qty > (prod.stock || 0)) return alert("Not enough stock");

//     const item = {
//       productId: prod.id,
//       name: prod.name,
//       qty,
//       sellingPrice: Number(prod.sellingPrice || 0),
//       purchasePrice: Number(prod.purchasePrice || 0),
//       total: (Number(prod.sellingPrice || 0) * qty),
//       profit: ((Number(prod.sellingPrice || 0) - Number(prod.purchasePrice || 0)) * qty)
//     };

//     setCart(prev => [...prev, item]);
//     setSelectedId("");
//     setQuantity("");
//   };

//   const removeFromCart = (index) => {
//     setCart(prev => prev.filter((_,i)=>i!==index));
//   };

//   const totalAmount = cart.reduce((s, i) => s + i.total, 0);
//   const totalProfit = cart.reduce((s, i) => s + i.profit, 0);

//   const handleCompleteSale = async () => {
//     if (cart.length === 0) return alert("Cart empty");
//     try {
//       for (const i of cart) {
//         await updateStock(i.productId, i.qty);
//       }
//       await recordSale({
//         items: cart,
//         totalSale: totalAmount,
//         totalProfit,
//         adminUid: user?.uid || null,
//         customer: customer || null
//       });
//       setToast("Sale recorded!");
//       setCart([]);
//       setCustomer("");
//       // auto-hide toast
//       setTimeout(()=>setToast(""), 3000);
//     } catch (err) {
//       console.error(err);
//       alert("Error recording sale: " + err.message);
//     }
//   };

//   return (
//     <div className="p-2">
//       <h1 className="text-3xl font-bold mb-4">Billing</h1>

//       <div className="bg-white p-5 rounded-xl shadow-sm mb-6">
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
//           <div className="md:col-span-2">
//             <label className="text-sm text-gray-600 block mb-1">Product</label>
//             <select value={selectedId} onChange={(e)=>setSelectedId(e.target.value)} className="w-full border p-3 rounded-md">
//               <option value="">Select product</option>
//               {productOptions.map(p => (
//                 <option key={p.id} value={p.id}>
//                   {p.name} — Stock: {p.stock ?? 0} — ₨ {p.sellingPrice ?? 0}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="text-sm text-gray-600 block mb-1">Qty</label>
//             <input type="number" value={quantity} onChange={(e)=>setQuantity(e.target.value)} placeholder="Qty" className="border p-3 rounded-md w-full"/>
//           </div>

//           <div>
//             <button onClick={handleAddToBill} className="bg-blue-600 text-white px-4 py-3 rounded-md w-full">Add to cart</button>
//           </div>
//         </div>

//         <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
//           <input placeholder="Customer (optional)" value={customer} onChange={(e)=>setCustomer(e.target.value)} className="border p-3 rounded-md md:col-span-2"/>
//           <div>
//             <button onClick={handleCompleteSale} className="bg-green-600 text-white px-4 py-3 rounded-md w-full">Complete Sale</button>
//           </div>
//         </div>
//       </div>

//       <div className="bg-white p-4 rounded-xl shadow-sm mb-6">
//         <table className="min-w-full">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="p-2 text-left">Product</th>
//               <th className="p-2">Qty</th>
//               <th className="p-2">Price</th>
//               <th className="p-2">Total</th>
//               <th className="p-2">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {cart.map((c, idx)=>(
//               <tr key={idx} className="border-t">
//                 <td className="p-2">{c.name}</td>
//                 <td className="p-2">{c.qty}</td>
//                 <td className="p-2">₨ {c.sellingPrice}</td>
//                 <td className="p-2 font-semibold">₨ {c.total}</td>
//                 <td className="p-2 text-center">
//                   <button onClick={()=>removeFromCart(idx)} className="text-red-600 text-sm">Remove</button>
//                 </td>
//               </tr>
//             ))}
//             {cart.length===0 && <tr><td colSpan="5" className="p-4 text-center text-gray-500">No items in cart</td></tr>}
//           </tbody>
//         </table>
//       </div>

//       <div className="flex items-center justify-between">
//         <div className="text-lg font-semibold">Total: ₨ {totalAmount}</div>
//         <div className="text-sm text-gray-600">Profit: ₨ {totalProfit}</div>
//       </div>

//       {toast && <Toast text={toast} onClose={() => setToast("")} />}
//     </div>
//   );
// };

// export default Billing;

// src/pages/Billing.jsx
import React, { useMemo, useState } from "react";
import { useProducts } from "../context/ProductContext";
import { recordSale } from "../services/salesService";
import { useAuth } from "../context/AuthContext";

const Toast = ({ text, onClose }) => (
  <div className="fixed bottom-6 right-6 bg-green-600 text-white px-4 py-2 rounded shadow-lg">
    <div className="flex items-center gap-3">
      <div>{text}</div>
      <button onClick={onClose} className="text-white/80 text-sm">Close</button>
    </div>
  </div>
);

// helper to open printable invoice window
function openPrintableInvoice({ saleId, items, totalAmount, totalProfit, customer, adminEmail }) {
  const rowsHtml = items.map(it => `
    <tr>
      <td style="padding:8px;border:1px solid #ddd;">${it.name}</td>
      <td style="padding:8px;border:1px solid #ddd;text-align:center;">${it.qty}</td>
      <td style="padding:8px;border:1px solid #ddd;text-align:right;">₨ ${it.sellingPrice}</td>
      <td style="padding:8px;border:1px solid #ddd;text-align:right;">₨ ${it.profit}</td>
      <td style="padding:8px;border:1px solid #ddd;text-align:right;">₨ ${it.total}</td>
    </tr>
  `).join("");

  const html = `
  <html>
    <head>
      <title>Invoice - ${saleId || ""}</title>
      <meta name="viewport" content="width=device-width,initial-scale=1" />
      <style>
        body { font-family: Arial, Helvetica, sans-serif; padding:20px; }
        .invoice-box { max-width:800px; margin:0 auto; }
        .header { display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; }
        table { width:100%; border-collapse: collapse; margin-top:10px; }
      </style>
    </head>
    <body>
      <div class="invoice-box">
        <div class="header">
          <div>
            <h2>Hardware CRM</h2>
            <div>Invoice ID: ${saleId || "—"}</div>
            <div>Customer: ${customer || "Walk-in"}</div>
          </div>
          <div>
            <strong>Generated by:</strong><br/>${adminEmail || "Admin"}<br/>
            <small>${new Date().toLocaleString()}</small>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th style="padding:8px;border:1px solid #ddd;text-align:left;">Product</th>
              <th style="padding:8px;border:1px solid #ddd;text-align:center;">Qty</th>
              <th style="padding:8px;border:1px solid #ddd;text-align:right;">Unit Price</th>
              <th style="padding:8px;border:1px solid #ddd;text-align:right;">Profit</th>
              <th style="padding:8px;border:1px solid #ddd;text-align:right;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
            <tr>
              <td colspan="3" style="padding:8px;border:1px solid #ddd;"></td>
              <td style="padding:8px;border:1px solid #ddd;text-align:right;"><strong>Profit</strong></td>
              <td style="padding:8px;border:1px solid #ddd;text-align:right;"><strong>₨ ${totalProfit}</strong></td>
            </tr>
            <tr>
              <td colspan="3" style="padding:8px;border:1px solid #ddd;"></td>
              <td style="padding:8px;border:1px solid #ddd;text-align:right;"><strong>Total</strong></td>
              <td style="padding:8px;border:1px solid #ddd;text-align:right;"><strong>₨ ${totalAmount}</strong></td>
            </tr>
          </tbody>
        </table>
        <div style="margin-top:20px; font-size:12px; color:#666;">Thank you for your purchase.</div>
      </div>
    </body>
  </html>
  `;

  const w = window.open("", "_blank", "width=900,height=800");
  w.document.write(html);
  w.document.close();
  // optionally auto-open print dialog:
  setTimeout(() => w.print(), 500);
}

const Billing = () => {
  const { products, updateStock } = useProducts();
  const { user } = useAuth();
  const [cart, setCart] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [customer, setCustomer] = useState("");
  const [toast, setToast] = useState("");

  const productOptions = useMemo(() => [...products].sort((a,b)=> (a.name||"").localeCompare(b.name||"")), [products]);

  const handleAddToBill = () => {
    const prod = products.find(p => p.id === selectedId);
    if (!prod) return alert("Select product");
    const qty = Number(quantity);
    if (!qty || qty <= 0) return alert("Enter valid quantity");
    if (qty > (prod.stock || 0)) return alert("Not enough stock");

    const profitPerItem = Number(prod.sellingPrice || 0) - Number(prod.purchasePrice || 0);
    const item = {
      productId: prod.id,
      name: prod.name,
      qty,
      sellingPrice: Number(prod.sellingPrice || 0),
      purchasePrice: Number(prod.purchasePrice || 0),
      total: (Number(prod.sellingPrice || 0) * qty),
      profit: profitPerItem * qty
    };

    setCart(prev => [...prev, item]);
    setSelectedId("");
    setQuantity("");
  };

  const removeFromCart = (index) => {
    setCart(prev => prev.filter((_,i)=>i!==index));
  };

  const totalAmount = cart.reduce((s, i) => s + i.total, 0);
  const totalProfit = cart.reduce((s, i) => s + i.profit, 0);

  const handleCompleteSale = async () => {
    if (cart.length === 0) return alert("Cart empty");
    try {
      // update stock safely using product context transactions
      for (const i of cart) {
        await updateStock(i.productId, i.qty);
      }

      // record sale (immutable flag set in recordSale)
      const saleDoc = await recordSale({
        items: cart,
        totalSale: totalAmount,
        totalProfit,
        adminUid: user?.uid || null,
        customer: customer || null
      });

      setToast("Sale recorded — generating invoice...");
      setCart([]);
      setCustomer("");
      setTimeout(()=>setToast(""), 3000);

      // open printable invoice (use sale id & user email)
      openPrintableInvoice({
        saleId: saleDoc.id,
        items: cart,
        totalAmount,
        totalProfit,
        customer,
        adminEmail: user?.email || "Admin"
      });
    } catch (err) {
      console.error(err);
      alert("Error recording sale: " + (err.message || err));
    }
  };

  return (
    <div className="p-2">
      <h1 className="text-3xl font-bold mb-4">Billing</h1>

      <div className="bg-white p-5 rounded-xl shadow-sm mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
          <div className="md:col-span-2">
            <label className="text-sm text-gray-600 block mb-1">Product</label>
            <select value={selectedId} onChange={(e)=>setSelectedId(e.target.value)} className="w-full border p-3 rounded-md">
              <option value="">Select product</option>
              {productOptions.map(p => (
                <option key={p.id} value={p.id}>
                  {p.name} — Stock: {p.stock ?? 0} — ₨ {p.sellingPrice ?? 0}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-600 block mb-1">Qty</label>
            <input type="number" value={quantity} onChange={(e)=>setQuantity(e.target.value)} placeholder="Qty" className="border p-3 rounded-md w-full"/>
          </div>

          <div>
            <button onClick={handleAddToBill} className="bg-blue-600 text-white px-4 py-3 rounded-md w-full">Add to cart</button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
          <input placeholder="Customer (optional)" value={customer} onChange={(e)=>setCustomer(e.target.value)} className="border p-3 rounded-md md:col-span-2"/>
          <div>
            <button onClick={handleCompleteSale} className="bg-green-600 text-white px-4 py-3 rounded-md w-full">Complete Sale & Print Invoice</button>
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm mb-6">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left">Product</th>
              <th className="p-2">Qty</th>
              <th className="p-2">Unit Price</th>
              <th className="p-2">Profit</th>
              <th className="p-2">Total</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((c, idx)=>(
              <tr key={idx} className="border-t">
                <td className="p-2">{c.name}</td>
                <td className="p-2">{c.qty}</td>
                <td className="p-2">₨ {c.sellingPrice}</td>
                <td className="p-2">₨ {c.profit}</td>
                <td className="p-2 font-semibold">₨ {c.total}</td>
                <td className="p-2 text-center">
                  <button onClick={()=>removeFromCart(idx)} className="text-red-600 text-sm">Remove</button>
                </td>
              </tr>
            ))}
            {cart.length===0 && <tr><td colSpan="6" className="p-4 text-center text-gray-500">No items in cart</td></tr>}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-lg font-semibold">Total: ₨ {totalAmount}</div>
        <div className="text-sm text-gray-600">Profit: ₨ {totalProfit}</div>
      </div>

      {toast && <Toast text={toast} onClose={() => setToast("")} />}
    </div>
  );
};

export default Billing;

