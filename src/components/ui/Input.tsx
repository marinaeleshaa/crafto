"use client";
import { Icon } from "@iconify/react";
import PasswordToggle from "../shared/PasswordToggle";
import { useId, useMemo, useState } from "react";

interface InputProps {
  id?: string;
  type?: "text" | "password";
  placeholder?: string;
  label?: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  hint?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Input = (props: InputProps) => {
  const {
    id,
    type = "text",
    placeholder = "placeholder",
    label = "label",
    name,
    required,
    disabled,
    error,
    hint,
    value,
    onChange,
  } = props;
  const [showPassword, setShowPassword] = useState(false);
  //   ** will be used in the future with rhf
  const [focused, setFocused] = useState(false);
  const [internalValue, setInternalValue] = useState("");
  const currentValue = value ?? internalValue;

  const generatedId = useId();
  const inputId = id ?? generatedId;

  const inputType = useMemo(() => {
    if (type === "password") {
      return showPassword ? "text" : "password";
    }
    return type;
  }, [type, showPassword]);

  const togglePassword = () => setShowPassword((p) => !p);
  const shouldFloat = !!currentValue || focused;

  const inputClasses = useMemo(() => {
    const cases = {
      base: "w-full px-4 py-3 rounded-xl transition-all outline-none duration-200 focus:ring-pop/30 focus:outline-none focus:ring-3",
      normal:
        "border-gray-300 bg-secondary/80 text-secondary-foreground placeholder-foreground/60 focus:border-blue-500 focus:ring-blue-500",
      error:
        "border-pop bg-secondary text-secondary-foreground placeholder-pop focus:border-pop focus:ring-pop",
      disabled: "bg-secondary cursor-not-allowed opacity-60",
    };
    if (disabled) return `${cases.base} ${cases.disabled}`;
    if (error) return `${cases.base} ${cases.error}`;
    return `${cases.base} ${cases.normal}`;
  }, [disabled, error]);

  const labelClasses = useMemo(() => {
    const cases = {
      base: "text-sm opacity-0 font-medium absolute  pointer-events-none transition-all duration-500 ease-in-out ",
      color: "text-foreground/90!",
      floated: "-top-6 left-1 opacity-100 text-lg",
      resting: "top-3 left-4 text-sm",
    };
    return `${cases.base} ${cases.color} ${shouldFloat ? cases.floated : cases.resting}`;
  }, [shouldFloat]);

  const onValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;

    setInternalValue(newValue); // internal update
    onChange?.(e); // notify parent لو موجود
  };

  return (
    <div className="w-full">
      <div className="relative">
        {label && (
          <label htmlFor={inputId} className={labelClasses}>
            {label}
          </label>
        )}

        <div className="relative">
          <input
            id={inputId}
            type={inputType}
            name={name}
            placeholder={placeholder}
            value={currentValue}
            disabled={disabled}
            className={`${inputClasses} ${type === "password" && "pr-12!"}`}
            onChange={onValueChange}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />

          {type === "password" && (
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2 cursor-pointer">
              <PasswordToggle show={showPassword} onToggle={togglePassword} />
            </div>
          )}

          {type === "text" && error && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <Icon icon="clarity:error-solid" width="36" height="36" />
            </div>
          )}
        </div>
      </div>

      {error && <div className="mt-2 text-sm text-pop">{error}</div>}
      {hint && !error && (
        <div className="mt-2 text-sm text-foreground/60">{hint}</div>
      )}
    </div>
  );
};

export default Input;
