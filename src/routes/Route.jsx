import { createBrowserRouter } from "react-router";
import About from "../pages/about";
import Career from "../pages/Career";
import HomeLayout from "../layouts/HomeLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import CategoryNews from "../components/CategoryNews";
import NewsDetails from "../pages/NewsDetails";
import Home from "../pages/Home";
import PrivetRoute from "../context/PrivetRoute";
import Loading from "daisyui/components/loading";

const categoriesData = async () => {
  const res = await fetch("/categories.json");
  const data = await res.json();
  return data;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    loader: categoriesData,
    children: [
      {
        path: "categoryNews/:id",
        element: <CategoryNews />,
        loader: () => fetch("/news.json"),
        hydrateFallbackElement:<Loading/>
      },
      {
        path:'/',
        element:<Home/>,
        loader: () => fetch("/news.json"),
        
      }
    ],
  },
  {
    path: "about",
    element: <About />,
  },
  {
    path: "career",
    element: <Career />,
  },

  {
    path: "login",
    element: <Login />,
    
  },
  {
    path: "register",
    element: <Register />,
  },
  {
    path: "newsDetails/:id",
    element: <PrivetRoute>
      <NewsDetails />
    </PrivetRoute>,
    loader: () => fetch("/news.json"),
  },
]);

export default router;
