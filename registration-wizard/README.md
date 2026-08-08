# 🧙‍♀️ Registration Wizard

A modern, responsive, multi-step registration wizard built with **React + Vite**. The project demonstrates enterprise-style form handling using **React Hook Form** and **Zod** validation.

The wizard collects user information across three steps while preserving form data during navigation and providing real-time validation feedback.

---

## 🚀 Live Demo

**Live URL:**
Add your Vercel/Netlify URL here.

Example:

`https://your-registration-wizard.vercel.app`

---

## 📹 Demo Video

**Demo Video:**
Add your 3-minute QA demonstration video URL here.

The demonstration covers:

* Multi-step navigation
* Real-time validation
* Password validation
* Confirm password validation
* Back button data persistence
* Review screen
* Successful registration

---

## 📸 Screenshots

### Step 1 — Personal Information

Add your Step 1 screenshot here.

```text
![Step 1 - Personal Information](./src/screenshots/Step%201.png)
```

### Step 2 — Account Details

Add your Step 2 screenshot here.

```text
![Step 2 - Account Details](./src/screenshots/Step%202.png)
```

### Step 3 — Review & Submit

Add your Step 3 screenshot here.

```text
![Step 3 - Review](./src/screenshots/Step%203.png)
```

### Registration Successful

Add your success-screen screenshot here.

```text
![Registration Successful](./src/screenshots/Step%204.png)
```

---

# ✨ Features

## Multi-Step Registration

The application divides registration into three focused steps:

### Step 1 — Personal Information

* First Name
* Last Name
* Date of Birth
* Real-time validation
* Next button validation

### Step 2 — Account Details

* Email address
* Password
* Confirm password
* Email validation
* Minimum 8-character password validation
* Password matching validation
* Show/Hide password
* Validation success icons
* Back and Next navigation

### Step 3 — Review & Submit

Displays a summary of the information entered by the user before final submission.

The user can review the information and submit the registration.

---

# 🎯 Sprint 7 Requirements

| Requirement                    | Status |
| ------------------------------ | ------ |
| 3-step registration wizard     | ✅      |
| Personal information           | ✅      |
| Account details                | ✅      |
| Review & Submit                | ✅      |
| Next navigation                | ✅      |
| Back navigation                | ✅      |
| Data persistence between steps | ✅      |
| React Hook Form                | ✅      |
| Zod validation                 | ✅      |
| Real-time validation           | ✅      |
| Email validation               | ✅      |
| Password minimum 8 characters  | ✅      |
| Confirm password validation    | ✅      |
| Show/Hide password             | ✅      |
| Conditional Next button        | ✅      |
| Progress indicator             | ✅      |
| Success screen                 | ✅      |
| Responsive design              | ✅      |
| Prompts.md documentation       | ✅      |

---

# 🛠️ Tech Stack

### Frontend

* React
* JavaScript
* Vite
* HTML5
* CSS3

### Form Management

* React Hook Form

### Validation

* Zod
* @hookform/resolvers

### Icons

* React Icons

### Development Tools

* VS Code
* npm
* Git
* GitHub
* Vercel / Netlify

---

# 🧠 Form Architecture

The application follows a component-based architecture.

The main parent component controls the current wizard step and shared form data.

```text
App
│
├── ProgressBar
│
├── StepOne
│   └── Personal Information
│
├── StepTwo
│   └── Account Details
│
├── StepThree
│   └── Review & Submit
│
└── Success
    └── Registration Successful
```

Each step is rendered conditionally based on the active step.

---

# 🔄 Data Persistence

The wizard is designed so that information entered in earlier steps is not lost when navigating between steps.

For example:

```text
Step 1
   ↓
Enter Personal Information
   ↓
Step 2
   ↓
Click Back
   ↓
Step 1
   ↓
Previously entered data remains
```

React Hook Form's `reset()` functionality is used to restore previously saved values when a step is mounted again.

---

# ✅ Validation

Zod schemas are used to define validation rules.

### Email

The email must contain a valid email format.

### Password

The password must contain at least 8 characters.

### Confirm Password

The confirmation password must exactly match the primary password.

Validation occurs while the user is typing.

---

# 🎨 UI / UX Features

The application includes a professional SaaS-style interface with:

* Glassmorphism design
* Animated gradient background
* Animated progress bar
* Step indicators
* Smooth transitions
* Validation icons
* Password visibility controls
* Responsive layout
* Modern buttons
* Error messages
* Animated success screen
* Mobile-friendly design

---

# 📁 Project Structure

```text
registration-wizard/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── ProgressBar.jsx
│   │   ├── StepOne.jsx
│   │   ├── StepTwo.jsx
│   │   ├── StepThree.jsx
│   │   └── Success.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── validation.js
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── Prompts.md
└── README.md
```

---

# ⚙️ Installation

Clone the repository:

```text
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```text
cd registration-wizard
```

Install dependencies:

```text
npm install
```

---

# ▶️ Run Locally

Start the Vite development server:

```text
npm run dev
```

Open the local URL displayed in the terminal.

Usually:

```text
http://localhost:5173
```

---

# 🏗️ Production Build

To create a production build:

```text
npm run build
```

To preview the production build locally:

```text
npm run preview
```

---

# 🌐 Deployment

The project can be deployed using:

* Vercel
* Netlify

### Vercel

1. Push the project to GitHub.
2. Open Vercel.
3. Import the GitHub repository.
4. Select the project.
5. Deploy.
6. Copy the generated live URL.

### Netlify

1. Push the project to GitHub.
2. Open Netlify.
3. Import the GitHub repository.
4. Use the Vite build configuration.
5. Deploy the project.
6. Copy the generated live URL.

---

# 🧪 QA Testing

The following scenarios were tested:

### Test 1 — Step Navigation

```text
Step 1 → Step 2 → Step 3
```

Expected result:

All steps should load correctly.

### Test 2 — Back Navigation

```text
Step 1 → Enter Data → Step 2 → Back
```

Expected result:

Previously entered Step 1 data remains available.

### Test 3 — Invalid Email

Enter an invalid email.

Expected result:

A validation error appears immediately.

### Test 4 — Short Password

Enter fewer than 8 characters.

Expected result:

A password validation error appears and Next remains disabled.

### Test 5 — Password Mismatch

Enter different values for Password and Confirm Password.

Expected result:

A password mismatch error appears.

### Test 6 — Successful Registration

Enter valid information in all three steps.

Expected result:

The Review page appears and submitting the form displays the Registration Successful screen.

---

# 🤖 AI Assistance

AI tools were used as learning and debugging assistants during development.

They were used to:

* Understand React architecture.
* Understand React Hook Form.
* Understand Zod validation.
* Debug console errors.
* Troubleshoot navigation issues.
* Improve UI/UX.
* Understand form-state persistence.
* Debug development environment issues.

A detailed record of AI-assisted development and debugging is available in:

```text
Prompts.md
```

---

# 📚 Learning Outcomes

Through this project, I gained practical experience with:

* React component architecture
* Conditional rendering
* Form state management
* React Hook Form
* Schema-based validation
* Zod
* Props and parent-child communication
* Form persistence
* Client-side validation
* Responsive CSS
* UI animations
* Git and GitHub
* Vite
* Production builds
* Deployment

---

# 👩‍💻 Author

**Shivani Sirohi**

MCA Postgraduate

---

# 📌 Project Status

**Sprint 7 — Registration Wizard**

Status: ✅ Completed

The application fulfills the core Sprint 7 requirements and includes additional UI/UX improvements for a more professional onboarding experience.
