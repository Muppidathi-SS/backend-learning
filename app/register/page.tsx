"use client";

import { useState } from "react";
import { USER } from "@/types/types";
import { postApiData } from "@/utils/apiDataHandler";
import ShowToastify from "@/components/ShowToastify";
import { Flip } from "react-toastify";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();
  const [confirmPassword, setConfirPassword] = useState<string>("");
  const [user, setUser] = useState<USER>({
    name: "",
    email: "",
    password: "",
  });

  const isEmpty = (user: USER) => {
    if (user.name === "" || user.email === "" || user.password === "")
      return true;
    return false;
  };

  const handleRegister = async () => {
    if (!(confirmPassword === user.password)) {
      return ShowToastify({
        type: "error",
        message: "Password is incorrect",
        theme: "colored",
        position: "top-center",
        autoClose: 2000,
        transition: Flip,
      });
    }
    if (isEmpty(user)) {
      return ShowToastify({
        type: "error",
        message: "Fill the required fields",
        theme: "colored",
        position: "top-center",
        autoClose: 2000,
        transition: Flip,
      });
    }
    const response = await postApiData("api/users", user);
    if (!response)
      return ShowToastify({
        message: "Something went wrong",
        type: "error",
        theme: "colored",
        position: "top-center",
        transition: Flip,
      });
    if (response.code === "EMAIL_ALREADY_EXISTS")
      return ShowToastify({
        message: response.message,
        type: "error",
        theme: "colored",
        position: "top-center",
        transition: Flip,
      });
    if (response.success) {
      handleClear();
      return ShowToastify({
        message: response.message,
        type: "success",
        theme: "colored",
        position: "top-center",
        transition: Flip,
      });
    }
    ShowToastify({
      message: response.message || "Registration failed",
      type: "error",
      theme: "colored",
      position: "top-center",
      transition: Flip,
    });
    handleClear();
  };

  const handleClear = () => {
    setUser({ name: "", email: "", password: "" });
    setConfirPassword("");
  };

  return (
    <>
      <div className="h-screen flex flex-col gap-2 justify-center items-center">
        <h1 className="text-[32px]">Register</h1>
        <input
          type="text"
          className="w-120 border border-gray-200 px-3 py-3 text-sm rounded-sm"
          placeholder="Enter Name"
          value={user.name}
          onChange={(e) =>
            setUser({
              ...user,
              name: e.target.value,
            })
          }
        />
        <input
          type="text"
          className="w-120 border border-gray-200 px-3 py-3 text-sm rounded-sm"
          placeholder="Enter Email"
          value={user.email}
          onChange={(e) =>
            setUser({
              ...user,
              email: e.target.value,
            })
          }
        />
        <input
          type="password"
          className="w-120 border border-gray-200 px-3 py-3 text-sm rounded-sm"
          placeholder="Enter Password"
          value={user.password}
          onChange={(e) =>
            setUser({
              ...user,
              password: e.target.value,
            })
          }
        />
        <input
          type="password"
          className="w-120 border border-gray-200 px-3 py-3 text-sm rounded-sm"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirPassword(e.target.value)}
        />
        <div className="w-120 flex flex-col gap-2">
          <button
            className="bg-black text-white px-2 py-2 rounded-md cursor-pointer"
            onClick={handleRegister}
          >
            Register
          </button>
          <button
            className="border border-gray-500 text-gray-500 px-2 py-2 rounded-md cursor-pointer"
            onClick={handleClear}
          >
            Cancel
          </button>
        </div>
        <p className="text-gray-500 mt-2">
          Have an account?{" "}
          <span
            className="text-black hover:text-blue-500 font-medium cursor-pointer underline"
            onClick={() => router.push("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </>
  );
}
