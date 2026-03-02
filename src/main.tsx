import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import './index.css'
import App from './App.tsx'
import Home from './pages/Home.tsx';
import Profile from './pages/Profile.tsx';
import Mistresses from './pages/Mistresses.tsx';
import Training from './pages/Training.tsx';
import SignUp from './pages/SignUp.tsx';
import Login from './pages/Login.tsx';
import Admin from './pages/Admin.tsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/profile",
        element: <Profile />,
      },
      {
        path: "/mistresses",
        element: <Mistresses />,
      },
      {
        path: "/training",
        element: <Training />,
      },
      {
        path: "/signup",
        element: <SignUp />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/admin",
        element: <Admin />,
      },
    ],
  },
]);

import { AuthProvider } from './AuthContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
