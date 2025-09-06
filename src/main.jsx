import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import './index.css';
import App from './App.jsx';
import Layout from './Layout.jsx';
import Home from './components/home/Home.jsx';
import About from './components/about/About.jsx';
import Contact from './components/contact/Contact.jsx';
import User from './components/user/User.jsx';
import Login from './components/login/Login.jsx';

import Register from './components/register/Register.jsx';
import OrganDashboard from './components/dashboard/Organdashboard.jsx';
import Hospital from './components/hospitals/Hospital.jsx';
import DonorDetailsPage from './pages/DonorDetailsPage.jsx';
import OrganDetailsPage from './pages/OrganDetailsPage.jsx';


const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { path: '', element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
      { path: 'user/:userid', element: <User /> },
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      { path: 'organs', element: <OrganDashboard /> },  // ✅ Correct path
      { path: 'hospitals', element: <Hospital /> },
      { path:"/donor-details", element: <DonorDetailsPage /> },
      { path: "/organ-details/:organ", element: <OrganDetailsPage />}  ,
      
      {
        path: '*',
        element: <h1 className="text-center mt-20 text-2xl font-bold text-red-600">404 - Page Not Found</h1>,
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
