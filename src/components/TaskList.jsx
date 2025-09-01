import TaskCard from "./TaskCard";

export default function TaskList({ tasks, view, onEdit, onDelete, onToggle }) {
  if (!tasks.length) {
    return (
      <div className="p-6 text-center text-gray-500">No tasks available.</div>
    );
  }

  return (
    <div
      className={
        view === "grid"
          ? "p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          : "p-4 flex flex-col space-y-4"
      }
    >
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={() => onEdit(task)}
          onDelete={() => onDelete(task.id)}
          onToggle={() =>
            onToggle(task.id,task)
          }
        />
      ))}
    </div>
  );
}