"use client";

import React from "react";
import Navbar from "../Componentes/Navbar/Navbar";
import Footer from "../Componentes/Footer/Footer";

export default function Page() {
  return (
    <>
      <Navbar />
      <section
        style={{
          backgroundImage: `url('https://www.icertis.com/contentassets/a813f9ea8be04005b7ea2c3678c08e2f/terms-and-conditions-blog-graphics-header-inset.png?width=660')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="py-18 px-[5%]   flex flex-col md:flex-row items-center justify-between"
      >
        <div>
          <h1 className="text-4xl md:text-5xl mt-10 font-bold text-white mb-2">
            Terms and Conditions
          </h1>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-10 text-gray-800">
        <h1 className="text-4xl font-bold mb-6 text-center">Terms and Conditions</h1>

        <p className="mb-4">
          Welcome to <strong>SKG PSD</strong>! These Terms and Conditions govern your access to and use
          of our website, digital products, and services. By accessing or purchasing from SKG PSD, you agree to be bound by the following terms.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">1. Use of Digital Content</h2>
        <p className="mb-4">
          All PSD templates, invitation videos, courses, and premium resources sold or offered by SKG PSD are for personal and/or commercial use as per the product description. Redistribution, reselling, or unauthorized sharing is strictly prohibited.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">2. Payment Terms</h2>
        <p className="mb-4">
          All payments are processed securely via trusted gateways (UPI, Paytm, Razorpay, etc.). Orders are confirmed only after successful payment. SKG PSD does not store your card or bank details.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">3. No Physical Delivery</h2>
        <p className="mb-4">
          All products are delivered digitally via download links, email, or account access after purchase. No physical item will be shipped.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">4. Refund Policy</h2>
        <p className="mb-4">
          Since all products are digital, refunds are not possible once the file is accessed or downloaded. Please review product details and previews before purchasing. Refunds may be considered only in cases of duplicate payment or corrupted download links (proof required).
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">5. WhatsApp Group Terms</h2>
        <p className="mb-4">
          Membership to paid WhatsApp groups is non-refundable. Misconduct, spam, or violation of community guidelines may result in removal without compensation.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">6. Intellectual Property</h2>
        <p className="mb-4">
          All templates, graphics, videos, and website content are the intellectual property of SKG PSD. Unauthorized copying, modification, or distribution is punishable under applicable copyright laws.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">7. Limitation of Liability</h2>
        <p className="mb-4">
          SKG PSD shall not be liable for any damages arising from the use or misuse of our content. We are not responsible for third-party tools used to edit or run our files.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">8. User Account & Access</h2>
        <p className="mb-4">
          Users are responsible for maintaining the confidentiality of their login credentials. SKG PSD reserves the right to terminate accounts found sharing content or violating terms.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">9. Pricing & Offers</h2>
        <p className="mb-4">
          Prices are subject to change without prior notice. Special offers such as ₹1 deals or bundle packs are limited-time promotions and may carry usage restrictions.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">10. Contact Information</h2>
        <p className="mb-4">
          If you have questions about these Terms and Conditions, please contact:
          <br />
          📧 <strong>Email:</strong> support@skgpsd.com
          <br />
          📞 <strong>Phone:</strong> +91 9990144668
        </p>

        <p className="mt-10 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} SKG PSD. All rights reserved.
        </p>
      </div>

      <Footer />
    </>
  );
}
