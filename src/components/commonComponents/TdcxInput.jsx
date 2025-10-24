import React from "react";

export default function TdcxInput({ value, onChange, placeholder, type }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="p-2 rounded-component w-full outline-none bg-componentBackground placeholder-placeholder font-primary"
    />
  );
}
