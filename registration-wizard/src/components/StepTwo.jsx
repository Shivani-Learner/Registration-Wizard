import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  FaEye,
  FaEyeSlash,
  FaCheckCircle,
  FaLock,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { stepTwoSchema } from "../validation";

function StepTwo({
  formData,
  setFormData,
  nextStep,
  prevStep,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(stepTwoSchema),

    mode: "onChange",

    defaultValues: {
      email: formData?.email || "",
      password: formData?.password || "",
      confirmPassword: formData?.confirmPassword || "",
    },
  });

  /*
    Restore the latest saved values whenever
    StepTwo is mounted again.
  */
  useEffect(() => {
    reset({
      email: formData?.email || "",
      password: formData?.password || "",
      confirmPassword: formData?.confirmPassword || "",
    });
  }, [formData, reset]);

  const email = watch("email");
  const password = watch("password");
  const confirmPassword = watch("confirmPassword");

  const onSubmit = (data) => {
    setFormData((previous) => ({
      ...previous,
      ...data,
    }));

    nextStep();
  };

  return (
    <form
      className="step-form"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="step-title">
        <FaLock className="step-icon" />

        <div>
          <h2>Account Details</h2>

          <p>
            Create your secure account credentials
          </p>
        </div>
      </div>

      {/* EMAIL */}

      <div className="floating-group">
        <input
          id="email"
          type="email"
          placeholder=" "
          autoComplete="email"
          {...register("email")}
        />

        <label htmlFor="email">
          Email Address
        </label>

        {email && !errors.email ? (
          <FaCheckCircle className="valid-icon" />
        ) : (
          <MdEmail className="field-icon" />
        )}
      </div>

      {errors.email && (
        <p className="error">
          {errors.email.message}
        </p>
      )}

      {/* PASSWORD */}

      <div className="floating-group password-group">
        <input
          id="password"
          type={showPassword ? "text" : "password"}
          placeholder=" "
          autoComplete="new-password"
          {...register("password")}
        />

        <label htmlFor="password">
          Password
        </label>

        {password && !errors.password && (
          <FaCheckCircle className="password-valid-icon" />
        )}

        <button
          type="button"
          className="password-toggle"
          onClick={() =>
            setShowPassword((previous) => !previous)
          }
          aria-label={
            showPassword
              ? "Hide password"
              : "Show password"
          }
        >
          {showPassword ? (
            <FaEyeSlash />
          ) : (
            <FaEye />
          )}
        </button>
      </div>

      {errors.password && (
        <p className="error">
          {errors.password.message}
        </p>
      )}

      <div className="password-hint">
        <FaLock />
        <span>
          Password must contain at least 8 characters.
        </span>
      </div>

      {/* CONFIRM PASSWORD */}

      <div className="floating-group password-group">
        <input
          id="confirmPassword"
          type={
            showConfirmPassword
              ? "text"
              : "password"
          }
          placeholder=" "
          autoComplete="new-password"
          {...register("confirmPassword")}
        />

        <label htmlFor="confirmPassword">
          Confirm Password
        </label>

        {confirmPassword &&
          !errors.confirmPassword && (
            <FaCheckCircle className="password-valid-icon" />
          )}

        <button
          type="button"
          className="password-toggle"
          onClick={() =>
            setShowConfirmPassword(
              (previous) => !previous
            )
          }
          aria-label={
            showConfirmPassword
              ? "Hide confirm password"
              : "Show confirm password"
          }
        >
          {showConfirmPassword ? (
            <FaEyeSlash />
          ) : (
            <FaEye />
          )}
        </button>
      </div>

      {errors.confirmPassword && (
        <p className="error">
          {errors.confirmPassword.message}
        </p>
      )}

      {/* BUTTONS */}

      <div className="buttons">
        <button
          type="button"
          className="back-btn"
          onClick={prevStep}
        >
          ← Back
        </button>

        <button
          type="submit"
          className="next-btn"
          disabled={!isValid}
        >
          Next →
        </button>
      </div>
    </form>
  );
}

export default StepTwo;