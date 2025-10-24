import React from "react";

export default function TdcxModal({ heading, isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <>
      {/* Overlay with blur but no click handler */}
      <div
        className="fixed inset-0 backdrop-blur-sm z-40"
        style={{ backgroundColor: "#00000033", opacity: 0.7 }}
      />

      {/* Modal Box */}
      <div
        className="
          fixed
          top-1/2 left-1/2
          transform -translate-x-1/2 -translate-y-1/2
          bg-background rounded-layout shadow-default
          z-50 opacity-100 p-6 flex flex-col max-w-full max-h-full
        "
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">{heading}</h2>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="text-gray-500 hover:text-gray-800"
          >
            &#10005;
          </button>
        </div>

        {/* Content */}
        <div className="flex-grow">{children}</div>
      </div>
    </>
  );
}
