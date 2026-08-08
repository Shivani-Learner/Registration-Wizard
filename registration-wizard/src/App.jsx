import { useState } from "react";
import "./App.css";

import ProgressBar from "./components/ProgressBar";
import StepOne from "./components/StepOne";
import StepTwo from "./components/StepTwo";
import StepThree from "./components/StepThree";
import Success from "./components/Success";

function App() {
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const nextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const submitForm = () => {
    console.log("Registration Data:");
    console.log(formData);

    setSuccess(true);
  };

  return (
    <div className="app">
      <div className="wizard-card">
        <h1>Registration Wizard</h1>

        {success ? (
          <Success />
        ) : (
          <>
            <ProgressBar step={step} />

            {step === 1 && (
              <StepOne
                formData={formData}
                setFormData={setFormData}
                nextStep={nextStep}
              />
            )}

            {step === 2 && (
              <StepTwo
                formData={formData}
                setFormData={setFormData}
                nextStep={nextStep}
                prevStep={prevStep}
              />
            )}

            {step === 3 && (
              <StepThree
                formData={formData}
                prevStep={prevStep}
                submitForm={submitForm}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;