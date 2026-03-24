import { createBrowserRouter } from "react-router";
import EroorPage from "../Pages/ErrorPage/EroorPage";
import Home from "../Pages/Home/Home";
import Root from "../Pages/Root/Root";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <EroorPage></EroorPage>,
    children: [
      {
        index: true,
        path: "/",
        Component: Home,
      },
    ],
  },
]);

export default router;
