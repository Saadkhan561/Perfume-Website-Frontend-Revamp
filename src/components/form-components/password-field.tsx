import { PasswordFieldProps } from "@/types/interfaces/common";
import React, { FC, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const PasswordField: FC<PasswordFieldProps> = ({
  label,
  placeholder,
  name,
  id,

  error,
  helperText,
  value,
  required = false,
  ...rest
}) => {
  const [showPassword, setShowPassword] = useState<boolean>(false);

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id || name}
          className="flex text-sm font-semibold items-center gap-1"
        >
          {label}
          {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative">
        <Input
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          name={name}
          id={id}
          value={value}
          className={error ? "border-red-500 pr-12" : "pr-12"}
          {...rest}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
          onClick={() => setShowPassword((prev) => !prev)}
        >
          {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
        </Button>
      </div>
      {error && helperText && (
        <p className="mt-1 text-xs text-red-500">{helperText}</p>
      )}
    </div>
  );
};

export default PasswordField;
