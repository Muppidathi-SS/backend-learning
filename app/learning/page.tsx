"use client";

import { fetchApiData, postApiData } from "@/utils/apiDataHandler";
import { useState } from "react";

export default function Home() {
  const [id, setId] = useState<number>(0);
  const handleGET = async () => {
    try {
      const response = await fetchApiData("/api/students");
      console.log(response);
      setId(response.length + 1);
    } catch (error) {
      console.error(error);
    }
  };

  const handlePOST = async () => {
    try {
      let student = {
        id: id,
        name: "Sample",
        age: 23,
        isvote: true,
      };
      console.log("DATA:", student);
      const response = await postApiData("/api/students", student);
      handleGET();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex flex-col flex-1 gap-2 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1>Learning Page</h1>
      <button
        className="border border-blue-400 text-blue-400 rounded-sm px-2 py-1 cursor-pointer"
        onClick={handleGET}
      >
        GET API
      </button>
      <button
        className="border border-green-700 text-green-700 rounded-sm px-2 py-1 cursor-pointer"
        onClick={handlePOST}
      >
        POST API
      </button>
    </div>
  );
}
