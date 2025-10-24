import React from "react";
import TdcxCard from "./commonComponents/TdcxCard";
import TdcxButton from "./commonComponents/TdcxButton";

export default function NoTask({ handleCreateEditTask }) {
  return (
    <div className="w-full flex justify-center items-center">
      <TdcxCard shadowType="base" customClass="w-[304px]">
        <div className="flex flex-col gap-3">
          <p className="text-xl text-textPrimary font-primary font-semibold">
            You have no task
          </p>
          <TdcxButton text="+ New Task" onClick={handleCreateEditTask} />
        </div>
      </TdcxCard>
    </div>
  );
}
