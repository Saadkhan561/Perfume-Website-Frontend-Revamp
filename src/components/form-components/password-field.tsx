import { PasswordFieldProps } from "@/types/interfaces/common";
import { FC, useState } from "react";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";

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
    <div className="w-full space-y-1">
      {label && (
        <label
          htmlFor={id || name}
          className="flex text-sm font-semibold items-center gap-1"
        >
          {label}
          {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="flex items-center gap-2 border rounded-md px-3 py-1 focus-within:border-primary focus-within:ring-ring/50 duration-100 text-sm">
        <input
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          name={name}
          id={id}
          value={value}
          className="flex-1 focus:outline-none"
          {...rest}
        />
        <span
          onClick={() => setShowPassword(!showPassword)}
          className="cursor-pointer"
        >
          {showPassword ? <IoMdEyeOff /> : <IoMdEye />}
        </span>
      </div>
      {error && helperText && (
        <p className="mt-1 text-xs text-red-500">{helperText}</p>
      )}
    </div>
  );
};

export default PasswordField;
