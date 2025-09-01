import { FaTh, FaList } from "react-icons/fa";
import { useProfile } from "../context/ProfileContext";

export default function Header({ setShowModal, view, setView }) {
  const { profile } = useProfile();

  return (
    <div className="flex justify-between items-center p-4 bg-gray-100 shadow">
      <h1 className="text-xl font-bold">Dashboard</h1>
      <div className="flex items-center space-x-4">
        <button
          onClick={() => setView(view === "grid" ? "list" : "grid")}
          className="p-2 bg-gray-300 rounded-lg"
          title="Toggle View"
        >
          {view === "grid" ? <FaList /> : <FaTh />}
        </button>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          + Add Task
        </button>

        <img
          src={profile.photoURL || "https://picsum.photos/40"}
          alt="profile"
          className="w-10 h-10 rounded-full"
        />
        <span>{profile.name || "User"}</span>
      </div>
    </div>
  );
}