"use client";
import React from "react";

const Home: React.FC = () => {
  return (
    <section className="flex flex-col items-center text-center py-10">
      <img
        src="/mobile-app.jpeg"
        alt="Web Designer"
        className="w-full max-w-md rounded-2xl shadow-lg mb-6"
      />
      <h2 className="text-3xl font-bold text-blue-700 mb-4">
        خوش آمدید میری ویب ڈیزائن پورٹ فولیو میں
      </h2>
      <p className="text-lg text-gray-600">
        میں جدید، ریسپانسیو اور خوبصورت ویب سائٹس ڈیزائن کرتا ہوں۔ آئیے آپ کے خیالات کو حقیقت میں بدلیں!
      </p>
    </section>
  );
};

export default Home;
