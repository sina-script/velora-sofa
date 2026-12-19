import { createBrowserRouter } from "react-router";
import RootLayout from "./components/layout/RootLayout";
import Home from "./pages/Home/Home";
import Product from "./pages/Product/Product";
import NotFound from "./pages/NotFound/NotFound";
import Users from "./pages/Users/Users";

const fetchUsers = async () => {
  const response = await fetch("https://fakestoreapi.com/users");
  const users = await response.json();
  return users;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "products/:productId",
        element: <Product />,
      },
      {
        path: "explore",
        element: <h3>Explore Page</h3>,
      },
      {
        path: "services",
        element: <h3>Services Page</h3>,
      },
      {
        path: "about-us",
        element: <h3>About us Page</h3>,
      },
      {
        path: "contact-us",
        element: <h3>Contact us page</h3>,
      },
      {
        path: "/*",
        element: <NotFound />,
        handle: { hideFooter: true, hideHeader: true },
      },
    ],
  },
]);

export default router;
