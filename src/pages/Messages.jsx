import React, { useState, useRef } from "react";
import JoditEditor from "jodit-react";

const Messages = () => {
  const editor = useRef(null);

  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [content, setContent] = useState("");

  const handleSend = () => {
    if (!email || !subject || !content) {
      alert("Please fill all fields");
      return;
    }

    const payload = {
      email,
      subject,
      message: content,
    };

    console.log("Sending Email:", payload);

    // 👉 CONNECT TO BACKEND HERE
    // Example:
    // await api.post('/send-email', payload)

    alert("Message sent successfully!");

    // Reset form
    setEmail("");
    setSubject("");
    setContent("");
  };

  return (
    <div className="max-w-4xl mx-auto p-6">

      {/* HEADER */}
      <h1 className="text-2xl font-bold mb-6">Send Message to Parent</h1>

      {/* FORM */}
      <div className="bg-white shadow rounded-lg p-6 space-y-4">

        {/* EMAIL */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Parent Email
          </label>
          <input
            type="email"
            placeholder="Enter parent email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        {/* SUBJECT */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Subject
          </label>
          <input
            type="text"
            placeholder="Enter subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        {/* EDITOR */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Message
          </label>

          <JoditEditor
            ref={editor}
            value={content}
            onChange={(newContent) => setContent(newContent)}
          />
        </div>

        {/* BUTTON */}
        <button
          onClick={handleSend}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Send Email
        </button>

      </div>
    </div>
  );
};

export default Messages;