import { FaTasks, FaCheckCircle, FaClock, FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white flex flex-col">
      <h2 className="text-2xl font-bold p-4">Task Manager</h2>
      <nav className="flex flex-col space-y-2 p-4">
        <Link to="/" className="flex items-center space-x-2 hover:bg-gray-700 p-2 rounded">
          <FaTasks /> <span>All Tasks</span>
        </Link>
        <Link to="/completed" className="flex items-center space-x-2 hover:bg-gray-700 p-2 rounded">
          <FaCheckCircle /> <span>Completed</span>
        </Link>
        <Link to="/pending" className="flex items-center space-x-2 hover:bg-gray-700 p-2 rounded">
          <FaClock /> <span>Pending</span>
        </Link>
        <Link to="/profile" className="flex items-center space-x-2 hover:bg-gray-700 p-2 rounded">
          <FaUser /> <span>Profile</span>
        </Link>
      </nav>
    </div>
  );
}