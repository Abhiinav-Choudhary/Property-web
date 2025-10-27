import React from "react";
import { useState } from "react";
import { addProperty } from "../api/propertyAPI";

export default function AddPropertyForm({ onAdd }) {
  const [form, setForm] = useState({
    name: "",
    type: "",
    price: "",
    location: "",
    description: "",
    image: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addProperty(form);
    onAdd();
    setForm({ name: "", type: "", price: "", location: "", description: "", image: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-gray-200 shadow-md rounded-2xl p-6"
    >
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        🏗️ Add New Property
      </h2>

      <div className="grid md:grid-cols-2 gap-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Property Name"
          className="border p-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
          required
        />
        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          className="border p-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
          required
        >
          <option value="">Select Type</option>
          <option value="Villa">Villa</option>
          <option value="Apartment">Apartment</option>
          <option value="Plot">Plot</option>
        </select>
        <input
          name="price"
          type="number"
          value={form.price}
          onChange={handleChange}
          placeholder="Price"
          className="border p-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
          required
        />
        <input
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="Location"
          className="border p-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
          required
        />
      </div>

      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        className="border p-2 rounded-md w-full mt-3 focus:ring-2 focus:ring-blue-400 outline-none"
      />

      <input
        name="image"
        value={form.image}
        onChange={handleChange}
        placeholder="Image URL"
        className="border p-2 rounded-md w-full mt-3 focus:ring-2 focus:ring-blue-400 outline-none"
        required
      />

      <button
        type="submit"
        className="mt-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-xl hover:opacity-90 transition-all"
      >
        Add Property
      </button>
    </form>
  );
}
