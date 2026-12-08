"use server";
import { AES } from "crypto-js";
import { cookies } from "next/headers";

// @ts-ignore
export const loginSigapok = async (body) => {
  const account = {
    username: process.env.NEXT_PUBLIC_GAPOK_USERNAME,
    password: process.env.NEXT_PUBLIC_GAPOK_PASSWORD,
    kddati1: process.env.NEXT_PUBLIC_GAPOK_KDDATI1,
    kddati2: process.env.NEXT_PUBLIC_GAPOK_KDDATI2,
  };
  try {
    const getUserSigapok = await fetch(
      `${process.env.NEXT_PUBLIC_GAPOK_BASE_URL}/${process.env.NEXT_PUBLIC_GAPOK_PATH}/login`,
      {
        method: "POST",
        cache: "no-store",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        // @ts-ignore
        body: new URLSearchParams(account),
      }
    );

    const response = await getUserSigapok.json();
    console.error("Response from loginSigapok:", response);
    if (response.success === true) {
      cookies().set(
        "USER_GAPOK",
        AES.encrypt(JSON.stringify(response), "Bkpsdm@6811#").toString(),
        {
          maxAge: 3600,
        }
      );
    }
    return response;
  } catch (err) {
    console.error("Error Server:", err);
    return {
      status: false,
      message: `Gagal menghubungkan ke server ${process.env.NEXT_PUBLIC_GAPOK_BASE_URL} (${err})`,
      data: [],
    };
  }
};
