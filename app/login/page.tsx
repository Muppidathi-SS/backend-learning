"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Flip } from "react-toastify";
import { LOGIN_USER } from "@/types/types";
import { postApiData } from "@/utils/apiDataHandler";
import ShowToastify from "@/components/ShowToastify";

export default function Login() {
  const router = useRouter();
  const [user, setUser] = useState<LOGIN_USER>({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    if (searchParams.get("expired") === "true") {
      console.log("Your session expired");
    }
    if (searchParams.get("logout") === "true") {
      ShowToastify({
        message: "Logout Successfully",
        type: "success",
        theme: "colored",
        position: "top-center",
        transition: Flip,
      });
    }
  }, []);

  const handleLogin = async () => {
    try {
      setIsLoading(true);
      const response = await postApiData("api/auth/login", user);

      if (response.success) {
        localStorage.setItem("userName", response.data.name);
        ShowToastify({
          message: response.message,
          type: "success",
          theme: "colored",
          position: "top-center",
          transition: Flip,
        });
        router.push("/home");
        return;
      }
      if (response.code === "USER_NOT_FOUND") {
        handleClear();
        return ShowToastify({
          message: "User Not Found",
          type: "error",
          theme: "colored",
          position: "top-center",
          transition: Flip,
        });
      }
      if (response.code === "INVALID_CREDENTIALS") {
        return ShowToastify({
          message: "Invalid Credentials",
          type: "error",
          theme: "colored",
          position: "top-center",
          transition: Flip,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setUser({ email: "", password: "" });
  };

  return (
    <>
      <div className="h-screen flex flex-col gap-2 justify-center items-center">
        <h1 className="text-[32px]">Login</h1>
        <input
          type="text"
          className="w-120 border border-gray-200 px-3 py-3 text-sm rounded-sm"
          placeholder="Enter Email"
          value={user.email}
          onChange={(e) => {
            setUser({
              ...user,
              email: e.target.value,
            });
          }}
        />
        <input
          type="password"
          className="w-120 border border-gray-200 px-3 py-3 text-sm rounded-sm"
          placeholder="Enter Password"
          value={user.password}
          onChange={(e) => {
            setUser({
              ...user,
              password: e.target.value,
            });
          }}
        />
        <div className="w-120 flex flex-col gap-2">
          <button
            className="bg-black text-white px-2 py-2 rounded-md cursor-pointer"
            onClick={handleLogin}
          >
            Login
          </button>
          <button
            className="border border-gray-500 text-gray-500 px-2 py-2 rounded-md cursor-pointer"
            onClick={handleClear}
          >
            Cancel
          </button>
        </div>
        <p className="text-gray-500 mt-2">
          Don't have an account?{" "}
          <span
            className="text-black hover:text-blue-500 font-medium cursor-pointer underline"
            onClick={() => router.push("/register")}
          >
            Register
          </span>
        </p>
      </div>
    </>
  );
}
