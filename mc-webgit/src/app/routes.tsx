import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Topup from "./pages/Topup";
import Download from "./pages/Download";
import Rules from "./pages/Rules";
import Ranking from "./pages/Ranking";
import History from "./pages/History";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/shop",
    element: <Shop />,
  },
  {
    path: "/topup",
    element: <Topup />,
  },
  {
    path: "/download",
    element: <Download />,
  },
  {
    path: "/rules",
    element: <Rules />,
  },
  {
    path: "/ranking",
    element: <Ranking />,
  },
  {
    path: "/history",
    element: <History />,
  },
]);