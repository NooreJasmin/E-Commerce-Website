import logo from './logo.svg';
import './App.css';

import { useRoutes, Navigate } from 'react-router-dom';

import Login from './pages/login/login';
import Signup from "./pages/signup/signup";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminOrders from "./pages/admin/Orders";

import UserPageIndex from './pages/UserPage';
import AddList from './pages/UserPage/Addlist';
import ViewList from './pages/UserPage/viewList';
import ListData from './pages/UserPage/ListData';
import CartList from './pages/UserPage/cartList';
import UserOrders from "./pages/UserPage/Orders";
import Checkout from "./pages/checkout/Checkout";

function App() {
  const Routes = useRoutes([
    {
  path: "/",
  element: <Navigate to="/login" />
    },
    {
      path:"/login",
      element:<Login />
    },
    {
      path: "/signup",
      element: <Signup />
    },
    {
      path: "/admin",
      element: <AdminDashboard />
    },
    {
      path: "/orders",
      element: <AdminOrders />
    },    
    {
      path: "/product-page",
      element: (
        <ProtectedRoute>
          <UserPageIndex />
        </ProtectedRoute>
      ),
      children:[
        {
          path: "",
          element: <Navigate to="view-product" />
        },
        {
        path:"add-product",
        element:<AddList />,
        },
        {
          path:"view-product",
          element:<ListData />,
        },
        {
          path:"view-product/:id",
          element:<ViewList />,
        },
        {
          path:"cart",
          element:<CartList />,
        },
        {
          path: "checkout",
          element: <Checkout />
        },
        {
          path: "orders",
          element: <UserOrders />
        },
    ]
    }
])
  return Routes;
}

export default App;