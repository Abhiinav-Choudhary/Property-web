import React from "react";

export default function PropertyCard({ data, onView }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
      <img
        src={data.image}
        alt={data.name}
        className="w-full h-52 object-cover hover:scale-105 transition-transform duration-300"
      />
      <div className="p-4">
        <h2 className="text-xl font-semibold text-gray-800">{data.name}</h2>
        <p className="text-gray-500 text-sm">{data.location}</p>

        <div className="flex justify-between items-center mt-3">
          <span className="bg-blue-100 text-blue-700 px-3 py-1 text-sm rounded-full">
            {data.type}
          </span>
          <span className="text-lg font-bold text-green-600">
            ₹{data.price.toLocaleString()}
          </span>
        </div>

        <p className="mt-3 text-gray-600 line-clamp-2">{data.description}</p>

        <button
          onClick={onView}
          className="mt-4 w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-2 rounded-xl hover:opacity-90 transition"
        >
          View Details
        </button>
      </div>
    </div>
  );
}
