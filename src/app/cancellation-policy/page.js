import Footer from "../Componentes/Footer/Footer";
import Navbar from "../Componentes/Navbar/Navbar";

export default function CancellationPolicy() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section
        style={{
          backgroundImage: `url('https://ditacademy.in/wp-content/uploads/2025/06/Refund-Policy.webp')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="py-20 px-[5%]   flex items-center justify-center text-center text-white"
      >
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Cancellation & Refund Policy</h1>
          <p className="text-lg">We value your trust. Flexible policies for peace of mind.</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="px-6 py-14 max-w-6xl mx-auto text-gray-700">
        {/* Intro */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-semibold">Shop Confidently with SKG PSD</h2>
          <p className="mt-4 text-gray-500">
            Whether you're buying ₹1 Album PSDs or joining our WhatsApp Group for premium content, we ensure a smooth cancellation process.
          </p>
        </div>

        {/* Terms */}
        <div className="space-y-10 text-sm sm:text-base">
          <div>
            <h3 className="text-xl font-bold text-black">1. General Cancellation Policy</h3>
            <ul className="list-disc ml-6 mt-2 space-y-2">
              <li>All cancellations must be submitted via email or WhatsApp within 24 hours of purchase.</li>
              <li>Requests are valid only if acknowledged by the SKG PSD team.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-black">2. ₹1 PSD & Downloadable Products</h3>
            <p>
              Since these are instant digital downloads, they are <strong>non-refundable</strong> once delivered. However, if you face download issues or broken links, reach out to us and we’ll resolve it within 24 hours.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-black">3. WhatsApp Group Membership</h3>
            <p>
              Access to premium WhatsApp group is valid for lifetime. Once payment of ₹199 is done and access is granted, <strong>no cancellation or refund is applicable</strong>.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-black">4. Courses / Invitations / Custom Designs</h3>
            <ul className="list-disc ml-6 mt-2 space-y-2">
              <li>Full refund if cancellation is requested within 12 hours of payment and before access is granted.</li>
              <li>Partial refunds may be considered based on usage and access given.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-black">5. Contact for Cancellation</h3>
            <p className="mt-2">
              📧 <strong>Email:</strong> skgphotography94@gmail.com
<br />
              📞 <strong>Phone/WhatsApp:</strong> +91 9990144668
            </p>
          </div>

          <p className="text-xs text-right text-gray-400">
            Last Updated: August 1, 2025
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}
