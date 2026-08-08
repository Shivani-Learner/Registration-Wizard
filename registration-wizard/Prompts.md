# Prompts.md

# Sprint 7 — Registration Wizard

## AI Assistance & Debugging Documentation

This document records the AI prompts and debugging assistance used during the development of the Registration Wizard project.

---

## 1. Project Architecture

### Prompt

> Explain how to build a multi-step Registration Wizard in React using conditional rendering, React Hook Form, and Zod. The wizard should contain three steps: Personal Information, Account Details, and Review & Submit.

### Purpose

Used to understand the architecture of a multi-step form and how the different components should communicate with the parent component.

### Key Learning

* Conditional rendering can be used to display individual wizard steps.
* The parent component can maintain the main form data.
* React Hook Form can manage form inputs and validation.
* Zod can define validation rules.

---

## 2. React Hook Form Integration

### Prompt

> Explain how React Hook Form can be used to manage a multi-step form while preserving values when users move between steps.

### Purpose

Used to understand how form state can be managed without relying entirely on multiple `useState` variables.

### Key Learning

* `useForm()` manages form fields.
* `register()` connects inputs to React Hook Form.
* `watch()` observes current input values.
* `handleSubmit()` handles valid form submission.
* `reset()` can restore previously saved values.

---

## 3. Zod Validation

### Prompt

> Explain how to create Zod validation schemas for email, password, and confirm password fields, including password matching.

### Purpose

Used to understand client-side schema validation.

### Key Learning

The validation requirements include:

* Valid email address.
* Password minimum length of 8 characters.
* Confirm password minimum length of 8 characters.
* Confirm password must match the password.

The `.refine()` method can be used for cross-field password validation.

---

## 4. Real-Time Validation

### Prompt

> How can I make React Hook Form validate fields while the user is typing instead of waiting for form submission?

### Purpose

Used to implement the Sprint 7 requirement for real-time validation.

### Key Learning

React Hook Form supports validation modes such as:

```text
mode: "onChange"
```

This allows validation state to update while the user enters information.

---

## 5. Password Show/Hide Feature

### Prompt

> Explain how to implement a show/hide password button in React using React Icons.

### Purpose

Used to implement the password visibility toggle.

### Key Learning

A boolean state controls the input type:

```text
type={showPassword ? "text" : "password"}
```

React Icons were used for the eye and eye-slash buttons.

---

## 6. Password Field Debugging

### Problem

The password input on Step 2 initially did not accept keyboard input.

### Debugging Process

The browser console displayed:

```text
Uncaught ReferenceError: text is not defined
at StepTwo.jsx:1:1
```

### Resolution

The issue was caused by an unwanted `text` value at the beginning of `StepTwo.jsx`.

The extra text was removed so that the file started directly with the required JavaScript import statements.

### Key Learning

* Browser console errors should be checked before changing application logic.
* Unexpected text copied into a JavaScript file can cause a `ReferenceError`.
* The first line of a component should contain valid JavaScript/ES module syntax.

---

## 7. Step 2 Navigation Debugging

### Problem

The Step 2 Next button was initially not working.

### Investigation

The form used React Hook Form validation, so the Next button depended on the `isValid` state.

### Resolution

The form was configured with:

```text
mode: "onChange"
```

and the submit handler used:

```text
handleSubmit(onSubmit)
```

The button was also configured with:

```text
type="submit"
```

while navigation buttons such as Back were configured with:

```text
type="button"
```

### Key Learning

Correct button types and React Hook Form submission handling are important for multi-step forms.

---

## 8. Preserving Data Between Steps

### Prompt

> How can I ensure React Hook Form values are preserved when a wizard step is unmounted and mounted again?

### Purpose

Used to make the Back button retain previously entered information.

### Key Learning

The latest form values can be stored in the parent `formData` object and restored when the step mounts.

React Hook Form's `reset()` can be used to restore saved values.

---

## 9. UI Improvement

### Prompt

> How can I improve the Registration Wizard UI with animations, responsive design, validation icons, a progress bar, glassmorphism, and a professional SaaS-style design?

### Purpose

Used to improve the visual quality of the project beyond the basic functional requirements.

### Implemented Improvements

* Animated background.
* Glassmorphism card.
* Animated progress bar.
* Step indicators.
* Validation icons.
* Password visibility controls.
* Responsive layout.
* Animated success screen.
* Professional buttons and input fields.
* Mobile-friendly layout.

---

## 10. CSS Debugging

### Problem

The CSS contained multiple versions of password-related classes and malformed selectors after copying code.

### Resolution

The CSS was cleaned and consolidated into a single consistent styling system.

### Key Learning

Keeping duplicate CSS rules and multiple versions of the same component styles can cause unexpected UI behavior.

A consistent naming convention should be maintained between JSX and CSS.

---

## 11. Development Server Debugging

### Problem

The Vite development server could not be started from the parent folder.

### Error

```text
npm error Missing script: "dev"
```

### Cause

The terminal was located in:

```text
Registration Wizard
```

instead of:

```text
Registration Wizard\registration-wizard
```

### Resolution

The correct project directory was entered:

```text
cd registration-wizard
```

Then:

```text
npm run dev
```

was executed.

### Key Learning

The `npm run dev` command must be executed from the directory containing the project's `package.json`.

---

## 12. Final Implementation

The final Registration Wizard contains:

* Step 1 — Personal Information
* Step 2 — Account Details
* Step 3 — Review & Submit
* React Hook Form
* Zod validation
* Real-time validation
* Password visibility toggle
* Confirm password validation
* Back/Next navigation
* State persistence between steps
* Progress indicator
* Responsive UI
* Animated success screen

---

## 13. AI Usage Statement

AI assistance was used as a learning and debugging resource during development.

The purpose of using AI was to:

* Understand React architecture.
* Understand React Hook Form.
* Understand Zod validation.
* Debug console errors.
* Identify implementation issues.
* Improve UI/UX.
* Understand state persistence.
* Troubleshoot development environment problems.

All implementation decisions were reviewed and tested in the local development environment before being included in the project.

The final application was tested manually to verify that the required Sprint 7 functionality works correctly.
