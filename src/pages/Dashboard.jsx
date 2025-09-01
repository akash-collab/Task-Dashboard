import { useEffect, useState } from "react";
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ModalForm from "../components/ModalForm";
import TaskList from "../components/TaskList";
import ProfileForm from "../components/ProfileForm";

export default function Dashboard({ filter = "all" }) {
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editTask, setEditTask] = useState(null);

  const [view, setView] = useState("grid");

  // Fetch tasks
  const fetchTasks = async () => {
    const querySnapshot = await getDocs(collection(db, "tasks"));
    setTasks(querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add task
  const addTask = async (task) => {
    const newTask = { ...task, status: task.status || "Pending" };
    await addDoc(collection(db, "tasks"), newTask);
    fetchTasks();
  };

  // Edit task
  const editTaskHandler = async (id, updatedTask) => {
    const taskRef = doc(db, "tasks", id);
    const normalizedTask = { ...updatedTask, status: updatedTask.status || "Pending" };
    await updateDoc(taskRef, normalizedTask);
    fetchTasks();
  };

  // Delete task
  const deleteTask = async (id) => {
    await deleteDoc(doc(db, "tasks", id));
    fetchTasks();
  };

  // Apply filter from props
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.status === "Completed";
    if (filter === "pending") return task.status === "Pending";
    return true; // "all"
  });

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <Header setShowModal={setShowModal} view={view} setView={setView} />

        {filter === "profile" ? (
          <div className="p-6">
            <ProfileForm />
          </div>
        ) : (
          <TaskList
            tasks={filteredTasks}
            view={view}
            onEdit={(task) => {
              setEditTask(task);
              setShowModal(true);
            }}
            onDelete={deleteTask}
            onToggle={(id, task) => {
              const newStatus = task.status === "Completed" ? "Pending" : "Completed";
              editTaskHandler(id, { ...task, status: newStatus });
            }}
          />
        )}
      </div>

      {showModal && (
        <ModalForm
          onClose={() => {
            setShowModal(false);
            setEditTask(null);
          }}
          onSave={
            editTask
              ? (updated) => editTaskHandler(editTask.id, updated)
              : addTask
          }
          task={editTask}
        />
      )}
    </div>
  );
}