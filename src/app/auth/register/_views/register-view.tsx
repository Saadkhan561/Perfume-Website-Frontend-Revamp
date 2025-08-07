"use client";

import Image from "next/image";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { FC, useEffect } from "react";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { MdKeyboardArrowRight } from "react-icons/md";
import logo from "@/../public/svg-icons/perfume-logo.svg";

const RegisterView = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useParams();

  const setQueryParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value); // change or add param
    router.push(`?${params.toString()}`); // use router.replace if you don't want history entry
  };

  useEffect(() => {
    const title = params.login
      ? "Login - Perfume Shop"
      : "Register - Perfume Shop";
    const description = params.login
      ? "Log in to access your perfume collection."
      : "Create an account to get the best perfumes.";
    const keywords = params.login
      ? "perfume login, sign in"
      : "perfume register, sign up";
    const image = params.login ? "/login-og.jpg" : "/register-og.jpg";
    const url = `https://www.perfumeshop.com/register${
      params.login ? "?login=true" : ""
    }`;

    // Set document title
    document.title = title;

    // Utility to set or update a meta tag
    const setMetaTag = (name: string, content: string, isProperty = false) => {
      let meta = document.querySelector(
        isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`
      ) as HTMLMetaElement;

      if (!meta) {
        meta = document.createElement("meta");
        if (isProperty) {
          meta.setAttribute("property", name);
        } else {
          meta.setAttribute("name", name);
        }
        document.head.appendChild(meta);
      }

      meta.setAttribute("content", content);
    };

    // Set meta tags
    setMetaTag("description", description);
    setMetaTag("keywords", keywords);
    setMetaTag("og:title", title, true);
    setMetaTag("og:description", description, true);
    setMetaTag("og:image", image, true);
    setMetaTag("og:url", url, true);
  }, [searchParams]);

  return (
    <div className="flex justify-center items-center border-2 bg-black">
      {/* MAIN DIV FOR FULL SCREEN */}
      <div className="relative w-4/5 h-[640px] rounded-md p-4 shadow-2xl bg-slate-100 md:hidden">
        <div className="flex">
          {/* LOGIN DIV */}
          {/* <Login /> */}
          {/* SIGNUP DIV */}
          {/* <SignUp /> */}
        </div>
        <div
          className={
            params.login === "true"
              ? "absolute top-0 left-0 h-full z-10 w-1/2 rounded-md bg-gray-900 text-white translate-x-full duration-500 flex justify-center items-center text-xl "
              : "absolute top-0 left-0 h-full z-10 w-1/2 rounded-md bg-gray-900 text-white translate-x-0 duration-500 flex justify-center items-center text-xl"
          }
        >
          {params.login !== "true" ? (
            <div className="flex flex-col gap-2 items-center">
              <Image src={logo} alt="Perfume logo" height={200} width={200} />
              <div
                onClick={() => setQueryParam("register", "login")}
                className="flex gap-2 flex-wrap cursor-pointer"
              >
                <div>Already have an account? Login</div>
                <MdKeyboardArrowLeft />
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2 items-center">
              <Image
                src="/images/perfume-logo.svg"
                alt="Perfume logo"
                height={200}
                width={200}
              />
              <div
                onClick={() => setQueryParam("register", "signup")}
                className="flex gap-2 cursor-pointer"
              >
                <MdKeyboardArrowRight />
                <div>Don&#39;t have an account? Sign Up</div>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* MAIN DIV FOR SMALL SCREEN */}
      <div className="w-4/5 register_small_div:w-3/5 register_mini_div:w-4/5 h-[500px] rounded-md shadow-2xl bg-slate-100 register_full_div:hidden">
        {params.login === "true" ? (
          /* LOGIN DIV */
          <div>{/* <Login /> */}</div>
        ) : (
          /* SIGNUP DIV */
          <div>{/* <SignUp /> */}</div>
        )}
      </div>
    </div>
  );
};

export default RegisterView;
