import { useState, useEffect } from "react";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useProfile } from "../context/ProfileContext";

export default function ProfileForm() {
  const { profile, setProfile } = useProfile();
  const [name, setName] = useState(profile.name || "");
  const [photo, setPhoto] = useState(profile.photoURL || "");

  useEffect(() => {
    const fetchUser = async () => {
      const docRef = doc(db, "users", "user1");
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setName(data.name);
        setPhoto(data.photoURL);
        setProfile(data);
      }
    };
    fetchUser();
  }, [setProfile]);

  const saveProfile = async () => {
    const updatedProfile = { name, photoURL: photo };
    await setDoc(doc(db, "users", "user1"), updatedProfile);
    setProfile(updatedProfile);
    alert("Profile Updated!");
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Profile</h2>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
        className="w-full border p-2 mb-2"
      />
      <input
        value={photo}
        onChange={(e) => setPhoto(e.target.value)}
        placeholder="Profile Picture URL"
        className="w-full border p-2 mb-2"
      />
      <button
        onClick={saveProfile}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Save
      </button>
    </div>
  );
}