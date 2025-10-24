import { useState } from "react";
import TdcxButton from "../components/commonComponents/TdcxButton";
import TdcxInput from "../components/commonComponents/TdcxInput";

export default function TaskForm({
  onAdd,
  buttonText,
  text,
  handleTextChange,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <TdcxInput
        type="text"
        placeholder="Task Name"
        value={text}
        onChange={handleTextChange}
      />
      <TdcxButton text={buttonText} type="submit" />
    </form>
  );
}
