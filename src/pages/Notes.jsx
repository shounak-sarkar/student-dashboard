import React, { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { AiOutlineLike, AiOutlineDislike } from 'react-icons/ai';

const subjects = ['DBMS', 'DSA', 'OS', 'OOPS', 'JAVA', 'PYTHON', 'CN'];

// Convert Drive embed or view links to direct-view
const getDirectDriveUrl = (url) => {
  const match = url.match(/\/d\/(.+?)\//);
  if (!match) return url;
  const fileId = match[1];
  return `https://drive.google.com/uc?export=download&id=${fileId}`;
};


// Mock data
const mockNotes = {
  DBMS: [
    {
      id: 1,
      name: 'DBMS_Unit1.pdf',
      url: getDirectDriveUrl('https://drive.google.com/file/d/1BxiMVs0XRA5nFWIHU3l-v2/preview')
    }
  ],
  DSA: [
    {
      id: 2,
      name: 'DSA_Intro.pdf',
      url: getDirectDriveUrl('https://drive.google.com/file/d/1jEmAr8Z_h1SGw9GL0BRRRnTeB7CIWOlt/view')
    }
  ]
};

const Notes = () => {
  const [selectedSubject, setSelectedSubject] = useState(subjects[0]);
  const [likes, setLikes] = useState({});
  const [dislikes, setDislikes] = useState({});
  const [selectedNote, setSelectedNote] = useState(null);

  useEffect(() => {
    const savedLikes = Cookies.get('likes');
    const savedDislikes = Cookies.get('dislikes');
    if (savedLikes) setLikes(JSON.parse(savedLikes));
    if (savedDislikes) setDislikes(JSON.parse(savedDislikes));
  }, []);

  const handleLike = (noteId) => {
    const newLikes = { ...likes, [noteId]: (likes[noteId] || 0) + 1 };
    setLikes(newLikes);
    Cookies.set('likes', JSON.stringify(newLikes), { expires: 365 });
  };

  const handleDislike = (noteId) => {
    const newDislikes = { ...dislikes, [noteId]: (dislikes[noteId] || 0) + 1 };
    setDislikes(newDislikes);
    Cookies.set('dislikes', JSON.stringify(newDislikes), { expires: 365 });
  };

  const openInBrowser = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">Notes</h1>

      <div className="flex flex-wrap gap-2 mb-6">
        {subjects.map(subject => (
          <button
            key={subject}
            onClick={() => setSelectedSubject(subject)}
            className={`px-4 py-2 rounded ${
              selectedSubject === subject ? 'bg-blue-600 text-white' : 'bg-gray-200'
            }`}
          >
            {subject}
          </button>
        ))}
      </div>

      <div>
        {mockNotes[selectedSubject] ? (
          <ul>
            {mockNotes[selectedSubject].map(note => (
              <li
                key={note.id}
                className="bg-white p-4 rounded shadow mb-4 flex justify-between items-center"
              >
                <span className="font-medium">{note.name}</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleLike(note.id)}
                    className="flex items-center gap-1 text-green-600"
                  >
                    <AiOutlineLike />
                    <span>{likes[note.id] || 0}</span>
                  </button>
                  <button
                    onClick={() => handleDislike(note.id)}
                    className="flex items-center gap-1 text-red-600"
                  >
                    <AiOutlineDislike />
                    <span>{dislikes[note.id] || 0}</span>
                  </button>
                  <button
                    onClick={() => openInBrowser(note.url)}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    Open in Browser
                  </button>
                  <a
                    href={note.url}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Download
                  </a>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p>No notes available for this subject.</p>
        )}
      </div>

      {selectedNote && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-4 rounded-lg w-4/5 h-4/5 relative">
            <button
              onClick={() => setSelectedNote(null)}
              className="absolute top-2 right-2 text-xl font-bold"
            >
              ×
            </button>
            <iframe
              src={selectedNote}
              className="w-full h-full"
              title="Note Viewer"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Notes;
