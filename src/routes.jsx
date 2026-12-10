import { createBrowserRouter } from "react-router";
import RootLayout from "./components/layout/RootLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout/>,
    children: [
      {
        index: true,
        element: <h3>Choose an option</h3>,
      },
    ],
  },
]);

export default router;
