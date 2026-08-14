"use client";
import { useEffect, useState } from "react";

export default function Hoem() {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const name = localStorage.getItem("userName");
    if (name) setUserName(name);
  }, []);

  return (
    <>
      <div className="h-screen flex flex-col justify-center items-center">
        <h1 className="text-[32px]">Welcome {userName}</h1>
        <p className="text-[19px] text-gray-500">Nice to Meet you!</p>
        <button
          className="mt-3 bg-black text-white px-5 py-2 rounded-md cursor-pointer"
        >
          Logout
        </button>
      </div>
    </>
  );
}
