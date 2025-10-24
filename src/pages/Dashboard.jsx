import { useCallback, useContext, useMemo, useState } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import useTasks from "../hooks/useTasks.js";
import Header from "../components/Header.jsx";
import TaskForm from "../components/TaskForm.jsx";
import TaskList from "../components/TaskList.jsx";
import TaskInfo from "../components/TaskInfo.jsx";
import TdcxModal from "../components/commonComponents/TdcxModal.jsx";
import TaskSecondaryHeader from "../components/TaskSecondaryHeader.jsx";
import NoTask from "../components/NoTask.jsx";

export default function Dashboard() {
  const { logout } = useContext(AuthContext);
  const [taskModalInfo, setTaskModalInfo] = useState({
    isNew: false,
    heading: "",
    isOpen: false,
    text: "",
    taskId: "",
  });
  const [searchText, setSearchText] = useState("");
  const { tasks, addTask, updateTask, deleteTask, toggleComplete } = useTasks();

  const completedCount = tasks.filter((t) => t.completed).length;
  const lastThreeUpdatedTasks = tasks
    .slice()
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, 4);

  const handleClose = useCallback(() => {
    setTaskModalInfo({
      isNew: false,
      heading: "",
      isOpen: false,
      text: "",
      id: "",
    });
  }, [taskModalInfo]);

  const handleCreateEditTask = useCallback(
    (task) => {
      const isNew = task?.id ? false : true;
      setTaskModalInfo({
        isOpen: true,
        heading: isNew ? "+ New Task" : "Edit Task",
        isNew: isNew,
        text: task?.text || "",
        id: task?.id || "",
      });
    },
    [taskModalInfo]
  );

  const handleAddEditTask = useCallback(() => {
    if (taskModalInfo?.id) {
      updateTask(taskModalInfo?.id, taskModalInfo?.text);
    } else {
      addTask(taskModalInfo?.text);
    }
    handleClose();
  }, [taskModalInfo]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) =>
      task.text.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [tasks, searchText]);

  return (
    <div className="min-h-screen flex flex-col gap-6">
      <Header onLogout={logout} />
      <main className="p-4 md:px-28 px-4 flex-1">
        {tasks.length > 0 ? (
          <>
            <TaskInfo
              tasks={tasks}
              completedCount={completedCount}
              lastThreeUpdatedTasks={lastThreeUpdatedTasks}
            />
            <TaskSecondaryHeader
              searchText={searchText}
              setSearchText={setSearchText}
              handleCreateEditTask={handleCreateEditTask}
            />
            <TaskList
              tasks={filteredTasks}
              onDelete={deleteTask}
              onToggle={toggleComplete}
              handleCreateEditTask={handleCreateEditTask}
            />
          </>
        ) : (
          <NoTask handleCreateEditTask={handleCreateEditTask} />
        )}
        <TdcxModal
          heading={taskModalInfo?.heading}
          isOpen={taskModalInfo?.isOpen}
          onClose={handleClose}
        >
          <TaskForm
            onAdd={handleAddEditTask}
            buttonText={taskModalInfo?.heading}
            text={taskModalInfo?.text}
            handleTextChange={(text) =>
              setTaskModalInfo({ ...taskModalInfo, text: text })
            }
          />
        </TdcxModal>
      </main>
    </div>
  );
}
