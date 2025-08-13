import Image from "next/image";
import React from "react";
import logo from "@/../public/svg-icons/perfume-logo.svg";
import { CiShoppingCart } from "react-icons/ci";
import useUserStore from "@/store/user-store";
import { AiOutlineUser } from "react-icons/ai";
import Link from "next/link";
import { useGetParentCategories } from "@/app/(home)/_queries/get-parent-categories.query";

const Header = () => {
  // fetch parent categories
  const { data } = useGetParentCategories();

  const user = useUserStore();
  //   const cart = use
  return (
    <div className="flex flex-col items-center">
      <div className="p-4 flex justify-between w-4/5">
        <div className="mx-auto">
          <Image src={logo} alt="logo-img" height={200} width={200} />
        </div>
        <div className="flex gap-4 items-center">
          <div className="border border-black p-1 pt-2 rounded-t-3xl relative">
            <CiShoppingCart size={20} />
            <div className="p-1 rounded-full font-semibold text-xs absolute -top-2 -right-2 bg-black text-white">
              1
            </div>
          </div>
          {user ? (
            <div className="border border-black p-1 pt-2 rounded-t-3xl">
              <AiOutlineUser size={20} />
            </div>
          ) : (
            <div className="flex items-center">
              <Link href="/auth/register?login=true">Login</Link>/
              <Link href="/auth/register">Signup</Link>
            </div>
          )}
        </div>
      </div>
      <div className="text-app uppercase flex items-center gap-6 font-semibold">
        <Link href="/" className="hover:border-b border-app duration-100 pb-1">
          Home
        </Link>
        <Link href="#" className="hover:border-b border-app duration-100 pb-1">
          Categories
        </Link>
        {data?.map((category) => (
          <Link
            key={category._id}
            href="#"
            className="hover:border-b border-app duration-100 pb-1"
          >
            {category.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Header;
