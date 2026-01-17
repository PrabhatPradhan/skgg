"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

import Navbar from "../Componentes/Navbar/Navbar";
import Footer from "../Componentes/Footer/Footer";
import { addToCart } from "../utils/cart";

const invitationCategories = [
  {
    id: 1,
    name: "Wedding Invitation Templates",
    url_key: "wedding-invitations",
    invitations: [
        {
          id: 1,
          name: "Royal Wedding Card",
          image: "https://images.unsplash.com/photo-1599366279015-524df1ed5d5c?q=80&w=1160&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          url_key: "royal-card",
          price: 99,
        },
        {
          id: 2,
          name: "Floral Theme Invitation",
          image: "https://images.unsplash.com/photo-1751428947554-615522ccec41?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          url_key: "floral-card",
          price: 79,
        },
        {
          id: 3,
          name: "Modern Minimal Card",
          image: "https://images.unsplash.com/photo-1582025915466-6ebc6fc10d35?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          url_key: "modern-card",
          price: 69,
        },
        {
          id: 4,
          name: "Traditional Indian Card",
          image: "https://images.unsplash.com/photo-1599366279015-524df1ed5d5c?q=80&w=1160&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          url_key: "traditional-card",
          price: 89,
        },
      ]
      
  },
];

export default function Page() {
  return (
    <>
      <Navbar />

      <div className="bg-white py-6">
        <div className="max-w-7xl mx-auto px-4">

          {/* Page Heading */}
          <div className="text-center mb-10">
            {/* <h5 className="text-sm tracking-widest text-gray-500 uppercase">
              Invitation Categories
            </h5> */}
            <h2 className="text-2xl font-bold text-black mt-2">
              WEDDING INVITATION TEMPLATES
            </h2>
          </div>

          {invitationCategories.map((category) => (
            <div key={category.id} className="mb-14">

              {/* Category Header */}
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-black uppercase">
                  {category.name}
                </h3>

                <Link
                  href={`/invitation/${category.url_key}`}
                  className="bg-black text-white px-5 py-2 text-sm font-semibold rounded hover:bg-gray-800 transition"
                >
                  View All
                </Link>
              </div>

              {/* Invitation Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {category.invitations.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded shadow hover:shadow-xl transition overflow-hidden"
                  >
                    {/* Image */}
                    <div className="relative">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={400}
                        height={300}
                        className="w-full h-[350px] object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-4 text-center">
                      <h4 className="text-sm font-bold text-gray-800">
                        {item.name}
                      </h4>

                      

                      <p className="text-green-600 font-semibold mt-2">
                        ₹{item.price} / Template
                      </p>

                      {/* Buttons */}
                      <div className="flex justify-center gap-2 mt-4">
                        <Link
                          href={`/invitation-details/${item.url_key}`}
                          className="bg-black text-white px-4 py-1.5 text-sm font-semibold rounded hover:bg-gray-800 transition"
                        >
                          View
                        </Link>

                        <button
                          onClick={() => addToCart(item)}
                          className="bg-yellow-400 text-white px-4 py-1.5 text-sm font-semibold rounded hover:bg-yellow-500 transition"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}
