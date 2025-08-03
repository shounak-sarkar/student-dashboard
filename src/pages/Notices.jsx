import React, { useState } from 'react';

const initialNotices = [
  { id: 1, title: 'Mid-term Exams Schedule', content: 'The mid-term exams will be held from the 15th of this month.' },
  { id: 2, title: 'Holiday Declaration', content: 'The institution will be closed on the 25th due to a public holiday.' },
];

const Notices = () => {
  const [notices, setNotices] = useState(initialNotices);
  const [isTeacher, setIsTeacher] = useState(true); // Mock user role
  const [newNotice, setNewNotice] = useState({ title: '', content: '' });

  const handlePostNotice = () => {
    if (newNotice.title && newNotice.content) {
      setNotices([...notices, { ...newNotice, id: notices.length + 1 }]);
      setNewNotice({ title: '', content: '' });
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Notice Board</h1>
      {isTeacher && (
        <div className="bg-white p-4 rounded shadow mb-6">
          <h2 className="text-xl font-semibold mb-2">Post a New Notice</h2>
          <input
            type="text"
            placeholder="Title"
            value={newNotice.title}
            onChange={(e) => setNewNotice({ ...newNotice, title: e.target.value })}
            className="w-full p-2 border rounded mb-2"
          />
          <textarea
            placeholder="Content"
            value={newNotice.content}
            onChange={(e) => setNewNotice({ ...newNotice, content: e.target.value })}
            className="w-full p-2 border rounded mb-2"
            rows="3"
          ></textarea>
          <button onClick={handlePostNotice} className="bg-blue-500 text-white px-4 py-2 rounded">Post Notice</button>
        </div>
      )}
      <div className="space-y-4">
        {notices.map(notice => (
          <div key={notice.id} className="bg-white p-4 rounded shadow">
            <h2 className="text-xl font-bold">{notice.title}</h2>
            <p className="mt-2">{notice.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notices;