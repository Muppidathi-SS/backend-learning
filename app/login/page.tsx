"use client";

import { LOGIN_USER } from "@/types/types";
import { postApiData } from "@/utils/apiDataHandler";
import { useState } from "react";
import { useRouter } from "next/navigation";
import ShowToastify from "@/components/ShowToastify";
import { Flip } from "react-toastify";

export default function Login() {
  const router = useRouter();
  const [user, setUser] = useState<LOGIN_USER>({ email: "", password: "" });

  const handleLogin = async () => {
    const response = await postApiData("api/login", user);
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
      </div>
    </>
  );
}
