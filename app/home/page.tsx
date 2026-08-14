"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Hoem() {
  const router = useRouter();
  const [userName, setUserName] = useState("");

  const handleLogout = async () => {
    await fetch("/api/auth/logout", {
      method: "POST",
    });
    localStorage.removeItem("userName");
    window.location.replace("/login");
  };

  useEffect(() => {
    const name = localStorage.getItem("userName");
    if (name) setUserName(name);

    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted || !document.cookie.includes("auth_token")) {
        window.location.replace("/login");
      }
    };

    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  return (
    <>
      <div className="h-screen flex flex-col justify-center items-center">
        <h1 className="text-[32px]">Welcome {userName}</h1>
        <p className="text-[19px] text-gray-500">Nice to Meet you!</p>
        <button
          className="mt-3 bg-black text-white px-5 py-2 rounded-md cursor-pointer"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </>
  );
}
