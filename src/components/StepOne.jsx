import { FaCheckCircle, FaUser } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { stepOneSchema } from "../validation";

function StepOne({ formData, setFormData, nextStep }) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(stepOneSchema),
    mode: "onChange",
    defaultValues: formData,
  });

  const values = watch();

  const onSubmit = (data) => {
    setFormData((prev) => ({
      ...prev,
      ...data,
    }));

    nextStep();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="step-title">
        <FaUser />
        <h2>Personal Information</h2>
      </div>

      <div className="input-group">
        <label>First Name</label>

        <div className="input-wrapper">
          <input
            type="text"
            placeholder="Enter your first name"
            {...register("firstName")}
          />

          {values.firstName &&
            !errors.firstName && (
              <FaCheckCircle className="valid-icon" />
            )}
        </div>

        <p className="error">
          {errors.firstName?.message}
        </p>
      </div>

      <div className="input-group">
        <label>Last Name</label>

        <div className="input-wrapper">
          <input
            type="text"
            placeholder="Enter your last name"
            {...register("lastName")}
          />

          {values.lastName &&
            !errors.lastName && (
              <FaCheckCircle className="valid-icon" />
            )}
        </div>

        <p className="error">
          {errors.lastName?.message}
        </p>
      </div>

      <div className="input-group">
        <label>Date of Birth</label>

        <div className="input-wrapper">
          <input
            type="date"
            {...register("dob")}
          />

          {values.dob &&
            !errors.dob && (
              <FaCheckCircle className="valid-icon" />
            )}
        </div>

        <p className="error">
          {errors.dob?.message}
        </p>
      </div>

      <button
        type="submit"
        className="next-btn"
        disabled={!isValid}
      >
        Next →
      </button>
    </form>
  );
}

export default StepOne;