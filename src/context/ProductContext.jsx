// src/context/ProductContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
  runTransaction,
  query,
  orderBy
} from "firebase/firestore";
import { db } from "../firebase/config";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const productsRef = collection(db, "products");

  useEffect(() => {
    const q = query(productsRef, orderBy("name", "asc"));
    const unsub = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setProducts(items);
    });
    return () => unsub();
  }, []);

  // Create product
  const addProduct = async (product) => {
    // product: { name, category, purchasePrice, sellingPrice, stock }
    return addDoc(productsRef, { ...product, createdAt: new Date() });
  };

  // Update product
  const editProduct = async (id, updates) => {
    const d = doc(db, "products", id);
    return updateDoc(d, updates);
  };

  // Delete product
  const removeProduct = async (id) => {
    const d = doc(db, "products", id);
    return deleteDoc(d);
  };

  // update stock using transaction (safe)
  const updateStock = async (id, soldQty) => {
    const productDocRef = doc(db, "products", id);
    try {
      await runTransaction(db, async (transaction) => {
        const pDoc = await transaction.get(productDocRef);
        if (!pDoc.exists()) throw new Error("Product missing");
        const currentStock = pDoc.data().stock || 0;
        if (currentStock < soldQty) throw new Error("Not enough stock");
        transaction.update(productDocRef, { stock: currentStock - soldQty });
      });
    } catch (err) {
      throw err;
    }
  };

  return (
    <ProductContext.Provider
      value={{ products, addProduct, editProduct, removeProduct, updateStock }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);
