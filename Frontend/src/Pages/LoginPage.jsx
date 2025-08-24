// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";

// const LoginPage = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();
//     // Fake login logic, you can replace with actual API call
//     if (email && password) {
//       // Redirect to onboarding page
//       navigate("/onboarding");
//     } else {
//       alert("Please enter email and password");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-black text-white flex items-center justify-center">
//       <div className="flex w-full max-w-5xl rounded-lg overflow-hidden shadow-lg">
//         {/* Left Section - Form */}
//         <div className="w-1/2 bg-zinc-900 p-10 flex flex-col justify-center">
//           <h1 className="text-green-400 text-3xl font-bold mb-2">Streamify</h1>
//           <p className="mb-6 text-sm text-gray-400">
//             Sign in to your account to continue your language journey
//           </p>

//           <form onSubmit={handleLogin} className="space-y-4">
//             <div>
//               <label className="text-sm block mb-1">Email</label>
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="hello@example.com"
//                 className="w-full p-2 rounded-md bg-black text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-400"
//               />
//             </div>
//             <div>
//               <label className="text-sm block mb-1">Password</label>
//               <input
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="••••••••"
//                 className="w-full p-2 rounded-md bg-black text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-400"
//               />
//             </div>

//             <button
//               type="submit"
//               className="w-full bg-green-400 hover:bg-green-500 text-black font-semibold py-2 rounded-md transition"
//             >
//               Log In
//             </button>
//           </form>

//           <p className="text-sm mt-4 text-gray-400">
//             Don’t have an account?{" "}
//             <Link to="/signup" className="text-green-400 hover:underline">
//               Create one
//             </Link>
//           </p>
//         </div>

//         {/* Right Section - Illustration */}
//         <div className="w-1/2 bg-green-900 flex items-center justify-center p-10">
//           <div className="text-center text-white">
//             <img
//               src="/i.png"
//               alt="Illustration"
//               className="w-60 mx-auto mb-4"
//             />
//             <h2 className="text-lg font-semibold">
//               Connect with language partners worldwide
//             </h2>
//             <p className="text-sm mt-2 text-gray-300">
//               Practice conversations, make friends, and improve your language
//               skills together
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;


// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { toast } from "react-hot-toast";
// import { axiosInstance } from "../lib/axios"; // Make sure this path is correct

// const LoginPage = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     if (!email || !password) {
//       toast.error("Please enter both email and password");
//       return;
//     }

//     try {
//       const response = await axiosInstance.post("/auth/login", {
//         email,
//         password,
//       });

//       if (response.status === 200) {
//         toast.success("Login successful");
//         navigate("/onboarding");
//       } else {
//         toast.error("Invalid credentials");
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error(error.response?.data?.message || "Login failed");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-black text-white flex items-center justify-center">
//       <div className="flex w-full max-w-5xl rounded-lg overflow-hidden shadow-lg">
//         {/* Left Section - Form */}
//         <div className="w-1/2 bg-zinc-900 p-10 flex flex-col justify-center">
//           <h1 className="text-green-400 text-3xl font-bold mb-2">Streamify</h1>
//           <p className="mb-6 text-sm text-gray-400">
//             Sign in to your account to continue your language journey
//           </p>

//           <form onSubmit={handleLogin} className="space-y-4">
//             <div>
//               <label className="text-sm block mb-1">Email</label>
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="hello@example.com"
//                 className="w-full p-2 rounded-md bg-black text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-400"
//               />
//             </div>
//             <div>
//               <label className="text-sm block mb-1">Password</label>
//               <input
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="••••••••"
//                 className="w-full p-2 rounded-md bg-black text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-400"
//               />
//             </div>

//             <button
//               type="submit"
//               className="w-full bg-green-400 hover:bg-green-500 text-black font-semibold py-2 rounded-md transition"
//             >
//               Log In
//             </button>
//           </form>

//           <p className="text-sm mt-4 text-gray-400">
//             Don’t have an account?{" "}
//             <Link to="/signup" className="text-green-400 hover:underline">
//               Create one
//             </Link>
//           </p>
//         </div>

//         {/* Right Section - Illustration */}
//         <div className="w-1/2 bg-green-900 flex items-center justify-center p-10">
//           <div className="text-center text-white">
//             <img
//               src="/i.png"
//               alt="Illustration"
//               className="w-60 mx-auto mb-4"
//             />
//             <h2 className="text-lg font-semibold">
//               Connect with language partners worldwide
//             </h2>
//             <p className="text-sm mt-2 text-gray-300">
//               Practice conversations, make friends, and improve your language
//               skills together
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;


import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { axiosInstance } from "../lib/axios"; // Confirm the correct path

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please enter both email and password");
      return;
    }

    try {
      const response = await axiosInstance.post("/auth/login", {
        email,
        password,
      });

      if (response.status === 200) {
        toast.success("Login successful");

        // Fetch user details to check onboarding status
        const meResponse = await axiosInstance.get("/auth/me");
        const isOnboarded = meResponse?.data?.user?.isOnboarded;

        if (isOnboarded) {
          navigate("/");
        } else {
          navigate("/onboarding");
        }
      } else {
        toast.error("Invalid credentials");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="flex w-full max-w-5xl rounded-lg overflow-hidden shadow-lg">
        {/* Left Section - Form */}
        <div className="w-1/2 bg-zinc-900 p-10 flex flex-col justify-center">
          <h1 className="text-green-400 text-3xl font-bold mb-2">viofy</h1>
          <p className="mb-6 text-sm text-gray-400">
            Sign in to your account to continue your language journey
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm block mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hello@example.com"
                className="w-full p-2 rounded-md bg-black text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>
            <div>
              <label className="text-sm block mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full p-2 rounded-md bg-black text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-400 hover:bg-green-500 text-black font-semibold py-2 rounded-md transition"
            >
              Log In
            </button>
          </form>

          <p className="text-sm mt-4 text-gray-400">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-green-400 hover:underline">
              Create one
            </Link>
          </p>
        </div>

        {/* Right Section - Illustration */}
        <div className="w-1/2 bg-green-900 flex items-center justify-center p-10">
          <div className="text-center text-white">
            <img
              src="/i.png"
              alt="Illustration"
              className="w-60 mx-auto mb-4"
            />
            <h2 className="text-lg font-semibold">
              Connect with language partners worldwide
            </h2>
            <p className="text-sm mt-2 text-gray-300">
              Practice conversations, make friends, and improve your language
              skills together
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
