import React, { useState } from "react";
import data from "./data";

const App = () => {
  const [currentQuesIndex, setCurrentQuesIndex] = useState(0);

  const currQues = data[currentQuesIndex];
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const calculateScore = () => {
    let count = 0;
    Object.entries(answers).map(([key, value]) => {
      const question = data.find((q) => q.id === Number(key));
      if (question.answer === value) {
        count++;
      }
    });
    setScore(count);
    setShowResult(true);
  };

  return (
    <div className="container">
      <h1>WildLife Quiz App</h1>
      {showResult ? (
        <h1>Congrats!!! Your score is {score}</h1>
      ) : (
        <div>
          <div key={currQues.id}>
            {currQues.question}
            <ul>
              {currQues.options.map((option) => {
                return (
                  <div>
                    <input
                      type="radio"
                      value={option}
                      checked={answers[currQues.id] === option}
                      onChange={(e) => {
                        setAnswers({
                          ...answers,
                          [currQues.id]: e.target.value,
                        });
                      }}
                    />
                    <label
                      style={{
                        backgroundColor:
                          answers[currQues.id] && option === currQues.answer
                            ? "green"
                            : answers[currQues.id] === option &&
                                option !== currQues.answer
                              ? "red"
                              : "",
                      }}
                    >
                      {option}
                    </label>
                    <br />
                  </div>
                );
              })}
            </ul>
            {currentQuesIndex > 0 ? (
              <button
                onClick={() => {
                  if (currentQuesIndex > 0) {
                    setCurrentQuesIndex((prev) => prev - 1);
                  }
                }}
              >
                Prev
              </button>
            ) : (
              <></>
            )}
            {currentQuesIndex !== data.length - 1 ? (
              <button
                onClick={() => {
                  if (currentQuesIndex < data.length - 1) {
                    setCurrentQuesIndex((prev) => prev + 1);
                  }
                }}
              >
                Next
              </button>
            ) : (
              ""
            )}
            {currentQuesIndex === data.length - 1 && (
              <button onClick={calculateScore}>Submit</button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
