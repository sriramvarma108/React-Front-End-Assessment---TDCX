import React from "react";

export default function TdcxCard({ shadowType, customClass, children }) {
  const getShawType = (shadowType) => {
    const types = {
      base: "shadow-base",
      normal: "shadow-normal",
    };
    if (shadowType && types[shadowType]) {
      return types[shadowType];
    }
    return "shadow-default";
  };
  return (
    <div
      className={`bg-background rounded-layout p-6 ${getShawType(
        shadowType
      )} ${customClass}`}
    >
      {children}
    </div>
  );
}
