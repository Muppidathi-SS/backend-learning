import { LOGIN_USER, POSTDATA, USER } from "@/types/types";

export async function fetchApiData(path: string) {
  try {
    const response = await fetch(path);
    return response.json();
  } catch (error) {
    console.error(error);
  }
}

export async function postApiData(
  path: string,
  body: POSTDATA | USER | LOGIN_USER,
) {
  try {
    const response = await fetch(path, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    return await response.json();
  } catch (error) {
    console.error(error);
  }
}
