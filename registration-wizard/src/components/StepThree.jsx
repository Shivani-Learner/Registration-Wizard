import {
  FaUser,
  FaCalendarAlt,
  FaEnvelope,
  FaCheckCircle,
} from "react-icons/fa";

function StepThree({ formData, prevStep, submitForm }) {
  return (
    <div className="step-three">

      <div className="step-title">
        <FaCheckCircle />
        <h2>Review & Submit</h2>
      </div>

      <div className="review-card">

        <div className="review-item">
          <FaUser className="review-icon" />

          <div>
            <h4>First Name</h4>
            <p>{formData.firstName}</p>
          </div>
        </div>

        <div className="review-item">
          <FaUser className="review-icon" />

          <div>
            <h4>Last Name</h4>
            <p>{formData.lastName}</p>
          </div>
        </div>

        <div className="review-item">
          <FaCalendarAlt className="review-icon" />

          <div>
            <h4>Date of Birth</h4>
            <p>{formData.dob}</p>
          </div>
        </div>

        <div className="review-item">
          <FaEnvelope className="review-icon" />

          <div>
            <h4>Email</h4>
            <p>{formData.email}</p>
          </div>
        </div>

      </div>

      <div className="buttons">

        <button
          type="button"
          className="back-btn"
          onClick={prevStep}
        >
          ← Back
        </button>

        <button
          type="button"
          className="next-btn"
          onClick={submitForm}
        >
          Submit ✓
        </button>

      </div>

    </div>
  );
}

export default StepThree;