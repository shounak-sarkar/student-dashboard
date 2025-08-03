import React, { useState } from 'react';

const subjects = ['DBMS', 'DSA', 'OS', 'OOPS', 'JAVA', 'PYTHON', 'CN'];
const mockQuestions = {
  DBMS: {
    easy: [{ question: 'What is a DBMS?', options: ['Database Management System', 'Data Borrowing System'], answer: 'Database Management System' }],
    medium: [{ question: 'What is Normalization?', options: ['Process to reduce data redundancy', 'Process to increase data'], answer: 'Process to reduce data redundancy' }],
  },
  // Add more mock questions
};

const Assignments = () => {
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [difficulty, setDifficulty] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const handleAnswer = (selectedOption) => {
    if (selectedOption === mockQuestions[selectedSubject][difficulty][currentQuestionIndex].answer) {
      setScore(score + 1);
    }
    const nextQuestion = currentQuestionIndex + 1;
    if (nextQuestion < mockQuestions[selectedSubject][difficulty].length) {
      setCurrentQuestionIndex(nextQuestion);
    } else {
      setShowScore(true);
    }
  };

  const restartQuiz = () => {
    setSelectedSubject(null);
    setDifficulty(null);
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowScore(false);
  };

  if (showScore) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold">Your Score: {score} / {mockQuestions[selectedSubject][difficulty].length}</h2>
        <button onClick={restartQuiz} className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">Restart Quiz</button>
      </div>
    );
  }

  if (selectedSubject && difficulty) {
    const currentQuestion = mockQuestions[selectedSubject][difficulty][currentQuestionIndex];
    return (
      <div>
        <h2 className="text-2xl font-bold">{currentQuestion.question}</h2>
        <div className="mt-4 space-y-2">
          {currentQuestion.options.map(option => (
            <button key={option} onClick={() => handleAnswer(option)} className="block w-full text-left bg-white p-3 rounded hover:bg-gray-200">
              {option}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Assignments</h1>
      {!selectedSubject ? (
        <div className="grid grid-cols-3 gap-4">
          {subjects.map(subject => (
            <button key={subject} onClick={() => setSelectedSubject(subject)} className="bg-white p-6 rounded shadow text-lg font-semibold hover:bg-blue-100">
              {subject}
            </button>
          ))}
        </div>
      ) : (
        <div className="flex space-x-4">
          <button onClick={() => setDifficulty('easy')} className="bg-green-500 text-white px-6 py-3 rounded">Easy</button>
          <button onClick={() => setDifficulty('medium')} className="bg-yellow-500 text-white px-6 py-3 rounded">Medium</button>
        </div>
      )}
    </div>
  );
};

export default Assignments;