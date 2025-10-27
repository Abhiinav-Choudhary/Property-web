import React,{ useState, useEffect } from "react";
import { getProperties } from "../api/propertyAPI";
import PropertyCard from "../components/PropertyCard";
import AddPropertyForm from "../components/AddPropertyForm";
import PropertyModal from "../components/propertyModel";

export default function PropertyList() {
  const [properties, setProperties] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    const res = await getProperties();
    setProperties(res.data);
    setFiltered(res.data);
  };

  useEffect(() => {
    let temp = properties;
    if (type) temp = temp.filter((p) => p.type === type);
    if (search)
      temp = temp.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.location.toLowerCase().includes(search.toLowerCase())
      );
    setFiltered(temp);
  }, [search, type, properties]);

  return (
   <div className="p-6 bg-gray-50 min-h-screen">
  <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
    🏘️ Property Listings
  </h1>

  <div className="flex flex-col md:flex-row gap-4 mb-6 justify-center">
    <input
      type="text"
      placeholder="Search by name or location..."
      className="border p-2 rounded-md flex-1 md:w-80 focus:ring-2 focus:ring-indigo-400 outline-none"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
    <select
      className="border p-2 rounded-md md:w-48 focus:ring-2 focus:ring-indigo-400 outline-none"
      value={type}
      onChange={(e) => setType(e.target.value)}
    >
      <option value="">All Types</option>
      <option value="Villa">Villa</option>
      <option value="Apartment">Apartment</option>
      <option value="Plot">Plot</option>
    </select>
  </div>

  <AddPropertyForm onAdd={fetchData} />

  <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
    {filtered.map((p) => (
      <PropertyCard key={p.id} data={p} onView={() => setSelected(p)} />
    ))}
  </div>

  {selected && (
    <PropertyModal data={selected} onClose={() => setSelected(null)} />
  )}
</div>
  );
}
