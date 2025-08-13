"use client";

import useUserStore from "@/store/user-store";
import React from "react";

const HomeView = () => {
  const user = useUserStore();
  console.log(user.currentUser);
  return <div className="text-black">Home</div>;
};

export default HomeView;
