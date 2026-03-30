import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";
import Dashboard from "./pages/Dasboard"; // fixed typo
import RegisterStd from "./pages/RegisterStd";
import Login from "./pages/Login";
import StudentSettings from "./pages/Branding";
import Report from "./pages/Report";
import MangeTeachers from "./pages/MangeTeachers";
import ManageStudent from "./pages/ManageStudent";
import Classes from "./pages/Classes";
import Attendace from "./pages/Attendace";
import AttendanceDetails from "./pages/AttendanceDetails";
import Assignments from "./pages/Assignments";
import TimeTable from "./pages/TimeTable";
import UploadResult from "./pages/UploadResult";
import SenToParents from "./pages/SenToParents";
import ViewResult from "./pages/ViewResult";
import Exam from "./pages/Exam";
import ShowExam from "./pages/ShowExam";
import Notification from "./pages/Notification";
import Messages from "./pages/Messages";

function App() {
  return (
    <Router>
      <Routes>
        {/* Login Route */}
        <Route path="/login" element={<Login />} />

        {/* Routes wrapped in Layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="register-student" element={<RegisterStd />} />
          <Route path="studentSettings" element={<StudentSettings />} />
          <Route path="report" element={<Report />} />
          <Route path="manage-techaers" element={<MangeTeachers />} />
          <Route path="manage-student" element={<ManageStudent />} />
          <Route path="manage-classes" element={<Classes />} />
          <Route path="manage-attendance" element={<Attendace />} />
          <Route path="view-attendance" element={<AttendanceDetails />} />
          <Route path="assignment" element={<Assignments />} />
          <Route path="time-table" element={<TimeTable />} />
          <Route path="upload-result" element={<UploadResult />} />
          <Route path="send-to-prents-result" element={<SenToParents />} />
          <Route path="view-result" element={<ViewResult />} />
          <Route path="exam" element={<Exam />} />
          <Route path="show-exam" element={<ShowExam />} />
          <Route path="notification" element={<Notification />} />
          <Route path="message" element={<Messages />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;