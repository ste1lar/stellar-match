"use client";

import { useState } from "react";
import { Search } from "lucide-react";

type Props = {
  placeholder: string;
  label: string;
  id?: string;
  helperText?: string;
  value?: string;
  onValueChange?: (v: string) => void;
};

export default function SearchInput({
  placeholder,
  label,
  id = "search-input",
  helperText,
  value: controlledValue,
  onValueChange,
}: Props) {
  const [internalValue, setInternalValue] = useState("");
  const isControlled =
    controlledValue !== undefined && onValueChange !== undefined;
  const value = isControlled ? controlledValue : internalValue;
  const setValue = isControlled ? onValueChange : setInternalValue;

  return (
    <div className="w-full">
      <div
        className="group w-full h-10 bg-gray3 rounded-lg flex items-center gap-3 px-3 border border-transparent transition-colors focus-within:border-gray1"
        role="group"
        aria-describedby={helperText ? `${id}-helper` : undefined}
      >
        <label htmlFor={id} className="sr-only">
          {label}
        </label>

        <Search className="size-5 shrink-0 text-grayIcon" aria-hidden />

        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className="flex-1 min-w-0 text-base font-outfit font-normal text-black bg-transparent border-0 placeholder:text-gray1 py-2 outline-none"
          aria-invalid={false}
        />
      </div>

      {helperText ? (
        <p id={`${id}-helper`} className="text-xs text-gray1 mt-2">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
