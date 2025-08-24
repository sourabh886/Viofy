// import React from 'react';
// import { Navigate, Route, Routes } from 'react-router-dom';
// import HomePage from './Pages/HomePage';
// import SignUpPage from './Pages/SignUpPage';
// import LoginPage from './Pages/LoginPage';
// import CallPage from './Pages/CallPage';
// import ChatPage from './Pages/ChatPage';
// import OnboardingPage from './Pages/OnboardingPage';
// import NotificationPage from './Pages/NotificationPage.jsx';
// import { Toaster, toast } from 'react-hot-toast';
// import { useQuery } from '@tanstack/react-query';
// import { axiosInstance } from './lib/axios.js';

// const App = () => {
//   const { data: authData, isLoading, error } = useQuery({
//     queryKey: ['todos'],
//     queryFn: async () => {
//       const res = await axiosInstance.get('/auth/me');
//       return res.data;
//     },
//     retry: false,
//   });

//   const authUser = authData?.user;

//   return (
//     <div className="bg-black-500 min-h-screen text-white">
      
//       <Routes>
//         <Route path="/" element={authUser ? <HomePage /> : <Navigate to="/login" />} />
//         <Route path="/signup" element={!authUser ? <SignUpPage /> : <Navigate to="/" />} />
//         <Route path="/login" element={!authUser ? <LoginPage /> : <Navigate to="/" />} />
//         <Route path="/notification" element={<NotificationPage />} />
//         <Route path="/call" element={authUser ? <CallPage /> : <Navigate to="/login" />} />
//         <Route path="/chat" element={authUser ? <ChatPage /> : <Navigate to="/login" />} />
//         <Route path="/onboarding" element={authUser ? <OnboardingPage /> : <Navigate to="/login" />} />
//       </Routes>

//       <Toaster position="top-right" />
//     </div>
//   );
// };

// export default App;
// import React from 'react';
// import { Navigate, Route, Routes } from 'react-router-dom';
// import HomePage from './Pages/HomePage';
// import SignUpPage from './Pages/SignUpPage';
// import LoginPage from './Pages/LoginPage';
// import CallPage from './Pages/CallPage';
// import ChatPage from './Pages/ChatPage';
// import OnboardingPage from './Pages/OnboardingPage';
// import NotificationPage from './Pages/NotificationPage.jsx';
// import { Toaster } from 'react-hot-toast';
// import { useQuery } from '@tanstack/react-query';
// import { axiosInstance } from './lib/axios.js';

// const App = () => {
//   const { data: authData, isLoading, error } = useQuery({
//     queryKey: ['auth'],
//     queryFn: async () => {
//       const res = await axiosInstance.get('/auth/me');
//       return res.data;
//     },
//     retry: false,
//   });

//   const authUser = authData?.user;


//   return (
//     <div className="bg-black-500 min-h-screen text-white">
//       <Routes>
//         <Route path="/" element={authUser ? <HomePage /> : <Navigate to="/login" />} />
//         <Route path="/signup" element={!authUser ? <SignUpPage /> : <Navigate to="/" />} />
//         <Route path="/login" element={!authUser ? <LoginPage /> : <Navigate to="/" />} />
//         <Route path="/notification" element={<NotificationPage />} />
//         <Route path="/call" element={authUser ? <CallPage /> : <Navigate to="/login" />} />
//         <Route path="/chat" element={authUser ? <ChatPage /> : <Navigate to="/login" />} />
//         <Route path="/onboarding" element={authUser ? <OnboardingPage /> : <Navigate to="/login" />} />
//       </Routes>

//       <Toaster position="top-right" />
//     </div>
//   );
// };

// export default App;




import React from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import HomePage from './Pages/HomePage';
import SignUpPage from './Pages/SignUpPage';
import LoginPage from './Pages/LoginPage';
import CallPage from './Pages/CallPage';
import ChatPage from './Pages/ChatPage';
import OnboardingPage from './Pages/OnboardingPage';
import NotificationPage from './Pages/NotificationPage.jsx';

import { useQuery } from '@tanstack/react-query';
import { axiosInstance } from './lib/axios';

function App() {
  const { data: authUser, isLoading } = useQuery({
    queryKey: ['authUser'],
    queryFn: async () => {
      const res = await axiosInstance.get('/auth/me');
      return res.data.user;
    },
    retry: false,
  });

  if (isLoading) return <div>Loading...</div>;

  return (
    <>
      <Toaster />
      <Routes>
        {/* Default route */}
        <Route
          path="/"
          element={
            authUser
              ? authUser.isOnboarded
                ? <HomePage />
                : <Navigate to="/onboarding" />
              : <Navigate to="/login" />
          }
        />

        {/* Login route → always go to onboarding if login successful */}
        <Route
          path="/login"
          element={
            !authUser
              ? <LoginPage />
              : <Navigate to="/onboarding" />
          }
        />

        {/* Signup route → after signup also go to onboarding */}
        <Route
          path="/signup"
          element={
            !authUser
              ? <SignUpPage />
              : <Navigate to="/onboarding" />
          }
        />

        {/* Onboarding route */}
        <Route
          path="/onboarding"
          element={
            authUser
              ? authUser.isOnboarded
                ? <Navigate to="/" />
                : <OnboardingPage />
              : <Navigate to="/login" />
          }
        />

        {/* Chat route */}
        <Route
          path="/chat"
          element={
            authUser
              ? authUser.isOnboarded
                ? <ChatPage />
                : <Navigate to="/onboarding" />
              : <Navigate to="/login" />
          }
        />

        {/* Call route */}
        <Route
          path="/call"
          element={
            authUser
              ? authUser.isOnboarded
                ? <CallPage />
                : <Navigate to="/onboarding" />
              : <Navigate to="/login" />
          }
        />

        {/* Notifications route */}
        <Route path="/notifications" element={<NotificationPage />} />
      </Routes>
    </>
  );
}

export default App;
