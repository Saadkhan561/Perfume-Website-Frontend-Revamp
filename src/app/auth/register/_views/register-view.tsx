"use client";

import logo from "@/../public/svg-icons/perfume-logo.svg";
import Image from "next/image";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import Login from "../_components/login";
import SignUp from "../_components/sign-up";

const RegisterView = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useParams();

  const setQueryParam = (key: string, value: string) => {
    if ([...searchParams].length === 1) {
      router.push(window.location.pathname);
    } else {
      const params = new URLSearchParams(searchParams.toString());
      params.set(key, value);
      router.push(`?${params.toString()}`);
    }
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
        isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`,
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

  const param = searchParams.get("login");
  console.log({ param });

  return (
    <div className="flex justify-center items-center min-h-screen">
      {/* MAIN DIV FOR FULL SCREEN */}
      <div className="relative w-4/5 h-[640px] rounded-md p-4 shadow-2xl bg-slate-100 ">
        <div className="grid grid-cols-2 h-full">
          {/* LOGIN DIV */}
          <Login />
          {/* SIGNUP DIV */}
          <SignUp />
        </div>
        <div
          className={`register-div ${
            param === "true" ? "translate-x-full" : "translate-x-0"
          }`}
        >
          {param === "true" ? (
            <div className="flex flex-col gap-2 items-center">
              <Image src={logo} alt="Perfume logo" height={200} width={200} />
              <div
                onClick={() => setQueryParam("login", "")}
                className="flex gap-2 flex-wrap cursor-pointer items-center"
              >
                <MdKeyboardArrowLeft />
                <div>Don&#39;t have an account? Sign Up</div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2 items-center">
              <Image src={logo} alt="Perfume logo" height={200} width={200} />
              <div
                onClick={() => setQueryParam("login", "true")}
                className="flex gap-2 cursor-pointer items-center"
              >
                <div>Already have an account? Login</div>
                <MdKeyboardArrowRight />
              </div>
            </div>
          )}
        </div>
      </div>
      {/* MAIN DIV FOR SMALL SCREEN */}
      <div className="w-4/5 register_small_div:w-3/5 register_mini_div:w-4/5 h-[500px] rounded-md shadow-2xl bg-slate-100 md:hidden">
        {param === "true" ? (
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
