import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Root from './Components/Root.jsx';
import ErrorPage from './Components/ErrorPage.jsx';
import Contact from './Components/Contact.jsx';
import HeroSection from './Components/HeroSection.jsx';
import Services from './Components/Services.jsx';
import AboutSection from './Components/AboutSection.jsx';
import MyProjectSection from './Components/MyProjectSection.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <HeroSection />
      },
      {
        path: "/about",
        element: <AboutSection />,
      },
      {
        path: "/services",
        element: <Services />,
      },
      {
        path: "/projects",
        element: <MyProjectSection />, 
      },
      {
        path: "/contact",
        element: <Contact />,
      },
    ],
  },
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
