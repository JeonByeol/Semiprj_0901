import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";

const LoginPage = () => {
  const { onNavigate, setUsers, users, setCurrentUser } = useOutletContext();
  const [isLoginView, setIsLoginView] = useState(true);
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    const foundUser = users.find(
      (user) => user.id === id && user.password === password
    );
    if (foundUser) {
      setCurrentUser(foundUser);
      onNavigate("home");
    } else {
      setError("아이디 또는 비밀번호가 일치하지 않습니다.");
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");
    if (users.some((user) => user.id === id)) {
      setError("이미 사용 중인 아이디입니다.");
      return;
    }
    const newUser = { id, password, name };
    setUsers([...users, newUser]);
    alert("회원가입이 완료되었습니다. 로그인 해주세요.");
    setIsLoginView(true);
  };

  return (
    <div className="container mx-auto max-w-md py-16">
      <h2 className="text-3xl font-bold text-center mb-8">
        {isLoginView ? "로그인" : "회원가입"}
      </h2>
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}
      {isLoginView ? (
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block mb-1">아이디</label>
            <input
              type="text"
              value={id}
              onChange={(e) => setId(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block mb-1">비밀번호</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-md hover:bg-indigo-700 transition"
          >
            로그인
          </button>
          <p className="text-center text-sm">
            계정이 없으신가요?{" "}
            <button
              type="button"
              onClick={() => {
                setIsLoginView(false);
                setError("");
              }}
              className="text-indigo-600 hover:underline"
            >
              회원가입
            </button>
          </p>
        </form>
      ) : (
        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block mb-1">아이디</label>
            <input
              type="text"
              value={id}
              onChange={(e) => setId(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block mb-1">비밀번호</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block mb-1">이름</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-md hover:bg-indigo-700 transition"
          >
            가입하기
          </button>
          <p className="text-center text-sm">
            이미 계정이 있으신가요?{" "}
            <button
              type="button"
              onClick={() => {
                setIsLoginView(true);
                setError("");
              }}
              className="text-indigo-600 hover:underline"
            >
              로그인
            </button>
          </p>
        </form>
      )}
    </div>
  );
};

export default LoginPage;
