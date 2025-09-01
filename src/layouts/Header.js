import React, { useState } from "react";
import { ALL_PRODUCTS } from "../data/products";
//header 페이지 말 그대로 홈페이지 상단에 무엇을 넣어 홈페이지를 꾸밀지 보여주는 페이지로 홈페이지 상단에 대한 것은 여기서 수정하면 됨

const Header = ({ onNavigate, currentUser, onLogout }) => {
  const [activeMenu, setActiveMenu] = useState(null); //useState 컴포넌트의 상태를 관리하기 위해 쓴 코드이다
  //activeMenu에 대한 것은 현재 마우스를 움직일때(작동할때) 그 메뉴가 내가 설정한 값인지 (현재 여기서 내가 설정한 값:Men,Women)이면 다음을 실행
  //아니면 (null)을 줘서 다음 실행 코드를 작동하지 않는 상태로 만들어줌

  return (
    <header className="bg-white sticky top-0 z-40 shadow-md">
      {/* sitcky: 스크롤을 통해 페이지를 위 아래로 옮겨도 상단에 따라오면서 계속 화면에 보이게끔 역활을만들어줌 */}
      <div className="bg-gray-100 py-2">
        <div className="container mx-auto px-6 flex justify-end items-center text-sm space-x-4">
          {currentUser ? (
            <>
              <span>{currentUser.name}님, 환영합니다!</span>
              <button onClick={onLogout} className="hover:underline">
                로그아웃
              </button>
            </>
          ) : (
            <button
              onClick={() => onNavigate("login")}
              className="hover:underline"
            >
              로그인
            </button>
          )}
          {/* 위에 상단에서 로그인에 써져있는것에 대해 다룸 */}
          <button
            onClick={() => onNavigate("cart")}
            className="hover:underline"
          >
            장바구니
          </button>
          <button
            onClick={() => onNavigate("notice")}
            className="hover:underline"
          >
            공지사항
          </button>
        </div>
      </div>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <button
          onClick={() => onNavigate("home")}
          className="text-3xl font-bold text-gray-900"
          style={{ fontSize: "2.5rem", color: "#333" }}
        >
          세미프로젝트 홈페이지
        </button>
        <nav className="hidden md:flex space-x-8 items-center">
          {["Men", "Women"].map((gender) => (
            <div
              key={gender}
              className="relative pb-3"
              onMouseEnter={() => setActiveMenu(gender)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button
                onClick={() => onNavigate("category", { main: gender })}
                className="text-gray-600 hover:text-indigo-600 transition text-lg"
              >
                {gender}
              </button>
              {activeMenu === gender && (
                <div className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-md p-4 w-48">
                  {["Running", "Boots", "Casual", "Lifestyle", "Sandals"]
                    .filter((sub) =>
                      ALL_PRODUCTS.some(
                        (p) =>
                          p.category.main === gender && p.category.sub === sub
                      )
                    )
                    .map((subCategory) => (
                      <button
                        key={subCategory}
                        onClick={() =>
                          onNavigate("category", {
                            main: gender,
                            sub: subCategory,
                          })
                        }
                        className="block w-full text-left px-2 py-1 hover:bg-gray-100"
                      >
                        {subCategory}
                      </button>
                    ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="flex items-center">
          <input
            type="text"
            placeholder="상품검색"
            className="px-3 py-1 border rounded-full text-sm"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
