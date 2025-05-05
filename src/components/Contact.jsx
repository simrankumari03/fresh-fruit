import React, { useState } from 'react';

const Contact = () => {
  const [location, setLocation] = useState({ latitude: null, longitude: null });
  const [error, setError] = useState(null);

  const fetchLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          setError(null); // Clear any previous errors
        },
        () => {
          setError("Unable to fetch location. Please allow location access.");
        }
      );
    } else {
      setError("Geolocation is not supported by your browser.");
    }
  };

  return (
    <section className="min-h-screen bg-gray-400 py-20">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Contact Us</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact Form */}
          <div className="bg-gray-100 p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">Send Us a Message</h3>
            <form className="space-y-4">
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
              <input
                type="tel"
                placeholder="Phone Number "
                className="w-full border p-3 rounded"
              />
              <textarea
                placeholder="Your Message"
                className="w-full border p-3 rounded"
                rows="5"
              ></textarea>
              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 rounded w-full"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Contact Information</h3>
              <p><strong>Phone:</strong> +91 9060725359</p>
              <p><strong>Email:</strong> Healthy@freshfruits.com</p>
              <p><strong>Business Hours:</strong> Mon–Sat, 9 AM – 6 PM</p>
            </div>

            {/* Our Location with Fetch Feature */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Our Location</h3>
              <p>Haldia, West Bengal</p>
              <iframe
                title="Google Map"
                className="w-full h-48 rounded"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3683.123456789012!2d88.123456789!3d22.123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x123456789abcdef!2sYour+Location!5e0!3m2!1sen!2sin!4v1234567890123"
                allowFullScreen
                loading="lazy"
              ></iframe>
              <button
                onClick={fetchLocation}
                className="mt-4 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
              >
                Fetch My Location
              </button>
              {location.latitude && location.longitude && (
                <p className="mt-4 text-gray-800">
                  <strong>Your Location:</strong> Latitude: {location.latitude}, Longitude: {location.longitude}
                </p>
              )}
              {error && <p className="mt-4 text-red-500">{error}</p>}
            </div>

            <div className="bg-gray-100 p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a href="https://wa.me/9060725359" className="text-green-600">WhatsApp</a>
                <a href="https://instagram.com/simmi_sah_03" className="text-pink-500">Instagram</a>
                <a href="https://facebook.com/yourfruitpage" className="text-blue-600">Facebook</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;