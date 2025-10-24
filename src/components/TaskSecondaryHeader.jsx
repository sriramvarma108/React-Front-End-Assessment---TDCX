import React from "react";
import TdcxInput from "./commonComponents/TdcxInput";
import TdcxButton from "./commonComponents/TdcxButton";

export default function TaskSecondaryHeader({
  searchText,
  setSearchText,
  handleCreateEditTask,
}) {
  return (
    <div className="flex md:flex-row flex-col justify-between items-center flex-wrap gap-3 pb-6">
      <div className="text-xl font-primary text-textPrimary">Tasks</div>
      <div className="flex flex-wrap gap-3 md:w-auto w-full">
        <div className="md:w-[244px] w-full">
          <TdcxInput
            value={searchText}
            onChange={setSearchText}
            placeholder="Search by task name"
          />
        </div>
        <div className="md:w-[124px] w-full">
          <TdcxButton text="+ New Task" onClick={handleCreateEditTask} />
        </div>
      </div>
    </div>
  );
}
