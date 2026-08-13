"use client";

import { useEffect, useState } from "react";
import { USER } from "@/types/types";
import { fetchApiData, postApiData } from "@/utils/apiDataHandler";
import ShowToastify from "@/components/ShowToastify";
import { Flip, Zoom } from "react-toastify";

export default function Register() {
  const [confirmPassword, setConfirPassword] = useState<string>("");
  const [user, setUser] = useState<USER>({
    name: "",
    email: "",
    password: "",
  });

  const isEmpty = (user: USER) => {
    if (user.name === "" || user.email === "" || user.password === "")
      return true;
    console.log("All filled", user);
    return false;
  };

  const handleGetAllUsers = async () => {
    const response = await fetchApiData("api/login");
    console.log("GET Response", response);
  };

  const handleRegister = async () => {
    console.log("Details :", user, confirmPassword);
    if (!(confirmPassword === user.password)) {
      console.log("Password is Incorrect");
      return ShowToastify({
        type: "error",
        message: "Password is incorrect",
        theme: "colored",
        position: "top-center",
        autoClose: 2000,
        transition: Zoom,
      });
    }
    if (isEmpty(user)) {
      console.log("Fill the required fields");
      return ShowToastify({
        type: "error",
        message: "Fill the required fields",
        theme: "colored",
        position: "top-center",
        autoClose: 2000,
        transition: Zoom,
      });
    }
    const response = await postApiData("api/users", user);
    if (!response)
      return ShowToastify({
        message: "Something went wrong",
        type: "error",
        theme: "colored",
        position: "top-center",
        transition: Zoom,
      });
    if (response.code === "EMAIL_ALREADY_EXISTS")
      return ShowToastify({
        message: response.message,
        type: "error",
        theme: "colored",
        position: "top-center",
        transition: Zoom,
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
      transition: Zoom,
    });
    handleClear();
  };

  const handleClear = () => {
    setUser({ name: "", email: "", password: "" });
    setConfirPassword("");
  };

  useEffect(() => {
    handleGetAllUsers();
  }, []);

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
          {/* <button
            className="bg-black text-white px-2 py-2 rounded-md cursor-pointer"
            onClick={handleGetAllUsers}
          >
            Get all users
          </button> */}
        </div>
      </div>
    </>
  );
}
