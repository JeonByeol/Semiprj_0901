// import { createBrowserRouter } from "react-router-dom";
// import App from "../App";
// // import HomePage from "../pages/HomePage";
// const Home = lazy(() => import("../pages/HomePage"));
// const Main = lazy(() => import("../pages/CategoryPage"));
// const Sub = lazy(() => import("../pages/CategoryPage"));
// const Product = lazy(() => import("../pages/ProductDetailPage"));
// const Login = lazy(() => import("../pages/LoginPage"));
// const Cart = lazy(() => import("../pages/CartPage"));
// const Notice = lazy(() => import("../pages/NoticePage"));
// import { lazy, Suspense } from "react";

// const root = createBrowserRouter([
//   {
//     path: "/",
//     element: (
//       <Suspense fallback={null}>
//         <Home />
//       </Suspense>
//     ),
//   },
//   {
//     path: "category/:main", // 예: /category/Men
//     element: (
//       <Suspense fallback={null}>
//         <Main />
//       </Suspense>
//     ),
//   },
//   {
//     path: "category/:main/:sub", // 예: /category/Men/Running
//     element: (
//       <Suspense fallback={null}>
//         <Sub />
//       </Suspense>
//     ),
//   },
//   {
//     path: "product/:productId", // 예: /product/1
//     element: (
//       <Suspense fallback={null}>
//         <Product />
//       </Suspense>
//     ),
//   },
//   {
//     path: "login",
//     element: (
//       <Suspense fallback={null}>
//         <Login />
//       </Suspense>
//     ),
//   },
//   {
//     path: "cart",
//     element: (
//       <Suspense fallback={null}>
//         <Cart />
//       </Suspense>
//     ),
//   },
//   {
//     path: "notice",
//     element: (
//       <Suspense fallback={null}>
//         <Notice />
//       </Suspense>
//     ),
//   },
// ]);

// export default root;
