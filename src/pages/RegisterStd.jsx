import React, { useState, useRef } from "react";
import { FaEdit, FaEye } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

const ManageStudent = () => {
  const fileInputRef = useRef(null);

  const states = [
    "Abia","Adamawa","Akwa Ibom","Anambra","Enugu","Lagos","Oyo","Rivers","Others",
  ];

  const classes = [
    "Primary 1","Primary 2","Primary 3","Primary 4","Primary 5","Primary 6",
  ];

  const [students, setStudents] = useState([
    {
      id: 1,
      fullName: "John Okafor",
      gender: "Male",
      dob: "2015-04-10",
      state: "Enugu",
      studentClass: "Primary 3",
      parentName: "Mr. Okafor",
      parentPhone: "08012345678",
      parentEmail: "parent@email.com",
      parentAddress: "Enugu, Nigeria",
      status: "Active",
      photo: null,
    },
  ]);

  const [form, setForm] = useState({
    fullName: "",
    gender: "",
    dob: "",
    state: "",
    studentClass: "",
    parentName: "",
    parentPhone: "",
    parentEmail: "",
    parentAddress: "",
    photo: null,
  });

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);

  const handleView = (student) => {
    setSelectedStudent(student);
    setForm(student);
    setIsEditing(false);
  };

  const handleEdit = (student) => {
    setSelectedStudent(student);
    setForm(student);
    setIsEditing(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // IMAGE HANDLER
  const handlePhotoChange = (file) => {
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        photo: reader.result,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    handlePhotoChange(file);
  };

  const handleDragOver = (e) => e.preventDefault();

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const toggleStatus = (id) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              status: s.status === "Active" ? "Blocked" : "Active",
            }
          : s
      )
    );
  };

  const handleSave = () => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === selectedStudent.id ? { ...s, ...form } : s
      )
    );
    setIsEditing(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isEditMode) {
      setStudents((prev) =>
        prev.map((s) =>
          s.id === selectedStudent.id ? { ...s, ...form } : s
        )
      );
    } else {
      const newStudent = {
        id: Date.now(),
        ...form,
        status: "Active",
      };
      setStudents((prev) => [...prev, newStudent]);
    }

    setForm({
      fullName: "",
      gender: "",
      dob: "",
      state: "",
      studentClass: "",
      parentName: "",
      parentPhone: "",
      parentEmail: "",
      parentAddress: "",
      photo: null,
    });

    setShowForm(false);
    setIsEditMode(false);
  };

  return (
    <div className="p-6 relative">
      <h2 className="text-2xl font-bold mb-6">Manage Students</h2>

      <div className="flex justify-end mb-4">
        <button
          onClick={() => {
            setShowForm(true);
            setIsEditMode(false);
          }}
          className="bg-yellow-600 text-white px-4 py-2 rounded shadow"
        >
          + Add Student
        </button>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto bg-white shadow rounded-xl">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Photo</th>
              <th className="p-3">Full Name</th>
              <th className="p-3">Class</th>
              <th className="p-3">Gender</th>
              <th className="p-3">State</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="border-t">
                <td className="p-3">
                  {student.photo ? (
                    <img src={student.photo} className="w-10 h-10 rounded-full" />
                  ) : "No Image"}
                </td>

                <td className="p-3">{student.fullName}</td>
                <td className="p-3">{student.studentClass}</td>
                <td className="p-3">{student.gender}</td>
                <td className="p-3">{student.state}</td>

                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs ${
                    student.status === "Active"
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-600"
                  }`}>
                    {student.status}
                  </span>
                </td>

                <td className="p-3 flex gap-3 justify-center">
                  <FaEye onClick={() => handleView(student)} className="text-blue-500 cursor-pointer" />
                  <FaEdit onClick={() => handleEdit(student)} className="text-green-500 cursor-pointer" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {(showForm || selectedStudent) && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center mt-10">
          <div className="bg-white w-full max-w-2xl p-6 rounded-xl relative">

            <IoClose
              onClick={() => {
                setShowForm(false);
                setSelectedStudent(null);
              }}
              className="absolute top-3 right-3 cursor-pointer"
            />

            <h2 className="text-xl font-bold mb-4">
              {isEditing ? "Edit Student" : "Add Student"}
            </h2>

            {/* IMAGE */}
            <div
              onClick={triggerFileInput}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              className="border-2 border-dashed p-6 text-center rounded mb-4 cursor-pointer"
            >
              {form.photo ? (
                <img src={form.photo} className="w-24 h-24 mx-auto rounded-full" />
              ) : (
                <p>Drag & Drop or Click to Upload</p>
              )}
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                onChange={(e) => handlePhotoChange(e.target.files[0])}
              />
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-3">

              <input name="fullName" value={form.fullName} onChange={handleChange} className="border p-2 rounded" placeholder="Full Name" />
              <select name="gender" value={form.gender} onChange={handleChange} className="border p-2 rounded">
                <option value="">Gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>

              <input type="date" name="dob" value={form.dob} onChange={handleChange} className="border p-2 rounded" />
              <select name="state" value={form.state} onChange={handleChange} className="border p-2 rounded">
                <option value="">State</option>
                {states.map(s => <option key={s}>{s}</option>)}
              </select>

              <select name="studentClass" value={form.studentClass} onChange={handleChange} className="border p-2 rounded">
                <option value="">Class</option>
                {classes.map(c => <option key={c}>{c}</option>)}
              </select>

              <input name="parentName" value={form.parentName} onChange={handleChange} className="border p-2 rounded" placeholder="Parent Name" />
              <input name="parentPhone" value={form.parentPhone} onChange={handleChange} className="border p-2 rounded" placeholder="Parent Phone" />

              <input name="parentEmail" value={form.parentEmail} onChange={handleChange} className="border p-2 rounded" placeholder="Parent Email" />
              <input name="parentAddress" value={form.parentAddress} onChange={handleChange} className="border p-2 rounded col-span-2" placeholder="Parent Address" />

              <div className="col-span-2 flex justify-end">
                <button className="bg-yellow-600 text-white px-5 py-2 rounded">
                  Save Student
                </button>
              </div>
            </form>

            {/* VIEW MODE */}
            {!isEditing && selectedStudent && (
              <div className="mt-6 text-sm grid grid-cols-2 gap-2">
                <p><b>Email:</b> {form.parentEmail}</p>
                <p className="col-span-2"><b>Address:</b> {form.parentAddress}</p>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
};

export default ManageStudent;