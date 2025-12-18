// src/pages/Products.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Plus, Edit, Trash2 } from "lucide-react";
import { useProducts } from "../context/ProductContext";

const Products = () => {
  const { products, addProduct, editProduct, removeProduct } = useProducts();
  const [form, setForm] = useState({
    name: "",
    category: "",
    purchasePrice: "",
    sellingPrice: "",
    stock: ""
  });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!editingId) {
      setForm({ name: "", category: "", purchasePrice: "", sellingPrice: "", stock: "" });
    }
  }, [editingId]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    if (!form.name.trim()) return "Name is required";
    if (!form.category.trim()) return "Category is required";
    if (form.purchasePrice === "" || isNaN(Number(form.purchasePrice))) return "Valid purchase price required";
    if (form.sellingPrice === "" || isNaN(Number(form.sellingPrice))) return "Valid selling price required";
    if (form.stock === "" || isNaN(Number(form.stock))) return "Valid stock required";
    return null;
  };

  const handleAdd = async () => {
    const err = validate();
    if (err) return setMessage(err);
    try {
      await addProduct({
        name: form.name.trim(),
        category: form.category.trim(),
        purchasePrice: Number(form.purchasePrice || 0),
        sellingPrice: Number(form.sellingPrice || 0),
        stock: Number(form.stock || 0)
      });
      setMessage("Product added");
      setForm({ name: "", category: "", purchasePrice: "", sellingPrice: "", stock: "" });
      setTimeout(() => setMessage(""), 2000);
    } catch (err) {
      setMessage("Error adding product");
    }
  };

  const handleEdit = (p) => {
    setEditingId(p.id);
    setForm({
      name: p.name || "",
      category: p.category || "",
      purchasePrice: p.purchasePrice ?? "",
      sellingPrice: p.sellingPrice ?? "",
      stock: p.stock ?? ""
    });
  };

  const handleUpdate = async () => {
    const err = validate();
    if (err) return setMessage(err);
    if (!editingId) return;
    try {
      await editProduct(editingId, {
        name: form.name.trim(),
        category: form.category.trim(),
        purchasePrice: Number(form.purchasePrice),
        sellingPrice: Number(form.sellingPrice),
        stock: Number(form.stock)
      });
      setMessage("Product updated");
      setEditingId(null);
      setTimeout(() => setMessage(""), 2000);
    } catch (err) {
      setMessage("Error updating product");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;
    await removeProduct(id);
    setMessage("Product removed");
    setTimeout(() => setMessage(""), 1500);
  };

  // Group products by category for display
  const grouped = useMemo(() => {
    const map = {};
    products.forEach(p => {
      const cat = p.category || "General";
      if (!map[cat]) map[cat] = [];
      map[cat].push(p);
    });
    return map;
  }, [products]);

  return (
    <div className="p-2">
      <h1 className="text-3xl font-bold mb-4">Products</h1>

      <div className="bg-white p-5 rounded-xl shadow-sm mb-6">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
          <input name="name" placeholder="Name" value={form.name} onChange={handleChange} className="border p-3 rounded-md md:col-span-2" required/>
          <input name="category" placeholder="Category" value={form.category} onChange={handleChange} className="border p-3 rounded-md" required/>
          <input name="purchasePrice" placeholder="Purchase Price" value={form.purchasePrice} onChange={handleChange} className="border p-3 rounded-md" required/>
          <input name="sellingPrice" placeholder="Selling Price" value={form.sellingPrice} onChange={handleChange} className="border p-3 rounded-md" required/>
          <input name="stock" placeholder="Stock" value={form.stock} onChange={handleChange} className="border p-3 rounded-md" required/>
        </div>

        <div className="mt-4 flex items-center gap-3">
          {editingId ? (
            <button onClick={handleUpdate} className="bg-green-600 text-white px-4 py-2 rounded inline-flex items-center gap-2">
              <Edit size={16} /> Update
            </button>
          ) : (
            <button onClick={handleAdd} className="bg-blue-600 text-white px-4 py-2 rounded inline-flex items-center gap-2">
              <Plus size={16} /> Add
            </button>
          )}

          {editingId && (
            <button onClick={() => setEditingId(null)} className="px-4 py-2 rounded border text-gray-700">
              Cancel
            </button>
          )}

          {message && <div className="text-sm text-green-600 ml-3">{message}</div>}
        </div>
      </div>

      {/* grouped display */}
      <div className="space-y-6">
        {Object.keys(grouped).sort().map(cat => (
          <div key={cat} className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="text-lg font-semibold">{cat}</div>
              <div className="text-sm text-gray-500">{grouped[cat].length} item(s)</div>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-100 text-gray-700">
                  <tr>
                    <th className="p-3 text-left">Name</th>
                    <th className="p-3">Purchase</th>
                    <th className="p-3">Selling</th>
                    <th className="p-3">Stock</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {grouped[cat].map(p => (
                    <tr key={p.id} className="border-t hover:bg-gray-50">
                      <td className="p-3">{p.name}</td>
                      <td className="p-3">₨ {p.purchasePrice}</td>
                      <td className="p-3">₨ {p.sellingPrice}</td>
                      <td className={`p-3 ${Number(p.stock) <= 5 ? "text-red-600 font-semibold" : ""}`}>{p.stock}</td>
                      <td className="p-3">
                        <button onClick={() => handleEdit(p)} className="text-blue-600 mr-3"><Edit size={16}/></button>
                        <button onClick={() => handleDelete(p.id)} className="text-red-600"><Trash2 size={16}/></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
        {products.length === 0 && <div className="text-center text-gray-500">No products</div>}
      </div>
    </div>
  );
};

export default Products;
