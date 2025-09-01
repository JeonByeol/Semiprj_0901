import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom"; // 👈 Outlet과 useNavigate를 가져옵니다.
import Header from "./layouts/Header";
import Footer from "./layouts/Footer";

export default function App() {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate(); // 👈 페이지 이동을 위한 navigate 함수

  // onNavigate 함수를 react-router-dom에 맞게 수정
  const handleNavigate = (page, props = {}) => {
    window.scrollTo(0, 0);
    if (page === "home") {
      navigate("/");
    } else if (page === "category") {
      // props = { main: 'Men', sub: 'Running' }
      const path = props.sub
        ? `/category/${props.main}/${props.sub}`
        : `/category/${props.main}`;
      navigate(path);
    } else if (page === "product") {
      // props = { productId: 1 }
      navigate(`/product/${props.productId}`);
    } else {
      // 'login', 'cart', 'notice' 등
      navigate(`/${page}`);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    alert("로그아웃 되었습니다.");
    navigate("/"); // 로그아웃 후 홈으로 이동
  };

  // 자식 컴포넌트(페이지)들에게 넘겨줄 props 객체
  const contextProps = {
    users,
    setUsers,
    currentUser,
    setCurrentUser,
    onNavigate: handleNavigate,
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header
        onNavigate={handleNavigate}
        currentUser={currentUser}
        onLogout={handleLogout}
      />
      <main className="flex-grow bg-gray-50">
        {/* 👇 자식 페이지들이 이 자리에 렌더링됩니다. context를 이용해 props 전달 */}
        <Outlet context={contextProps} />
      </main>
      <Footer />
    </div>
  );
}
