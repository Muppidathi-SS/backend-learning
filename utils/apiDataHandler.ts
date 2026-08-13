import { POSTDATA, USER } from "@/types/learning";

export async function fetchApiData(path: string) {
  try {
    const response = await fetch(path);
    return response.json();
  } catch (error) {
    console.error(error);
  }
}

export async function postApiData(path: string, body: POSTDATA | USER) {
  try {
    const response = await fetch(path, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    return response.json();
  } catch (error) {
    console.error(error);
  }
}