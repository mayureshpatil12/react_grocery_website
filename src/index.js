import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './components/App';
import Home from './components/Home';
import Product from './components/Products';
import Services from './components/Services';
import ContactUs from './components/ContactUs';

import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import "../node_modules/bootstrap/dist/js/bootstrap.min.js"
import "../node_modules/bootstrap-icons/font/bootstrap-icons.min.css"
import Cart from './components/Cart.jsx';


let Myroutes = createBrowserRouter([
    {path:"/",
     element:<App/>,
     children:[
        {path:"/", element:<Home/>},
        {path:"/products", element:<Product/>},
        {path:"/services", element:<Services/>},
        {path:"/contactus", element:<ContactUs/>},
        { path: "/cart", element: <Cart/> }

     ]
    }
])

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <RouterProvider router={Myroutes}/>
);

