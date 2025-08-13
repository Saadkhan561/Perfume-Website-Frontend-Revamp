import { PhoneNumberFieldProps } from "@/types/interfaces/common";
import { FC } from "react";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

const PhoneNumberField: FC<PhoneNumberFieldProps> = ({
  label,
  placeholder,
  name,
  id,
  error = false,
  helperText,
  required = false,
  onChange,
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
      <PhoneInput
        placeholder={placeholder ?? 'Enter phone number'}
        defaultCountry="US"
        international
        onChange={onChange}
        {...rest}
      />
      {error && helperText && (
        <p className="mt-1 text-xs text-red-500">{helperText}</p>
      )}
    </div>
  );
};

export default PhoneNumberField;
