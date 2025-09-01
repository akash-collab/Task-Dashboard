import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ProfileForm from "../components/ProfileForm";
import { useState } from "react";

export default function Profile() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Header setShowModal={setShowModal} />
        <div className="p-6">
          <ProfileForm />
        </div>
      </div>
    </div>
  );
}