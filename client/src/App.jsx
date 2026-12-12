import React, { useEffect } from "react";
import SignUp from "./auth/SignUp";
import { Routes, Route, useNavigate } from "react-router-dom";
import Login from "./auth/Login";
import { useStore } from "./store/zustand";
import Home from "./pages/Home";
import Admin from "./admin/Admin";
import { useCookies } from "react-cookie";
import { jwtDecode } from "jwt-decode";
import { ToastContainer } from "react-toastify";
export default function App() {
  const setIsAdmin = useStore((state) => state.setIsAdmin);
  const setIsLogin = useStore((state) => state.setIsLogin);

  const isLogin = useStore((state) => state.isLogin);
  const isAdmin = useStore((state) => state.isAdmin);

  const navigate = useNavigate();
  const [cookies, setCookie, removeCookie] = useCookies(["token"]);
  useEffect(() => {
    try {
      let decode = jwtDecode(cookies.token);
      setIsLogin(true);
      setIsAdmin(decode.role);
      if (decode.role == "admin") {
        navigate("/");
      } else if (decode.role == "user") {
        navigate("/home");
      }
    } catch (err) {
      setIsLogin(false);
      navigate("/");
    }
  }, []);

  return (
    <div>
      <ToastContainer/>
      <Routes>
        {!isLogin ? (
          <Route
            path="/*"
            element={
              <Routes>
                <Route path="/" element={<SignUp />} />
                <Route path="/login" element={<Login />} />
              </Routes>
            }
          />
        ) : isAdmin == "user" ? (
          <Route
            path="/*"
            element={
              <Routes>
                <Route path="/home" element={<Home />} />
              </Routes>
            }
          />
        ) : (
          <Route path="/*" element={<Admin />} />
        )}
      </Routes>
    </div>
  );
}
