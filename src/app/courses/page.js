"use client";
import React from "react";
import Navbar from "../Componentes/Navbar/Navbar";
import Link from "next/link";

export default function Page() {
  const phoneNumber = "919990144668"; // replace with your number (include country code, no + sign)
  const messageText = "Hi, I want to book a service via your website.";

  const whatsappMessage = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    messageText
  )}`;

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Our Courses
        </h2>

        {/* Responsive Video + Text Layout */}
        <div className="flex flex-col-reverse md:flex-row items-center md:items-start gap-10">
          {/* Text */}
          <div className="w-full md:w-1/2">
            <div className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-md">
              <h2 className="text-2xl font-bold mb-4">
                Album Designing Course (Basic to Advanced)
              </h2>
              <p className="mb-4">
                Join our{" "}
                <strong>3-month professional Album Designing course</strong>{" "}
                held daily from <strong>11:00 AM to 1:00 PM</strong>. This
                course is designed for students who want to master album
                designing from scratch to an advanced level.
              </p>

              <h3 className="text-xl font-semibold mt-6 mb-2">
                📚 What You’ll Learn:
              </h3>
              <ul className="list-disc list-inside space-y-1 mb-4">
                <li>Complete knowledge of Adobe Photoshop tools</li>
                <li>Photo Retouching and Photo Editing techniques</li>
                <li>Creative Wedding Album Designing</li>
                <li>Layout creation, color correction, blending, and more</li>
                <li>Real project-based learning with hands-on practice</li>
              </ul>

              <h3 className="text-xl font-semibold mt-6 mb-2">
                💰 Course Duration & Fees:
              </h3>
              <ul className="list-disc list-inside space-y-1 mb-4">
                <li>
                  <strong>Duration:</strong> 3 Months
                </li>
                <li>
                  <strong>Timing:</strong> 11:00 AM – 1:00 PM (Monday to
                  Saturday)
                </li>
                <li>
                  <strong>Fees:</strong> ₹10,000 only
                </li>
              </ul>

              <p className="mt-4">
                Perfect for beginners, freelancers, and professionals looking to
                enhance their design skills.
              </p>
            </div>

            <div className="mt-8">
              <a
                href={whatsappMessage}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm border   border-black text-white bg-black py-1.5 px-3 h-[2rem] rounded hover:bg-gray-700 transition"
              >
                Contact Now
              </a>
            </div>
          </div>

          {/* Video */}
          <div className="w-full md:w-1/2">
            {/* <div className="aspect-video w-full rounded-lg overflow-hidden shadow-lg mb-4">
               <iframe
               className="w-full h-full"
             src="https://www.youtube.com/embed/_4jR9njMhSo?si=XCo4LDsyVCc2XgqB"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
             referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            ></iframe>
           </div> */}

            {/* Image below video */}
            <div className="w-full  rounded-lg overflow-hidden shadow-lg">
              <img
                src="/Images/user.png"
                alt="Course Related"
                className="w-full h-[37.5rem] object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-4 text-center text-sm flex flex-col gap-3 justify-around">
        <p>
          <span className="text-gray-300">Copyright © 2022</span>{" "}
          <span className="font-semibold text-yellow-400">SKG PSD.</span>{" "}
          <span className="font-bold">All Right Reserved.</span>
        </p>
        <div className="flex flex-row text-center justify-center gap-4">
          <p>
            <Link href="/privacyPolicyPage"> PrivacyPolicyPage</Link>
          </p>
          <p>
            <Link href="/termsAndConditions"> Terms and Conditions</Link>
          </p>
          <p>
            <Link href="/refund-policy"> Refund Policy</Link>
          </p>
          <p>
            <Link href="/cancellation-policy"> Cancellation Policy</Link>
          </p>
        </div>
      </footer>
    </>
  );
}
