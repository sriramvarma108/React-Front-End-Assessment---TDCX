import React from "react";
import TdcxCard from "./commonComponents/TdcxCard";
import { PieChart } from "./PieChart";

export default function TaskInfo({
  tasks,
  completedCount,
  lastThreeUpdatedTasks,
}) {
  return (
    <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6 pb-6">
      <TdcxCard shadowType="base">
        <div className="flex flex-col gap-3">
          <p className="text-xl text-textPrimary font-primary font-semibold">
            Tasks Completed
          </p>
          <div className="flex items-baseline">
            <div className="text-primary font-primary font-bold text-[64px]">
              {completedCount}
            </div>
            <div className="flex items-end">
              <div className="font-primary text-textSecondary text-xl">/</div>
              <div className="font-primary text-textSecondary text-xl">
                {tasks.length}
              </div>
            </div>
          </div>
        </div>
      </TdcxCard>
      <TdcxCard shadowType="base">
        <p className="text-xl text-textPrimary font-primary font-semibold">
          Latest Created Taskstest
        </p>
        <ul>
          {lastThreeUpdatedTasks.map((task) => (
            <li
              className={`font-primary text-textSecondary ${
                task.completed ? "line-through text-gray-400" : ""
              }`}
            >
              {task.text}
            </li>
          ))}
        </ul>
      </TdcxCard>
      <TdcxCard shadowType="base">
        <div className="flex items-center justify-center h-full w-full">
          <PieChart pieData={[tasks.length - completedCount, completedCount]} />
        </div>
      </TdcxCard>
    </div>
  );
}
