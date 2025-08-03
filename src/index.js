import React from 'react';
import ReactDOM from 'react-dom/client';
import reportWebVitals from './reportWebVitals';
import App from './App';
import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import About from './components/About';
import Contact from './components/Contact';
import Login from './components/Login';
import Bedroom from './components/Bedroom';
import Registeration from './components/Registeration';
import Category from './components/Category';
import Sofaset from './components/Sofaset';
import Outdoor from './components/Outdoor';
import Dining from './components/Dining';
import Bag from './components/Bag';
import Gym from './components/Gym';



const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/about",
    element: <About />
  },
  {
    path: "/contact",
    element: <Contact />
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/bedroom",
    element: <Bedroom />
  },
  {
    path:"/registeration",
    element: <Registeration />
  },
  {
    path:"/category",
    element: <Category />
  },
  {
    path: "/sofa",
    element: <Sofaset />
  },
  {
    path: "/office",
    element: <Gym />
  },
  {
    path: "/outdoor",
    element: <Outdoor />
  },
  {
    path: "/dining",
  element: <Dining />
  },
  {
    path: "/bag",
    element: <Bag />
  },
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <RouterProvider router={router} ></RouterProvider>
  // <React.StrictMode>
  // <App />

  // </React.StrictMode>
);


reportWebVitals();
