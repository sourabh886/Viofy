// src/Pages/OnboardingPage.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { axiosInstance } from "../lib/axios";

const OnboardingPage = () => {
  const [fullName, setFullName] = useState("");
  const [bio, setBio] = useState("");
  const [nativeLanguage, setNativeLanguage] = useState("");
  const [learningLanguage, setLearningLanguage] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleOnboarding = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axiosInstance.post("/auth/onboarding", {
        fullName,
        bio,
        nativeLanguage,
        learningLanguage,
        location,
      });

      toast.success("Onboarding complete 🎉");
      navigate("/"); // redirect to homepage
    } catch (err) {
      console.error("Onboarding error:", err.response?.data || err.message);
      toast.error(
        err.response?.data?.message || "Failed to complete onboarding"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 to-green-300">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Complete your profile
        </h2>

        <form onSubmit={handleOnboarding} className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="John Doe"
              required
            />
          </div>

          {/* Bio */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Bio
            </label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Tell us about yourself..."
              required
            ></textarea>
          </div>

          {/* Native Language */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Native Language
            </label>
            <input
              type="text"
              value={nativeLanguage}
              onChange={(e) => setNativeLanguage(e.target.value)}
              className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="e.g., English, Hindi"
              required
            />
          </div>

          {/* Learning Language */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Learning Language
            </label>
            <input
              type="text"
              value={learningLanguage}
              onChange={(e) => setLearningLanguage(e.target.value)}
              className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="e.g., Spanish, French"
              required
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Location
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="City, Country"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default OnboardingPage;
