import React from "react";

const ShippingForm = ({ onSubmit }) => (
  <form onSubmit={onSubmit} className="p-4">
    <h2 className="text-lg font-bold mb-2">Shipping Information</h2>
    <input type="text" placeholder="Full Name" className="border p-2 w-full mb-2" required />
    <input type="text" placeholder="Address" className="border p-2 w-full mb-2" required />
    <input type="text" placeholder="City" className="border p-2 w-full mb-2" required />
    <input type="text" placeholder="Phone Number" className="border p-2 w-full mb-2" required />
    <button type="submit" className="bg-blue-600 text-white py-2 px-4 rounded">
      Submit
    </button>
  </form>
);

export default ShippingForm;
