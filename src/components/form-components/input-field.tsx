import { InputFieldProps } from "@/types/interfaces/common";
import React, { FC } from "react";
import { Input } from "../ui/input";

const InputField: FC<InputFieldProps> = ({
  label,
  placeholder,
  name,
  id,
  error = false,
  helperText,
  value,
  required = false,
  ...rest
}) => {
  return (
    <div className="space-y-1 w-full">
      {label && (
        <label
          htmlFor={id || name}
          className="flex text-sm font-semibold items-center gap-1"
        >
          {label}
          {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <Input
        name={name}
        id={id || name}
        placeholder={placeholder}
        value={value}
        className={error ? "border-red-500 focus-visible:ring-red-500" : ""}
        {...rest}
      />
      {error && helperText && (
        <p className="mt-1 text-xs text-red-500">{helperText}</p>
      )}
    </div>
  );
};

export default InputField;
