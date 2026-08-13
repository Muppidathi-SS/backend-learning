import type { ToastOptions } from "react-toastify";

export type POSTDATA = {
  id: number;
  name: string;
  age: number;
  isvote: boolean;
};

export type USER = {
  name: string;
  email: string;
  password: string;
};

export type LOGIN_USER = {
  email: string;
  password: string;
};

export type TOASTIFY_OPTIONS = {
  message: string;
  type?: "default" | "success" | "info" | "warning" | "error";
  theme?: ToastOptions["theme"];
  position?: ToastOptions["position"];
  transition?: ToastOptions["transition"];
  autoClose?: ToastOptions["autoClose"];
};