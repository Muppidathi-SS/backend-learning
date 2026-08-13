"use client";

export default function Login() {
  return (
    <>
      <div className="h-screen flex flex-col gap-2 justify-center items-center">
        <h1 className="text-[32px]">Login</h1>
        <input
          type="text"
          className="w-120 border border-gray-200 px-3 py-3 text-sm rounded-sm"
          placeholder="Enter Email"
        />
        <input
          type="password"
          className="w-120 border border-gray-200 px-3 py-3 text-sm rounded-sm"
          placeholder="Enter Password"
        />
        <div className="w-120 flex flex-col gap-2">
          <button
            className="bg-black text-white px-2 py-2 rounded-md cursor-pointer"
          >
            Login
          </button>
          <button
            className="border border-gray-500 text-gray-500 px-2 py-2 rounded-md cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </div>
    </>
  );
}
