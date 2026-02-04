import { useState } from "react";
import "./App.css";

function App() {
  const dailyGoal = 6;
  const stretchGoal = 8;
  const [cups, setCups] = useState(0);

  const handleDropClick = (index) => {
    //index is esentially which water drop was clicked - it corolates 0,1,2,3,4,5- to 1,2,3,4,5,6 etc.

    //here if a cup that's smaller than what was already was clicked then it changes setCups to what was clicked, 
    //else is if you clicked a drop that wasnt touched before reset of setCups. 
    //index + 1 because arrays start at 0
    if (index < cups) {
      setCups(index);
    } else {
      setCups(index + 1);
    }
  };

  const getMessage = () => {
    if (cups >= stretchGoal) {
      return " 🎉🎉 You reacheed your stretch goal! 🎉🎉";
    } else if (cups >= dailyGoal) {
      return "🎉 Well done! Daily goal achieved!";
    } else if (cups > 0) {
      return `${dailyGoal - cups} more cups to reach your goal!`;
    } else {
      return "Let's start hydrating! 💧";
    }
  };

  //reset function
  const resetTracker = () => {
    setCups(0);
  };

  // Rainbow colors array
  // const rainbowColors = [
  //   '#ef4444', // red
  //   '#f97316', // orange
  //   '#f59e0b', // amber
  //   '#eab308', // yellow
  //   '#84cc16', // lime
  //   '#22c55e', // green
  //   '#10b981', // emerald
  //   '#14b8a6', // teal
  //   '#06b6d4', // cyan
  //   '#0ea5e9', // sky
  //   '#3b82f6', // blue
  //   '#6366f1', // indigo
  //   '#8b5cf6', // violet
  //   '#a855f7', // purple
  //   '#d946ef', // fuchsia
  //   '#ec4899', // pink
  //   '#f43f5e', // rose
  // ];

  // gnerate celebration drops :

  const celebrationDrops = cups >= stretchGoal ? (
    <>

      {Array.from({ length: 20 }).map((_, index) => {
        //the above Array.from {length: 20} essentially creates 20 items, maping transforms wach array into a drop component. _ is unused variable, only the index is really needed here
        // random horizontal position (5% to 95% across screen)

        //to use 5-95% of the screen essentially so the drops look more natural, precentages make it responsive, 5% means the edges wont have them.
        //math.random will give a num 0 to 0.999  then *90 would be 0-89.9+ 5will take it to almost 95%
        const leftPosition = Math.random() * 90 + 5;

        //  delay 0 to 2 seconds to make drops look less mechanical
        const delay = Math.random() * 2;

        // random duration -2 to 4 seconds - varied speeds!
        const duration = Math.random() * 2 + 2;

        //**** */ hue-rotate for rainbow effect because emojis do not change using CSS properties:
        const hueRotate = (index * 20) % 360;

        return (
          <div
            key={index}
            className="celebration-drop"
            style={{
              //horizontal position:
              left: `${leftPosition}%`,
              //when to start falling:
              animationDelay: `${delay}s`,
              //how fast to fall:
              animationDuration: `${duration}s`,
              //color:
              filter: `hue-rotate(${hueRotate}deg)`
            }}
          >
            💧
          </div>
        );
      })}
    </>

    //null essentialy is if strech goal is not met then render nothing. 
  ) : null;


  return (
    <div className="container">
      {celebrationDrops}
      <div className="card">
        <h1>Water Intake Tracker 💧</h1>
        <p className="motivation">{getMessage()}</p>

        {/* stats display */}
        <div className="stats-display">
          <div className="stat-box">
            <div className="stat-number">{cups}</div>
            <div className="stat-label">Cups Today</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">{dailyGoal}</div>
            <div className="stat-label">Daily Goal</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">{stretchGoal}</div>
            <div className="stat-label">Stretch Goal</div>
          </div>
        </div>

        {/* progress bar */}
        <div className="progress-container">
          <div className="progress-header">
            <span>Progress</span>
            <span>{Math.round((cups / stretchGoal) * 100)}%</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${(cups / stretchGoal) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* water drops grid */}
        <div className="drops-grid">
          {[...Array(stretchGoal)].map((_, index) => {
            const isFilled = index < cups;

            return (
              <div
                key={index}
                className={`drop ${isFilled ? 'filled' : ''}`}
                onClick={() => handleDropClick(index)}
              >
                💧
              </div>
            );
          })}
        </div>

        {/* reset button */}
        <button
          className="reset-button"
          onClick={resetTracker}
          disabled={cups === 0}
        >
          Reset Progress
        </button>
      </div>
    </div>
  );
}

export default App;
