import { FaCheck } from "react-icons/fa";

function Success() {
  return (
    <div className="success">

      <div className="success-icon">
        <FaCheck />
      </div>

      <h2>Registration Successful!</h2>

      <p>
        Your account has been created successfully.
      </p>

      <p>
        Thank you for completing the registration process.
      </p>

    </div>
  );
}

export default Success;