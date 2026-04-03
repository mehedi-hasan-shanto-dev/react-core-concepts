import React, { useState } from "react";

const Batsman = () => {
  const [score, setScore] = useState(0);
  const [sixes, setSixes] = useState(0);
  const [four, setFour] = useState(0);
  const handleSingle = () => {
    const updatedRuns = score + 1;
    setScore(updatedRuns);
  };
  const handleFour = () => {
    const updateRuns = score + 4;
    const updateFour = four + 1;
    setFour(updateFour);
    setScore(updateRuns);
  };
  const handleSix = () => {
    const newScore = score + 6;
    const newSixes = sixes + 1;
    setSixes(newSixes);
    setScore(newScore);
  };
  const handeTwo = () => {
    const newScore = score + 2;
    setScore(newScore);
  };
  const handleThree = () => {
    const newScore = score + 3;
    setScore(newScore);
  };
  const wideFour = () => {
    const newScore = score + 1 + 4;
    setScore(newScore);
  };
  return (
    <div className="border border-red-600 p-3 m-3">
      <h3>Player: Bangladeshi</h3>
      <p>sixes : {sixes}</p>
      <p>Fours : {four}</p>
      {score >= 50 && <p>Congratulations! Your Score: 50</p>}
      <h1>Score: {score} </h1>

      <button
        className="bg-blue-500 p-3 rounded-xl m-2 shadow-amber-50 text-white text-center text-2xl"
        onClick={handleSingle}
      >
        Single{" "}
      </button>
      <button
        className="bg-blue-500 p-3 rounded-xl m-2 shadow-amber-50 text-white text-center text-2xl"
        onClick={handeTwo}
      >
        Two
      </button>
      <button
        className="bg-blue-500 p-3 rounded-xl m-2 shadow-amber-50 text-white text-center text-2xl"
        onClick={handleFour}
      >
        Four
      </button>
      <button
        className="bg-blue-500 p-3 rounded-xl m-2 shadow-amber-50 text-white text-center text-2xl"
        onClick={handleSix}
      >
        six
      </button>
      <button
        className="bg-blue-500 p-3 rounded-xl m-2 shadow-amber-50 text-white text-center text-2xl"
        onClick={handleThree}
      >
        Three
      </button>
      <button
        className="bg-blue-500 p-3 rounded-xl m-2 shadow-amber-50 text-white text-center text-2xl"
        onClick={wideFour}
      >
        Wide&Four
      </button>
    </div>
  );
};

export default Batsman;
