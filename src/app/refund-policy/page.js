import Footer from "../Componentes/Footer/Footer";
import Navbar from "../Componentes/Navbar/Navbar";
 
 
export default function Page() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section
        style={{
          backgroundImage: `url('https://nationalplastic.com/_next/image?url=https%3A%2F%2Fnationalplastic.com%2Fuploads%2Fuploads%2Fbanner%2FRefund%20policy%20banner.jpg&w=3840&q=75')`,
          backgroundSize: "cover",
          backgroundPosition: " ",
        }}
        className="py-18 px-[5%]   flex flex-col md:flex-row items-center justify-between"
      >
        <div>
          <h1 className="text-4xl md:text-5xl mt-10 font-bold text-black mb-2">
            Cancellation & Refund Policy
          </h1>
          <p className="text-[#666] text-base">
            Transparent Terms for Digital Products & Memberships
          </p>
        </div>
      </section>

      {/* Content Section */}
      <div className="px-6 py-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between w-full px-6 py-12 bg-gradient-to-r from-red-50 to-white">
          <div className="md:w-1/2 space-y-4 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold">
              <span className="text-black">SKG PSD</span>'s Refund Policy for Digital Goods
            </h2>
            <p className="text-gray-600">
              Since our products are digital downloads, we maintain clear refund and cancellation terms to ensure a fair and transparent experience for all users.
            </p>
          </div>
          <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/5915/5915720.png"
              alt="Refund illustration"
              width={250}
              height={250}
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white text-gray-500 px-4 py-12 sm:px-6 lg:px-1 max-w-6xl mx-auto">
          <p className="mb-4 text-sm sm:text-base">
            At <strong>SKG PSD</strong>, we offer a range of digital products such as album PSDs, course access, invitation videos, and premium templates. Once downloaded or accessed, these products are considered delivered and non-refundable, as per the policy below.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-2 text-black">
            1. Refund Eligibility
          </h2>
          <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base">
            <li>
              Refunds are not applicable once the PSD file, video, or course content has been accessed, downloaded, or delivered.
            </li>
            <li>
              WhatsApp group memberships or ₹1 offers are non-refundable under any condition.
            </li>
            <li>
              In case of duplicate payments or incorrect product delivery, please contact support within 24 hours.
            </li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-2 text-black">
            2. Special Offers & Low-Priced Items
          </h2>
          <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base">
            <li>
              Products like "15x30 Birthday 31 Sheet Only Rs. 50" or "18x24 Ported 6 Sheet Only Rs. 40" are final sale items.
            </li>
            <li>
              These heavily discounted files are not eligible for cancellation, refund, or replacement.
            </li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-2 text-black">
            3. Cancellation Process
          </h2>
          <p className="text-sm sm:text-base">
            Since our system delivers files instantly, cancellation is only possible if:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base mt-2">
            <li>Order was placed in error and download link hasn’t been used.</li>
            <li>A major technical error prevented product access (with proof).</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-2 text-black">
            4. Support and Resolution
          </h2>
          <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base">
            <li>
              If you face any issues in downloading, extracting or opening files, our team will guide you step-by-step.
            </li>
            <li>
              Email us at <strong>support@skgpsd.com</strong> with your payment receipt and issue details.
            </li>
            <li>
              All support requests are answered within 24–48 business hours.
            </li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-2 text-black">
            5. Contact Information
          </h2>
          <p className="text-sm sm:text-base">
            Have concerns regarding your digital purchase? Reach out to us:
            <br />
            <strong>Email:</strong> support@skgpsd.com <br />
            <strong>Phone:</strong> +91-9990144668
          </p>

          <p className="text-sm text-right mt-10 text-gray-400">
            Last Updated: August 1, 2025
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}
