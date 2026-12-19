# 🛡️ PhishGuard
### Think Before You Click. Stay Safe Online.

<p align="center">
  <img src="https://img.shields.io/badge/CodeAlpha-Cyber%20Security-00C896?style=for-the-badge&logo=shield&logoColor=white" />
  <img src="https://img.shields.io/badge/Project-Phishing%20Awareness-0A192F?style=for-the-badge&logo=hackthebox&logoColor=white" />
  <img src="https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JavaScript-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/Status-Completed-28A745?style=for-the-badge&logo=github&logoColor=white" />
</p>

<p align="center">
  <b>A Web-Based Cybersecurity Awareness & Phishing Prevention Training Platform</b>
</p>

<p align="center">
  Learn to recognize phishing attacks, understand social engineering, identify suspicious messages, and protect your digital identity through interactive cybersecurity education.
</p>

---

## 📌 Table of Contents

- [Overview](#-project-overview)
- [Project Objectives](#-project-objectives)
- [Core Features](#-key-features)
- [Learning Modules](#-learning-modules)
- [System Architecture](#-system-architecture)
- [Application Architecture](#-application-architecture)
- [Quiz Architecture](#-interactive-quiz-architecture)
- [User Learning Journey](#-user-learning-journey)
- [Project Structure](#-project-structure)
- [Technology Stack](#-technology-stack)
- [How the Application Works](#-how-the-application-works)
- [Installation & Setup](#-installation--setup)
- [Quiz Functionality](#-quiz-functionality)
- [Security & Privacy](#-security-and-privacy)
- [Learning Outcomes](#-learning-outcomes)
- [Future Improvements](#-future-improvements)
- [Internship Information](#-internship-information)
- [Author](#-author)

---

## 🌐 Project Overview

**PhishGuard** is a web-based cybersecurity awareness training platform developed as part of the **CodeAlpha Cyber Security Internship – Task 2**.

Phishing is one of the most common forms of cybercrime. Attackers impersonate trusted individuals, organizations, and services to trick people into revealing sensitive information such as passwords, banking details, and personal data.

PhishGuard aims to make cybersecurity awareness easier to understand through structured learning modules, practical examples, security recommendations, and an interactive quiz.

Instead of focusing only on theoretical explanations, the platform guides users through common phishing techniques, warning signs, prevention methods, and knowledge assessment.

### 🎯 The Core Idea

```text
        UNDERSTAND
             |
             v
        RECOGNIZE
             |
             v
         ANALYZE
             |
             v
         PROTECT
             |
             v
          PRACTICE
             |
             v
      CYBER AWARENESS
```

**Think Before You Click. Verify Before You Trust. Stay Protected.**

---

## 🎯 Project Objectives

The primary objectives of PhishGuard are:

- Understand how phishing attacks operate.
- Learn about different types of phishing attacks.
- Identify suspicious emails, links, messages, and websites.
- Understand psychological manipulation through social engineering.
- Learn practical cybersecurity prevention techniques.
- Understand real-world phishing and impersonation incidents.
- Evaluate cybersecurity knowledge through an interactive quiz.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🛡️ Phishing Awareness | Understand phishing attacks and their common types. |
| 🔍 Phishing Recognition | Identify suspicious links, senders, attachments, and messages. |
| 🎭 Social Engineering | Learn how attackers manipulate human trust and emotions. |
| 🔐 Security Practices | Explore practical techniques for online protection. |
| 🌍 Real-World Examples | Understand phishing and Business Email Compromise incidents. |
| 📝 Interactive Quiz | Test cybersecurity knowledge through 10 MCQs. |
| ⚡ Instant Feedback | Receive immediate correct/incorrect feedback with explanations. |
| 📊 Score Tracking | Track quiz progress and calculate the final score. |
| 🔄 Restart Quiz | Restart the assessment and practice again. |
| 📱 Responsive Interface | Access the learning platform on different screen sizes. |

---

## 📚 Learning Modules

PhishGuard contains six structured learning modules.

### 01. Understanding Phishing

Learn what phishing is, why attackers use it, and how they attempt to steal sensitive information.

**Types of phishing covered:**

| Type | Explanation |
|---|---|
| 📧 Email Phishing | Fraudulent emails impersonating trusted organizations. |
| 📱 Smishing | Phishing attacks delivered through SMS messages. |
| 🎯 Spear Phishing | Targeted attacks against specific individuals or organizations. |
| 📞 Vishing | Voice-based phishing through fraudulent phone calls. |
| 👔 Whaling | Targeted attacks against senior executives or high-profile individuals. |
| 🌐 Clone Phishing | Fraudulent copies of legitimate messages containing malicious links or attachments. |

### 02. Recognizing Phishing

Learn to identify common warning signs before interacting with suspicious messages.

- ⚠️ Urgent or threatening language.
- 🔗 Suspicious or misleading links.
- 📨 Unknown or impersonated senders.
- 🔐 Unexpected password or OTP requests.
- 📎 Unusual email attachments.
- 🌍 Fake websites and misleading domain names.

**Important Security Reminder:** HTTPS or a padlock icon does not automatically mean that a website is trustworthy.

### 03. Social Engineering Techniques

Understand how attackers manipulate human behavior instead of directly attacking computer systems.

| Technique | Description |
|---|---|
| 🎭 Pretexting | Creating a false identity or believable story. |
| 🎁 Baiting | Offering something attractive to trick victims. |
| 🚪 Tailgating | Gaining unauthorized physical access by following an authorized person. |
| ⏰ Urgency and Fear | Creating pressure to make victims act without verification. |

### 04. Phishing Prevention & Protection

Learn practical security habits to reduce the risk of phishing attacks.

1. Verify the sender before trusting a message.
2. Think before clicking unexpected links.
3. Use strong and unique passwords.
4. Enable Multi-Factor Authentication (MFA).
5. Keep software and applications updated.
6. Report suspicious emails and messages.

### 05. Real-World Phishing Examples

**Case Study: Google and Facebook Business Email Compromise**

The platform explains a real Business Email Compromise (BEC) fraud case involving the impersonation of a legitimate supplier and fraudulent invoices.

The incident demonstrates why organizations must independently verify payment requests instead of relying only on email communication.

**Educational Phishing Simulation**

A fictional suspicious message claims that an account will be suspended unless the user verifies their password immediately.

The example helps learners recognize:
- Urgent or threatening language.
- Unexpected credential requests.
- Unverified links.

This is an educational example, not a real login page.

### 06. Interactive Phishing Awareness Quiz

The final module evaluates the user's understanding through a 10-question multiple-choice assessment.

It includes:
- Four answer options per question.
- Instant answer feedback.
- Explanations for correct answers.
- Automatic score calculation.
- Progress tracking.
- Final performance message.
- Restart functionality.

---

## 🏗️ System Architecture

PhishGuard follows a simple **client-side architecture** using HTML, CSS, and Vanilla JavaScript.

The HTML layer defines the content and structure, CSS controls the visual presentation, and JavaScript manages quiz interactions and application behavior.

### High-Level System Architecture

```mermaid
flowchart TD
    A(["👤 USER"]) --> B["🌐 Web Browser"]

    B --> C["🖥️ PhishGuard Frontend"]

    C --> D["📄 HTML5<br/>Content & Structure"]
    C --> E["🎨 CSS3<br/>Design & Responsive Layout"]
    C --> F["⚙️ JavaScript<br/>Application Logic"]

    F --> G["📝 Quiz Engine"]
    G --> H["📊 Score & Progress"]
    G --> I["💬 Feedback & Results"]

    D --> J["📚 Learning Modules"]
    E --> K["✨ User Interface"]

    J --> L(["🎓 Cybersecurity Awareness"])
    K --> L
    H --> L
    I --> L

    classDef user fill:#164E63,stroke:#22D3EE,color:#FFFFFF,stroke-width:2px
    classDef browser fill:#1E3A8A,stroke:#60A5FA,color:#FFFFFF,stroke-width:2px
    classDef frontend fill:#312E81,stroke:#A78BFA,color:#FFFFFF,stroke-width:2px
    classDef html fill:#7C2D12,stroke:#FB923C,color:#FFFFFF
    classDef css fill:#164E63,stroke:#38BDF8,color:#FFFFFF
    classDef js fill:#713F12,stroke:#FACC15,color:#FFFFFF
    classDef quiz fill:#14532D,stroke:#4ADE80,color:#FFFFFF
    classDef output fill:#581C87,stroke:#C084FC,color:#FFFFFF
    classDef result fill:#064E3B,stroke:#34D399,color:#FFFFFF,stroke-width:2px

    class A user
    class B browser
    class C frontend
    class D html
    class E css
    class F js
    class G,H,I quiz
    class J,K output
    class L result
```

### Architecture Explanation

| Component | Responsibility |
|---|---|
| User | Interacts with the learning platform. |
| Web Browser | Loads and executes the frontend application. |
| HTML5 | Defines page sections, navigation, content, and quiz elements. |
| CSS3 | Controls colors, typography, layouts, animations, and responsive styling. |
| JavaScript | Handles quiz questions, answer selection, scoring, and results. |
| Quiz Engine | Manages question progression and answer evaluation. |
| Output | Displays learning content, progress, feedback, and final results. |

**Architecture Note:** This is a frontend-only application. It does not use a backend server, database, or external authentication system.

---

## 🧩 Application Architecture

The application is organized into three primary frontend layers.

```mermaid
flowchart TB
    A(["🛡️ PhishGuard Application"])

    A --> B["📄 Presentation Layer"]
    A --> C["⚙️ Interaction Layer"]
    A --> D["🎓 Learning Layer"]

    B --> B1["HTML Structure"]
    B --> B2["CSS Styling"]
    B --> B3["Responsive Layout"]

    C --> C1["JavaScript Event Handling"]
    C --> C2["Quiz State Management"]
    C --> C3["Dynamic DOM Updates"]

    D --> D1["Phishing Education"]
    D --> D2["Threat Recognition"]
    D --> D3["Social Engineering"]
    D --> D4["Security Practices"]
    D --> D5["Real-World Examples"]
    D --> D6["Knowledge Assessment"]

    classDef root fill:#312E81,stroke:#A78BFA,color:#FFFFFF,stroke-width:3px
    classDef presentation fill:#0C4A6E,stroke:#38BDF8,color:#FFFFFF,stroke-width:2px
    classDef interaction fill:#713F12,stroke:#FACC15,color:#FFFFFF,stroke-width:2px
    classDef learning fill:#14532D,stroke:#4ADE80,color:#FFFFFF,stroke-width:2px
    classDef node fill:#1F2937,stroke:#94A3B8,color:#FFFFFF

    class A root
    class B,B1,B2,B3 presentation
    class C,C1,C2,C3 interaction
    class D,D1,D2,D3,D4,D5,D6 learning
```

### Layer Responsibilities

**1. Presentation Layer**
- Provides website structure and navigation.
- Displays learning content and information cards.
- Maintains responsive styling and visual consistency.

**2. Interaction Layer**
- Handles user interactions.
- Generates quiz answer options.
- Updates scores, progress, and feedback.
- Controls quiz navigation and restart behavior.

**3. Learning Layer**
- Delivers educational content.
- Explains phishing methods and warning signs.
- Provides prevention recommendations.
- Evaluates learning through the quiz.

---

## 🔄 Interactive Quiz Architecture

The quiz is powered by JavaScript and uses an array of question objects containing the question text, answer options, correct answer index, and explanation.

### Quiz Execution Flow

```mermaid
flowchart TD
    A(["🚀 Start Quiz"]) --> B["📚 Load Question Data"]
    B --> C["📝 Display Current Question"]
    C --> D["🔘 Display Four Answer Options"]

    D --> E["👤 User Selects Answer"]

    E --> F{"Correct Answer?"}

    F -->|Yes| G["✅ Increase Score"]
    F -->|No| H["❌ Keep Score Unchanged"]

    G --> I["💬 Display Explanation"]
    H --> I

    I --> J["📊 Update Score & Feedback"]
    J --> K{"More Questions?"}

    K -->|Yes| L["➡️ Load Next Question"]
    L --> C

    K -->|No| M["🏆 Calculate Final Score"]
    M --> N["📈 Display Quiz Results"]
    N --> O["🔄 Restart Quiz"]
    O --> B

    classDef start fill:#064E3B,stroke:#34D399,color:#FFFFFF,stroke-width:2px
    classDef process fill:#1E3A8A,stroke:#60A5FA,color:#FFFFFF
    classDef decision fill:#713F12,stroke:#FACC15,color:#FFFFFF,stroke-width:2px
    classDef success fill:#14532D,stroke:#4ADE80,color:#FFFFFF
    classDef error fill:#7F1D1D,stroke:#F87171,color:#FFFFFF
    classDef output fill:#581C87,stroke:#C084FC,color:#FFFFFF

    class A,O start
    class B,C,D,E,I,J,L process
    class F,K decision
    class G success
    class H error
    class M,N output
```

### Quiz State Management

The quiz maintains three main state variables:

| Variable | Purpose |
|---|---|
| `currentQuestion` | Tracks the currently displayed question. |
| `score` | Stores the number of correct answers. |
| `answered` | Prevents multiple answers to the same question. |

The quiz uses DOM manipulation to dynamically update question text, answer buttons, feedback, progress, and final results.

---

## 👤 User Learning Journey

The platform follows a structured learning path, guiding users from basic phishing concepts to practical security awareness.

```mermaid
flowchart TD
    A(["👤 User Visits PhishGuard"])
    A --> B["🏠 Welcome & Introduction"]

    B --> C["📖 Module 01<br/>Understanding Phishing"]
    C --> D["🔍 Module 02<br/>Recognizing Phishing"]
    D --> E["🎭 Module 03<br/>Social Engineering"]
    E --> F["🔐 Module 04<br/>Protection Practices"]
    F --> G["🌍 Module 05<br/>Real-World Examples"]
    G --> H["📝 Module 06<br/>Interactive Quiz"]

    H --> I["📊 Review Quiz Results"]
    I --> J(["🎓 Improved Security Awareness"])

    classDef start fill:#164E63,stroke:#22D3EE,color:#FFFFFF,stroke-width:2px
    classDef module fill:#1E3A8A,stroke:#60A5FA,color:#FFFFFF
    classDef security fill:#14532D,stroke:#4ADE80,color:#FFFFFF
    classDef assessment fill:#713F12,stroke:#FACC15,color:#FFFFFF
    classDef finish fill:#064E3B,stroke:#34D399,color:#FFFFFF,stroke-width:2px

    class A start
    class B,C,D,E,G module
    class F security
    class H,I assessment
    class J finish
```

---

## 📂 Project Structure

```text
CodeAlpha_Phishing_Awareness_Training/
│
├── 📄 index.html
│   └── Main website structure
│       ├── Navigation Bar
│       ├── Hero Section
│       ├── Phishing Awareness
│       ├── Recognizing Phishing
│       ├── Social Engineering
│       ├── Protection Practices
│       ├── Real-World Examples
│       ├── Interactive Quiz
│       └── Footer
│
├── 🎨 style.css
│   └── Complete visual styling
│       ├── CSS Variables
│       ├── Typography
│       ├── Navigation Styling
│       ├── Hero Design
│       ├── Content Cards
│       ├── Quiz Styling
│       ├── Animations
│       └── Responsive Layout
│
├── ⚙️ script.js
│   └── Interactive quiz functionality
│       ├── Question Data
│       ├── Quiz Initialization
│       ├── Question Rendering
│       ├── Answer Validation
│       ├── Score Calculation
│       ├── Feedback Handling
│       ├── Result Generation
│       └── Quiz Restart
│
├── 📦 Phishing-Awareness-Training.zip
│   └── Project ZIP archive
│
└── 📘 README.md
    └── Project documentation
```

---

## 💻 Technology Stack

### Frontend Technologies

| Technology | Usage |
|---|---|
| HTML5 | Website structure and semantic content. |
| CSS3 | Styling, layout, animations, and responsiveness. |
| JavaScript | Quiz logic, event handling, and dynamic content updates. |

### Tools & Development Environment

| Tool | Purpose |
|---|---|
| Visual Studio Code | Code editing and development. |
| Web Browser | Running and testing the application. |
| Git & GitHub | Version control and project hosting. |

### Technology Overview

<p align="center">
  <img src="https://skillicons.dev/icons?i=html,css,js,vscode,git,github" />
</p>

---

## ⚙️ How the Application Works

PhishGuard follows a simple browser-based execution process.

1. The browser loads `index.html`.
2. The HTML file connects the stylesheet and JavaScript file.
3. CSS applies the visual design and responsive layout.
4. JavaScript initializes the quiz question data.
5. The user navigates through the educational modules.
6. When the quiz begins, JavaScript displays the first question.
7. The selected answer is evaluated against the correct answer index.
8. Feedback and score information are updated dynamically.
9. After the final question, the application calculates and displays the result.
10. The user can restart the quiz and practice again.

---

## 🚀 Installation & Setup

PhishGuard does not require any package installation, database configuration, or backend setup.

### 1. Clone the Repository

```bash
git clone https://github.com/Sanhita2006/CodeAlpha_Phishing_Awareness_Training.git
```

### 2. Navigate to the Project Directory

```bash
cd CodeAlpha_Phishing_Awareness_Training
```

### 3. Open the Project

Open the folder using Visual Studio Code:

```bash
code .
```

### 4. Run the Application

Open `index.html` directly in your web browser.

Alternatively, use the **Live Server** extension in Visual Studio Code.

### 5. Explore PhishGuard

- Navigate through the learning modules.
- Read phishing examples and security recommendations.
- Complete all 10 quiz questions.
- Review your final result.
- Restart the quiz to practice again.

---

## 📝 Quiz Functionality

The quiz contains 10 multiple-choice questions covering the following topics:

- Phishing fundamentals.
- Phishing warning signs.
- Social engineering.
- Fake websites.
- Safe browsing practices.
- Baiting attacks.
- Suspicious attachments.
- Strong passwords and MFA.
- Responding to compromised credentials.

### Quiz Evaluation

| Score Percentage | Feedback |
|---|---|
| 80% – 100% | Excellent! Strong understanding of phishing awareness. |
| 50% – 79% | Good effort! Review the lessons to improve your knowledge. |
| Below 50% | Keep learning! Review the training materials and try again. |

### Assessment Features

- One answer selection per question.
- Correct and incorrect answer highlighting.
- Explanation after answering.
- Automatic score updates.
- Question progression.
- Final percentage calculation.
- Restart functionality.

---

## 🔐 Security and Privacy

PhishGuard is designed strictly for educational and cybersecurity awareness purposes.

The application:
- Does not perform real phishing attacks.
- Does not create real credential collection pages.
- Does not require users to enter personal passwords.
- Does not implement account registration or authentication.
- Does not require a backend or database.

The phishing simulation is fictional and intended to demonstrate common warning signs.

---

## 🎓 Learning Outcomes

By completing this project, users can develop a better understanding of:

- Common phishing attack techniques.
- Email and website impersonation.
- Suspicious links and fraudulent messages.
- Social engineering and psychological manipulation.
- Password security and Multi-Factor Authentication.
- Safe online browsing habits.
- Real-world Business Email Compromise incidents.
- Basic cybersecurity risk awareness.

### Key Takeaway

> Cybersecurity is not only about technology. It is also about awareness, verification, and responsible digital behavior.

---

## 🔮 Future Improvements

The following are potential enhancements for future versions:

- More interactive phishing identification exercises.
- Additional real-world cybersecurity case studies.
- Expanded question bank and difficulty levels.
- Detailed quiz performance analytics.
- More accessibility improvements.
- Additional learning modules.
- Optional backend-based progress tracking.

---

## 🏢 Internship Information

This project was developed as part of the **CodeAlpha Cyber Security Internship**.

| Detail | Information |
|---|---|
| Organization | CodeAlpha |
| Domain | Cyber Security |
| Task | Task 2 – Phishing Awareness Training |
| Project Name | PhishGuard |
| Project Type | Web-Based Cybersecurity Awareness Platform |
| Technologies | HTML5, CSS3, JavaScript |

---

## 👩‍💻 Author

**Sanhita Bhattacharjee**

<p align="left">
  <a href="https://github.com/Sanhita2006">
    <img src="https://img.shields.io/badge/GitHub-Sanhita2006-181717?style=for-the-badge&logo=github" />
  </a>
</p>

**Project Repository:**  
https://github.com/Sanhita2006/CodeAlpha_Phishing_Awareness_Training

---

## ⭐ Support

If you find this project useful for learning cybersecurity awareness, consider giving the repository a ⭐ on GitHub.

<p align="center">
  <b>🛡️ PhishGuard — Think Before You Click. Stay Safe Online.</b>
</p>

<p align="center">
  <i>Developed with dedication as part of the CodeAlpha Cyber Security Internship.</i>
</p>
