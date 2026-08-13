"use client";

import { useEffect, useState } from "react";
import { USER } from "@/types/learning";
import { fetchApiData, postApiData } from "@/utils/apiDataHandler";

export default function Login() {
  const [user, setUser] = useState<USER>({
    name: "",
    email: "",
    password: "",
  });
  const [confirmPassword, setConfirPassword] = useState<string>("");

  const handleGetAllUsers = async () => {
    const response = await fetchApiData("api/login");
    console.log("GET Response", response);
  };

  const handleRegister = async () => {
    console.log("Details :", user, confirmPassword);
    const response = await postApiData("api/users", user);
    console.log("POST Response", response);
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
        <h1>Login</h1>
        <input
          type="text"
          className="border border-gray-200 px-2 py-1 rounded-sm"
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
          className="border border-gray-200 px-2 py-1 rounded-sm"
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
          className="border border-gray-200 px-2 py-1 rounded-sm"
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
          className="border border-gray-200 px-2 py-1 rounded-sm"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirPassword(e.target.value)}
        />
        <div className="flex gap-2">
          <button
            className="bg-black text-white px-2 py-1 rounded-sm cursor-pointer"
            onClick={handleRegister}
          >
            Register
          </button>
          <button
            className="border border-gray-500 text-gray-500 px-2 py-1 rounded-sm cursor-pointer"
            onClick={handleClear}
          >
            Cancel
          </button>
          <button
            className="bg-black text-white px-2 py-1 rounded-sm cursor-pointer"
            onClick={handleGetAllUsers}
          >
            GET All Users
          </button>
        </div>
      </div>
    </>
  );
}
