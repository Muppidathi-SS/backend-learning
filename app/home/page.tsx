"use client";
import { useEffect, useState } from "react";

export default function Hoem() {
  const [userName, setUserName] = useState("");
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleLogout = async () => {
    const response = await fetch("/api/auth/logout", {
      method: "POST",
    });
    if (response.ok) {
      localStorage.removeItem("userName");
      window.location.replace("/login?logout=true");
    }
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
          onClick={() => setIsOpen(true)}
        >
          Logout
        </button>
      </div>
      {isOpen ? (
        <div className="fixed inset-0 flex items-end justify-end p-3 bg-white/70">
          <div className="bg-white border border-gray-100 shadow-2xl rounded-lg  flex flex-col justify-center items-center px-10 py-4">
            <p>Are you sure want to logout?</p>
            <div className="mt-3 flex gap-3">
              <button
                className="bg-black text-white border border-black px-4 py-2 rounded-md cursor-pointer"
                onClick={handleLogout}
              >
                Okay
              </button>
              <button
                className="bg-white text-gray-400 border border-gray-300 px-4 py-2 rounded-md cursor-pointer"
                onClick={() => setIsOpen(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
