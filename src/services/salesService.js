// // src/services/salesService.js
// import { collection, addDoc, serverTimestamp } from "firebase/firestore";
// import { db } from "../firebase/config";

// const salesRef = collection(db, "sales");

// export async function recordSale({ items, totalSale, totalProfit, adminUid }) {
//   // items: [{ productId, name, qty, sellingPrice, purchasePrice, total, profit }]
//   return addDoc(salesRef, {
//     items,
//     totalSale,
//     totalProfit,
//     adminUid: adminUid || null,
//     createdAt: serverTimestamp()
//   });
// }


// src/services/salesService.js
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";

const salesRef = collection(db, "sales");

export async function recordSale({ items, totalSale, totalProfit, adminUid, customer }) {
  // items: [{ productId, name, qty, sellingPrice, purchasePrice, total, profit }]
  // Mark sale as immutable by default so UI / rules know it must not be deleted
  return addDoc(salesRef, {
    items,
    totalSale,
    totalProfit,
    adminUid: adminUid || null,
    customer: customer || null,
    immutable: true,
    createdAt: serverTimestamp()
  });
}
