import React from "react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return <div className="screen border-2 border-black">{children}</div>;
};

export default AuthLayout;
