function ProgressBar({ step }) {
  const percentage = (step / 3) * 100;

  return (
    <div className="progress-container">
      <div className="progress-header">
        <span>Step {step} of 3</span>
        <span>{percentage}%</span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      <div className="step-indicator">
        <div className={step >= 1 ? "circle active" : "circle"}>
          {step > 1 ? "✓" : "1"}
        </div>

        <div className={step >= 2 ? "circle active" : "circle"}>
          {step > 2 ? "✓" : "2"}
        </div>

        <div className={step >= 3 ? "circle active" : "circle"}>
          3
        </div>
      </div>
    </div>
  );
}

export default ProgressBar;