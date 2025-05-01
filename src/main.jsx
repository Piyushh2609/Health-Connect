import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom'; 
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import './index.css';
import App from './App.jsx';
import Layout from './Layout.jsx';
import Home from './components/home/Home.jsx';
import About from './components/about/About.jsx';
import Contact from './components/contact/Contact.jsx';
import User from './components/user/User.jsx';
import Login from './components/login/Login.jsx';
import Dashboard from './components/dashboard/Dashboard.jsx';
import Register from './components/register/Register.jsx';
import OrganDashboard from './components/dashboard/Organdashboard.jsx';
import Hospital from './components/hospitals/Hospital.jsx';




const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '',
        element: <Home />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'Contact',
        element: <Contact />
      },
      {
      path: 'user/:userid',
      element: <User/>
      },
      {
        path: 'login',
        element: <Login/>
        },
      {
        path: 'register',
        element: <Register/>
      }  ,
      {
        path: 'organs',
        element: <OrganDashboard/>
      }  ,
      {
        path: 'hospitals',
        element: <Hospital/>
      }  
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} /> {/* ✅ Fixed syntax */}
  </StrictMode>
);
