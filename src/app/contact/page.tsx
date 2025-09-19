"use client";
import React from "react";

const Contact: React.FC = () => {
  return (
    <section className="max-w-lg mx-auto py-10">
      <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
        رابطہ کریں
      </h2>
      <form className="flex flex-col space-y-4">
        <input
          type="text"
          placeholder="آپ کا نام"
          className="border p-2 rounded-md"
        />
        <input
          type="email"
          placeholder="آپ کا ای میل"
          className="border p-2 rounded-md"
        />
        <textarea
          placeholder="آپ کا پیغام"
          rows={4}
          className="border p-2 rounded-md"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
        >
          بھیجیں
        </button>
      </form>
    </section>
  );
};

export default Contact;
