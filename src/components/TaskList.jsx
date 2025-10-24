import TdcxCard from "./commonComponents/TdcxCard";

export default function TaskList({
  tasks,
  onDelete,
  onToggle,
  handleCreateEditTask,
}) {
  if (tasks.length === 0)
    return (
      <TdcxCard>
        <p className="text-center text-gray-500 ">No tasks yet.</p>
      </TdcxCard>
    );

  return (
    <TdcxCard>
      {tasks.map((task, index) => (
        <div
          key={task.id}
          className={`flex justify-between items-center h-[72px] ${
            tasks.length !== index + 1 ? "border-b-2 border-borderColor" : ""
          }`}
        >
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggle(task.id)}
              className="w-5 h-5"
            />
            <span
              className={`text-xl font-primary  ${
                task.completed
                  ? "line-through text-textPrimary"
                  : "text-primary"
              }`}
            >
              {task.text}
            </span>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => handleCreateEditTask(task)}
              className="text-blue-500 hover:underline text-sm"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16.443"
                height="16.443"
                viewBox="0 0 16.443 16.443"
                fill="#647278"
              >
                <defs></defs>
                <path
                  class="a"
                  d="M8.989,3.007l4,4-9,9h-3a1.029,1.029,0,0,1-1-1v-3Zm7-1-2-2a1.358,1.358,0,0,0-2,0l-2,2,4,4,2-2A1.358,1.358,0,0,0,15.989,2.007Z"
                  transform="translate(0.014 0.433)"
                />
              </svg>
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="text-red-500 hover:underline text-sm"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="18.13"
                viewBox="0 0 16 18.13"
                fill="#647278"
              >
                <defs></defs>
                <path
                  class="a"
                  d="M15,1H11V0c-.145-.291-.675,0-1,0H6c-.325,0-.857-.292-1,0V1H1A1.577,1.577,0,0,0,0,2V3c0,.316.684,0,1,0H15c.316,0,1,.316,1,0V2A1.577,1.577,0,0,0,15,1ZM2,17c.057.9,1.095,1,2,1h8c.9,0,1.943-.1,2-1L15,5H1Z"
                  transform="translate(0 0.13)"
                />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </TdcxCard>
  );
}
