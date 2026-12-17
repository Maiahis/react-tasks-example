import TaskCard from "../components/TaskCard.jsx";
import { useContext } from "react";
import { TaskContext } from "../context/TaskContext.jsx";

function TaskList() {
  const { tasks } = useContext(TaskContext);

  if (tasks.length === 0) {
    return <h1 className="text-white text-center text-4xl font-bold">No hay tareas disponibles</h1>;
  }

  return (
    <div className="grid grid-cols-4 gap-2">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}

export default TaskList;
