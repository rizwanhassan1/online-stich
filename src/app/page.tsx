import React from "react";

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center h-[80vh] flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1523381210434-271e8be1f52b')",
        }}
      >
        <div className="bg-black bg-opacity-50 p-10 rounded-lg text-center text-white">
          <h1 className="text-5xl font-bold mb-4">Stitch & Style</h1>
          <p className="text-lg mb-6">
            Customized stitched clothes with premium fabrics & elegant designs.
          </p>
          <button className="bg-pink-500 px-8 py-3 rounded-lg font-semibold hover:bg-pink-600">
            Shop Now
          </button>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-10 bg-gray-100">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          About Us
        </h2>
        <div className="max-w-3xl mx-auto text-center text-gray-700 text-lg">
          <p>
            At <span className="font-semibold">Stitch & Style</span>, we bring
            you perfectly tailored clothes that fit your personality. From
            casual wear to wedding dresses, we provide stitching services with
            modern styles and traditional craftsmanship.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-10">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Contact Us
        </h2>
        <form className="max-w-lg mx-auto space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-3 rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border p-3 rounded"
          />
          <textarea
            placeholder="Your Message"
            className="w-full border p-3 rounded h-32"
          />
          <button className="bg-pink-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-600 w-full">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-6">
        <p>&copy; {new Date().getFullYear()} Stitch & Style. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
