import React, { useState } from "react";
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

function Profile() {
  const storedUser =
    JSON.parse(localStorage.getItem("user")) || {};

  const [profileData, setProfileData] = useState({
    firstname: storedUser.firstname || "",
    lastname: storedUser.lastname || "",
    email: storedUser.email || "",
    phoneno: storedUser.phoneno || "",
    address: storedUser.address || "",
    city: storedUser.city || "",
    zipcode: storedUser.zipcode || "",
    profilePic: storedUser.profilePic || "",
  });

  const handleChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfileData((prev) => ({
        ...prev,
        profilePic: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    localStorage.setItem(
      "user",
      JSON.stringify(profileData)
    );

    toast.success("Profile Saved Successfully 🎉");
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
        {/* Cover */}
        <div className="h-40 bg-gradient-to-r from-blue-600 to-indigo-600"></div>

        <div className="px-8 pb-8">
          {/* Profile Header */}
          <div className="flex flex-col items-center -mt-16">
            <div className="w-32 h-32 rounded-full bg-white border-4 border-white shadow-lg overflow-hidden flex items-center justify-center">
              {profileData.profilePic ? (
                <img
                  src={profileData.profilePic}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User
                  size={60}
                  className="text-gray-400"
                />
              )}
            </div>

            <label className="mt-4 cursor-pointer">
              <span className="bg-blue-600 text-white px-4 py-2 rounded-lg">
                Upload Photo
              </span>

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </label>

            <h1 className="text-3xl font-bold mt-4">
              {profileData.firstname}{" "}
              {profileData.lastname}
            </h1>

            <p className="text-gray-500">
              {profileData.email}
            </p>
          </div>

          {/* Form */}
          <div className="grid md:grid-cols-2 gap-6 mt-10">
            <div>
              <label className="font-semibold">
                First Name
              </label>
              <input
                type="text"
                value={profileData.firstname}
                readOnly
                className="w-full border rounded-lg p-3 bg-gray-100"
              />
            </div>

            <div>
              <label className="font-semibold">
                Last Name
              </label>
              <input
                type="text"
                value={profileData.lastname}
                readOnly
                className="w-full border rounded-lg p-3 bg-gray-100"
              />
            </div>

            <div>
              <label className="font-semibold">
                Email
              </label>
              <input
                type="email"
                value={profileData.email}
                readOnly
                className="w-full border rounded-lg p-3 bg-gray-100"
              />
            </div>

            <div>
              <label className="font-semibold">
                Phone Number
              </label>
              <input
                type="text"
                name="phoneno"
                value={profileData.phoneno}
                onChange={handleChange}
                placeholder="Enter phone number"
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div className="md:col-span-2">
              <label className="font-semibold">
                Address
              </label>
              <textarea
                name="address"
                value={profileData.address}
                onChange={handleChange}
                placeholder="Enter address"
                className="w-full border rounded-lg p-3"
                rows="3"
              />
            </div>

            <div>
              <label className="font-semibold">
                City
              </label>
              <input
                type="text"
                name="city"
                value={profileData.city}
                onChange={handleChange}
                placeholder="Enter city"
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="font-semibold">
                Zip Code
              </label>
              <input
                type="text"
                name="zipcode"
                value={profileData.zipcode}
                onChange={handleChange}
                placeholder="Enter zip code"
                className="w-full border rounded-lg p-3"
              />
            </div>
          </div>

          {/* Save Button */}
          <div className="mt-8 flex justify-center">
            <Button onClick={handleSave}>
              Save Profile
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;