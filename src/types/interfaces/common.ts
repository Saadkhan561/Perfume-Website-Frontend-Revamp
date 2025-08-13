import { Value } from "react-phone-number-input";

export interface InputFieldProps {
  label?: string;
  placeholder?: string;
  name: string;
  id?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  error?: boolean;
  helperText?: string;
  value?: string;
  required?: boolean;
  type?: string;
}

export interface PhoneNumberFieldProps
  extends Omit<InputFieldProps, "onChange" | "value"> {
  value: Value | undefined;
  onChange: (value: Value | undefined) => void;
}

export interface PasswordFieldProps {
  label?: string;
  placeholder?: string;
  name: string;
  id?: string;
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  error?: boolean;
  helperText?: string;
  required?: boolean;
}
