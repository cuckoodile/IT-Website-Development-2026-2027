import { createBrowserRouter } from "react-router";
import App from "../App";
import Home from "../pages/Home";
import NotFound from "../pages/NotFound";

const router = createBrowserRouter([
  {
     path: "/",
    // index: true,   Will not work, unless the element is a children of another element
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      // { path: "", element: <Home /> },
      // { path: "login", element: <Login /> },   Will not work, we don't have a Login element/component
      { path: "*", element: <NotFound /> },
    ],
  },
  // {
  //   path: ...,
  //   element: ...
  // },
]);

export default router;
