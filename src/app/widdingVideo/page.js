"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

import Navbar from "../Componentes/Navbar/Navbar";
import Footer from "../Componentes/Footer/Footer";
import { addToCart } from "../utils/cart";

const videoCategories = [
  {
    id: 1,
    name: "Wedding Videos",
    url_key: "wedding-videos",
    videos: [
      {
        id: 1,
        name: "Royal Wedding Highlight",
        image: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac",
        video: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
        url_key: "royal-wedding",
        price: 299,
      },
      {
        id: 2,
        name: "Cinematic Wedding Reel",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        video: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_2mb.mp4",
        url_key: "cinematic-wedding",
        price: 249,
      },
      {
        id: 3,
        name: "Bride Entry Video",
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
        video: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_5mb.mp4",
        url_key: "bride-entry",
        price: 199,
      },
      {
        id: 4,
        name: "Full Wedding Story",
        image: "https://images.unsplash.com/photo-1600508774634-4e11d34730e2",
        video: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_10mb.mp4",
        url_key: "full-story",
        price: 349,
      },
    ],
    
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
            <h5 className="text-sm tracking-widest text-gray-500 uppercase">
              Video Categories
            </h5>
            <h2 className="text-2xl font-bold text-black mt-2">
              VIDEO TEMPLATES
            </h2>
          </div>

          {videoCategories.map((category) => (
            <div key={category.id} className="mb-14">

              {/* Category Header */}
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-black uppercase">
                  {category.name}
                </h3>

                <Link
                  href={`/video/${category.url_key}`}
                  className="bg-black text-white px-5 py-2 text-sm font-semibold rounded hover:bg-gray-800 transition"
                >
                  View All
                </Link>
              </div>

              {/* Video Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {category.videos.map((video) => (
                  <div
                    key={video.id}
                    className="bg-white rounded shadow hover:shadow-xl transition overflow-hidden"
                  >
                    {/* Thumbnail */}
                    <div className="relative">
                      <Image
                        src={video.image}
                        alt={video.name}
                        width={400}
                        height={300}
                        className="w-full h-[250px] object-cover"
                      />

                      {/* Play Icon */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-black/60 p-3 rounded-full">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6 text-white"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4 text-center">
                      <h4 className="text-sm font-bold text-gray-800">
                        {video.name}
                      </h4>

                      <p className="text-xs text-gray-500 mt-1">
                        Get This Video Template
                      </p>

                      <p className="text-green-600 font-semibold mt-2">
                        ₹{video.price} / Template
                      </p>

                      {/* Buttons */}
                      <div className="flex justify-center gap-2 mt-4">
                        <Link
                          href={`/video-details/${video.url_key}`}
                          className="bg-black text-white px-4 py-1.5 text-sm font-semibold rounded hover:bg-gray-800 transition"
                        >
                          View
                        </Link>

                        <button
                          onClick={() => addToCart(video)}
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
