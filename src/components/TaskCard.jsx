export default function TaskCard({ task, onEdit, onDelete, onToggle }) {
  return (
    <div className="bg-white shadow p-4 rounded-lg">
      <h2 className="font-bold">{task.title}</h2>
      <p>{task.description}</p>
      <p className="text-sm text-gray-500">Due: {task.dueDate}</p>
      <p className={`mt-2 font-semibold ${task.status === "Completed" ? "text-green-600" : "text-red-600"}`}>
        {task.status}
      </p>
      <div className="flex space-x-2 mt-4">
        <button onClick={onEdit} className="px-2 py-1 bg-yellow-500 text-white rounded">Edit</button>
        <button onClick={onDelete} className="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
        <button onClick={onToggle} className="px-2 py-1 bg-green-500 text-white rounded">
          {task.status === "Completed" ? "Mark Pending" : "Mark Completed"}
        </button>
      </div>
    </div>
  );
}