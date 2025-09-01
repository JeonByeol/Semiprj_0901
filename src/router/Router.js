import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import HomePage from "../pages/HomePage";
import CategoryPage from "../pages/CategoryPage";
import ProductDetailPage from "../pages/ProductDetailPage";
import LoginPage from "../pages/LoginPage";
import CartPage from "../pages/CartPage";
import NoticePage from "../pages/NoticePage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // App 컴포넌트가 모든 페이지의 부모 역할을 합니다.
    children: [
      {
        index: true, // 기본 경로("/")일 때 HomePage를 보여줍니다.
        element: <HomePage />,
      },
      {
        path: "category/:main", // 예: /category/Men
        element: <CategoryPage />,
      },
      {
        path: "category/:main/:sub", // 예: /category/Men/Running
        element: <CategoryPage />,
      },
      {
        path: "product/:productId", // 예: /product/1
        element: <ProductDetailPage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "cart",
        element: <CartPage />,
      },
      {
        path: "notice",
        element: <NoticePage />,
      },
    ],
  },
]);

export default router;
