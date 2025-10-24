import React from "react";

export default function TdcxButton({ type, text, onClick }) {
  return (
    <button
      type={type}
      className="w-full bg-primary text-sm font-primary text-textWhite rounded-component h-10"
      onClick={type === "submit" ? () => {} : onClick}
    >
      {text}
    </button>
  );
}
