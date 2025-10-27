import React from "react";
import Modal from "react-modal";
Modal.setAppElement("#root");

export default function PropertyModal({ data, onClose }) {
  return (
    <Modal
      isOpen={!!data}
      onRequestClose={onClose}
      className="bg-white p-6 rounded-2xl shadow-xl max-w-lg mx-auto mt-20 outline-none"
      overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start"
    >
      <img
        src={data.image}
        alt={data.name}
        className="w-full h-64 object-cover rounded-lg mb-4"
      />
      <h2 className="text-2xl font-bold text-gray-800">{data.name}</h2>
      <p className="text-gray-600 mt-2">{data.description}</p>
      <div className="mt-4 space-y-1">
        <p><b>Type:</b> {data.type}</p>
        <p><b>Location:</b> {data.location}</p>
        <p><b>Price:</b> ₹{data.price.toLocaleString()}</p>
      </div>

      <button
        onClick={onClose}
        className="mt-6 w-full bg-red-500 text-white py-2 rounded-xl hover:bg-red-600 transition"
      >
        Close
      </button>
    </Modal>
  );
}
