import React from "react";
import { FiSearch } from "react-icons/fi";
import { FaPhoneAlt, FaShieldAlt, FaMapMarkedAlt, FaExclamationCircle, FaRoute } from "react-icons/fa";
import { BsFillMicFill, BsFillShieldLockFill } from "react-icons/bs";
import NavBar from "../components/shared/Navbar";
import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate('/dashboard');
  };

  return (
    <>
      <NavBar />
      <div className="min-h-screen bg-gradient-to-br from-[#a2f4d7] via-[#3db1ab] to-[#a2f4d7] text-gray-900 pt-20 font-sans">
        <section className="text-center py-24">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg">
            Welcome to <span className="text-teal-800">Leonia</span>
          </h1>
          <p className="mt-4 text-xl text-white/90 italic">Your safety companion, always with you.</p>
          <div className="mt-8">
            <button
              onClick={handleClick}
              className="bg-teal-700 hover:bg-teal-800 text-white px-6 py-3 rounded-full shadow-lg transition transform hover:scale-105"
            >
              Get Started
            </button>
          </div>
        </section>

        <section className="bg-white py-20 rounded-t-3xl shadow-inner">
          <h2 className="text-4xl font-bold text-center text-teal-800 mb-10">Key Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 md:px-16">
            {[
              {
                icon: <FaPhoneAlt className="text-orange-500 text-3xl" />,
                title: "Fake Call",
                desc: "Escape suspicious situations by triggering a realistic fake call.",
              },
              {
                icon: <BsFillShieldLockFill className="text-teal-500 text-3xl" />,
                title: "Emergency SMS",
                desc: "Send your real-time location to trusted contacts instantly.",
              },
              {
                icon: <BsFillMicFill className="text-teal-500 text-3xl" />,
                title: "Voice Activation",
                desc: "Activate emergency mode using your voice even when hands are busy.",
              },
              {
                icon: <FaExclamationCircle className="text-red-500 text-3xl" />,
                title: "File Complaints",
                desc: "Quickly report incidents to authorities with time-stamped data.",
              },
              {
                icon: <FaRoute className="text-teal-500 text-3xl" />,
                title: "Safe Route Suggestions",
                desc: "Get the safest path suggestions based on your destination.",
              },
              {
                icon: <FaShieldAlt className="text-teal-600 text-3xl" />,
                title: "Defense Tutorials",
                desc: "Learn easy self-defense moves through video tutorials.",
              },
            ].map((f, i) => (
              <div
                key={i}
                className="bg-gradient-to-br from-[#e1f9f4] to-[#c8e8e3] p-6 rounded-xl shadow-md text-center hover:shadow-xl transition"
              >
                <div className="mb-4">{f.icon}</div>
                <h3 className="font-semibold text-xl text-teal-900">{f.title}</h3>
                <p className="text-gray-700 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-teal-700 text-white py-20 mt-12">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-4">Why Leonia?</h2>
            <p className="mb-8 text-lg">
              We blend technology and compassion to create a tool that empowers and protects.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-teal-600 p-6 rounded-xl shadow-lg">
                <h4 className="text-xl font-semibold mb-2">Live Tracking</h4>
                <p className="text-sm">Track and share your location with family and friends.</p>
              </div>
              <div className="bg-teal-600 p-6 rounded-xl shadow-lg">
                <h4 className="text-xl font-semibold mb-2">One-Tap Alert</h4>
                <p className="text-sm">Send your SOS message instantly with one click.</p>
              </div>
              <div className="bg-teal-600 p-6 rounded-xl shadow-lg">
                <h4 className="text-xl font-semibold mb-2">Community Support</h4>
                <p className="text-sm">Connect with others and share safety experiences.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default Landing;
