# 🛡️ PhishGuard — Phishing Awareness Training

<p align="center">
  <img src="https://img.shields.io/badge/Project-PhishGuard-0D9488?style=for-the-badge&logo=shieldsdotio&logoColor=white" />
  <img src="https://img.shields.io/badge/HTML5-Structure-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-Responsive%20UI-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-Interactive%20Quiz-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/CodeAlpha-Internship-success?style=for-the-badge" />
</p>

<p align="center">
  <b>Think Before You Click. Stay Safe Online.</b>
</p>

<p align="center">
  A responsive and interactive cybersecurity awareness platform designed to help users understand phishing attacks, recognize suspicious messages, identify social engineering techniques, and develop safer online habits.
</p>

---

## 🌐 About The Project

**PhishGuard** is a web-based Phishing Awareness Training platform developed as part of the **CodeAlpha Cyber Security Internship — Task 2**.

Phishing is one of the most common forms of cybercrime. Attackers impersonate trusted organizations or individuals through emails, text messages, phone calls, and fake websites to manipulate people into revealing sensitive information or performing unsafe actions.

PhishGuard transforms cybersecurity awareness into a structured learning experience.

Instead of presenting only theoretical information, the website guides users through different learning sections, demonstrates phishing warning signs, explains social engineering techniques, shares real-world examples, and provides an interactive quiz to test their knowledge.

### 🎯 Project Objectives

- Understand phishing attacks and their common types.
- Recognize suspicious emails, messages, links, and websites.
- Learn how social engineering manipulates human behavior.
- Understand common warning signs of fraudulent communication.
- Follow practical cybersecurity protection methods.
- Learn from real-world phishing and impersonation incidents.
- Test phishing awareness through an interactive quiz.

---

# 🚀 Key Features

| Feature | Description |
|---|---|
| 🛡️ Phishing Awareness | Explains phishing attacks and their common types. |
| 🔍 Phishing Recognition | Teaches users to identify suspicious messages, senders, URLs, and websites. |
| 🎭 Social Engineering | Explains techniques used to manipulate human trust and emotions. |
| 🔐 Security Best Practices | Provides practical methods to reduce phishing risks. |
| 🌍 Real-World Examples | Demonstrates how phishing and impersonation can affect organizations. |
| 🧠 Interactive Quiz | Includes 10 multiple-choice questions to test cybersecurity knowledge. |
| ⚡ Instant Feedback | Displays correct or incorrect answers with explanations. |
| 📊 Score Tracking | Tracks the user's score during the quiz. |
| 📈 Progress Indicator | Displays quiz progress as users answer questions. |
| 🔄 Restart Quiz | Allows users to retake the quiz. |
| 📱 Responsive Interface | Designed for desktop and mobile screens. |

---

# 🏗️ System Architecture

PhishGuard follows a lightweight front-end architecture using three core technologies:

- **HTML5** defines the structure and educational content.
- **CSS3** controls the visual appearance, layout, and responsive design.
- **JavaScript** manages the interactive quiz, answer validation, score calculation, feedback, and navigation between questions.

## 1. 🌈 High-Level System Architecture

```mermaid
flowchart TD
    A(["🌐 User / Web Browser"]):::user
    B["🛡️ PhishGuard Website"]:::core

    A --> B

    B --> C["📄 index.html"]:::html
    B --> D["🎨 style.css"]:::css
    B --> E["⚡ script.js"]:::js

    C --> F["📚 Website Structure & Learning Content"]:::content
    D --> G["✨ Visual Design & Responsive Layout"]:::design
    E --> H["🧠 Interactive Quiz Engine"]:::engine

    F --> I["🎯 Phishing Awareness"]:::learning
    F --> J["🎭 Social Engineering"]:::learning
    F --> K["🔐 Security Best Practices"]:::learning
    F --> L["🌍 Real-World Examples"]:::learning

    H --> M["❓ Question Rendering"]:::quiz
    H --> N["✅ Answer Validation"]:::success
    H --> O["📊 Score Calculation"]:::success
    H --> P["💬 Instant Feedback"]:::quiz
    H --> Q["🏆 Final Results"]:::success

    classDef user fill:#1D4ED8,stroke:#93C5FD,color:#FFFFFF,stroke-width:3px
    classDef core fill:#6D28D9,stroke:#C4B5FD,color:#FFFFFF,stroke-width:3px
    classDef html fill:#EA580C,stroke:#FDBA74,color:#FFFFFF,stroke-width:2px
    classDef css fill:#2563EB,stroke:#93C5FD,color:#FFFFFF,stroke-width:2px
    classDef js fill:#CA8A04,stroke:#FDE047,color:#FFFFFF,stroke-width:2px
    classDef content fill:#0E7490,stroke:#67E8F9,color:#FFFFFF
    classDef design fill:#1D4ED8,stroke:#93C5FD,color:#FFFFFF
    classDef engine fill:#7E22CE,stroke:#D8B4FE,color:#FFFFFF
    classDef learning fill:#047857,stroke:#6EE7B7,color:#FFFFFF
    classDef quiz fill:#B45309,stroke:#FCD34D,color:#FFFFFF
    classDef success fill:#15803D,stroke:#86EFAC,color:#FFFFFF
```

## 2. 🎨 Application Architecture

```mermaid
flowchart TB
    A(["🛡️ PHISHGUARD APPLICATION"]):::main

    A --> B["🎨 Presentation Layer"]:::blue
    A --> C["✨ Styling Layer"]:::purple
    A --> D["⚡ Interaction Layer"]:::orange

    B --> E["📄 index.html"]:::blue
    C --> F["🎨 style.css"]:::purple
    D --> G["💻 script.js"]:::orange

    E --> H["🧭 Navigation"]:::cyan
    E --> I["🌐 Hero Section"]:::cyan
    E --> J["📚 Learning Modules"]:::cyan
    E --> K["🧠 Quiz Interface"]:::cyan

    F --> L["Typography & Colors"]:::pink
    F --> M["Cards & Layout"]:::pink
    F --> N["Responsive Design"]:::pink

    G --> O["❓ Question Data"]:::green
    G --> P["🔄 Quiz State"]:::green
    G --> Q["✅ Answer Validation"]:::green
    G --> R["🏆 Score & Results"]:::green

    classDef main fill:#581C87,stroke:#D8B4FE,color:#FFFFFF,stroke-width:4px
    classDef blue fill:#1D4ED8,stroke:#93C5FD,color:#FFFFFF,stroke-width:2px
    classDef purple fill:#7C3AED,stroke:#C4B5FD,color:#FFFFFF,stroke-width:2px
    classDef orange fill:#C2410C,stroke:#FDBA74,color:#FFFFFF,stroke-width:2px
    classDef cyan fill:#0E7490,stroke:#67E8F9,color:#FFFFFF
    classDef pink fill:#BE185D,stroke:#F9A8D4,color:#FFFFFF
    classDef green fill:#047857,stroke:#6EE7B7,color:#FFFFFF
```

## 3. 🗺️ User Learning Journey

```mermaid
flowchart TD
    A(["🚀 Start Training"]):::start
    B["🌐 Explore Introduction"]:::blue
    C["🎣 Understand Phishing"]:::purple
    D["🔍 Recognize Warning Signs"]:::orange
    E["🎭 Learn Social Engineering"]:::pink
    F["🔐 Study Protection Methods"]:::green
    G["🌍 Explore Real-World Examples"]:::cyan
    H["🧠 Take Interactive Quiz"]:::quiz
    I["💬 Receive Instant Feedback"]:::feedback
    J["🏆 View Final Score"]:::success
    K{"Try Again?"}:::decision
    L(["🎓 Training Completed"]):::finish

    A --> B --> C --> D --> E --> F --> G --> H --> I --> J --> K
    K -->|Yes| H
    K -->|No| L

    classDef start fill:#1D4ED8,stroke:#93C5FD,color:#FFFFFF,stroke-width:3px
    classDef blue fill:#2563EB,stroke:#BFDBFE,color:#FFFFFF
    classDef purple fill:#7C3AED,stroke:#DDD6FE,color:#FFFFFF
    classDef orange fill:#C2410C,stroke:#FDBA74,color:#FFFFFF
    classDef pink fill:#BE185D,stroke:#F9A8D4,color:#FFFFFF
    classDef green fill:#047857,stroke:#6EE7B7,color:#FFFFFF
    classDef cyan fill:#0E7490,stroke:#67E8F9,color:#FFFFFF
    classDef quiz fill:#B45309,stroke:#FCD34D,color:#FFFFFF
    classDef feedback fill:#6D28D9,stroke:#C4B5FD,color:#FFFFFF
    classDef success fill:#15803D,stroke:#86EFAC,color:#FFFFFF
    classDef decision fill:#92400E,stroke:#FDE68A,color:#FFFFFF,stroke-width:3px
    classDef finish fill:#065F46,stroke:#6EE7B7,color:#FFFFFF,stroke-width:3px
```

## 4. 🧠 Interactive Quiz Architecture

```mermaid
flowchart TD
    A(["🧠 Start Quiz"]):::start
    B["📥 Load Question"]:::blue
    C["📋 Display Four Options"]:::purple
    D["👆 User Selects Answer"]:::orange
    E["⚙️ Validate Answer"]:::process

    F{"Correct Answer?"}:::decision

    G["✅ Increase Score"]:::success
    H["❌ Score Unchanged"]:::error

    I["💬 Display Explanation"]:::feedback
    J{"More Questions?"}:::decision
    K["➡️ Load Next Question"]:::blue
    L["📊 Calculate Percentage"]:::process
    M(["🏆 Display Final Results"]):::success
    N{"Restart Quiz?"}:::decision

    A --> B --> C --> D --> E --> F
    F -->|Yes| G
    F -->|No| H
    G --> I
    H --> I
    I --> J
    J -->|Yes| K
    K --> B
    J -->|No| L
    L --> M
    M --> N
    N -->|Yes| A
    N -->|No| O(["🎓 Finish"]):::finish

    classDef start fill:#1D4ED8,stroke:#93C5FD,color:#FFFFFF,stroke-width:3px
    classDef blue fill:#2563EB,stroke:#BFDBFE,color:#FFFFFF
    classDef purple fill:#7C3AED,stroke:#DDD6FE,color:#FFFFFF
    classDef orange fill:#C2410C,stroke:#FDBA74,color:#FFFFFF
    classDef process fill:#0E7490,stroke:#67E8F9,color:#FFFFFF
    classDef decision fill:#92400E,stroke:#FDE68A,color:#FFFFFF,stroke-width:2px
    classDef success fill:#047857,stroke:#6EE7B7,color:#FFFFFF,stroke-width:2px
    classDef error fill:#B91C1C,stroke:#FCA5A5,color:#FFFFFF
    classDef feedback fill:#6D28D9,stroke:#C4B5FD,color:#FFFFFF
    classDef finish fill:#065F46,stroke:#6EE7B7,color:#FFFFFF,stroke-width:3px
```

---

# 📚 Complete Learning Modules

PhishGuard is organized into six major learning sections.

## 01. 🎣 Understanding Phishing

**Website Section:** `#learn`

This section introduces phishing and explains how attackers use deception to obtain sensitive information.

### Topics Covered

| Topic | Explanation |
|---|---|
| What is Phishing? | Understanding phishing as a form of cyberattack. |
| Email Phishing | Fraudulent emails impersonating trusted organizations. |
| Smishing | Phishing attacks delivered through SMS messages. |
| Spear Phishing | Targeted phishing attacks against specific individuals or organizations. |
| Vishing | Voice-based phishing through phone calls. |
| Whaling | Targeted attacks against senior executives or high-profile individuals. |
| Clone Phishing | Fraudulent copies of legitimate messages containing malicious links or attachments. |

<text color="#10B981" weight="semibold">Learning Outcome:</text>

Understand different phishing techniques and the ways attackers use trusted communication channels to deceive people.

## 02. 🔍 Recognizing Phishing

**Website Section:** `#recognize`

This module teaches users how to identify suspicious communication before interacting with it.

### Warning Signs

| Indicator | What to Check |
|---|---|
| Urgent Language | Threats, artificial deadlines, or demands for immediate action. |
| Suspicious Links | URLs that imitate legitimate websites. |
| Unknown Senders | Unfamiliar or misleading email addresses. |
| Password Requests | Unexpected requests for passwords, OTPs, or banking information. |
| Unexpected Attachments | Files received from unknown or unverified senders. |
| Fake Websites | Unusual domain names, spelling errors, and misleading URLs. |

**Important Security Lesson:** HTTPS does not automatically mean a website is trustworthy. Always verify the domain and the source of a request.

## 03. 🎭 Social Engineering Techniques

**Website Section:** `#social-engineering`

Social engineering attacks exploit human psychology rather than relying only on technical vulnerabilities.

| Technique | Description |
|---|---|
| Pretexting | Creating a false identity or believable story to obtain information. |
| Baiting | Offering something attractive to trick a person into taking an unsafe action. |
| Tailgating | Gaining unauthorized physical access by following an authorized person. |
| Urgency and Fear | Creating panic or pressure to influence decisions without verification. |

**Learning Outcome:** Understand how attackers exploit trust, curiosity, fear, and human behavior.

## 04. 🔐 Phishing Prevention

**Website Section:** `#protection`

### Six Essential Protection Practices

| No. | Practice | Why It Matters |
|---|---|---|
| 01 | Verify the Sender | Confirm the identity of the sender. |
| 02 | Think Before Clicking | Avoid suspicious links and visit official websites directly. |
| 03 | Use Strong Passwords | Use unique passwords and a trusted password manager. |
| 04 | Enable MFA | Add an extra authentication layer. |
| 05 | Keep Software Updated | Install security updates. |
| 06 | Report Suspicious Messages | Report suspected phishing attempts. |

**Learning Outcome:** Build safer online habits and reduce common phishing risks.

## 05. 🌍 Real-World Phishing Examples

**Website Section:** `#examples`

### Case Study: Google & Facebook Business Email Compromise

The website describes a business email compromise fraud case involving impersonation of a legitimate supplier and fraudulent invoices.

**Key Lessons:**

- Verify unexpected payment requests independently.
- Do not trust an email based only on its display name.
- Confirm payment changes through a separate trusted channel.
- Follow organizational financial approval procedures.

### Educational Phishing Simulation

The website also presents a fictional example of a message threatening account suspension unless the recipient immediately verifies their password.

**Warning Signs:**

- Artificial urgency.
- Unexpected credential requests.
- Unverified links.
- Threatening language.

This is an educational example, not a real credential collection page.

## 06. 🧠 Interactive Phishing Awareness Quiz

**Website Section:** `#quiz`

The final module tests the knowledge gained from the previous learning sections.

### Quiz Features

| Feature | Description |
|---|---|
| Total Questions | 10 |
| Question Type | Multiple Choice |
| Options | 4 options per question |
| Answer Validation | Checks the selected answer |
| Instant Feedback | Displays correct or incorrect feedback |
| Explanations | Provides explanations for answers |
| Score Tracking | Updates the score |
| Progress Bar | Shows quiz progression |
| Final Results | Displays total score and percentage |
| Restart | Resets the quiz for another attempt |

### Score Calculation

```text
Percentage = (Correct Answers / Total Questions) × 100
```

| Score | Feedback |
|---|---|
| 80% or above | Excellent! Strong understanding of phishing awareness. |
| 50%–79% | Good effort! Review the lessons to improve your knowledge. |
| Below 50% | Keep learning! Review the training materials and try again. |

---

# 📂 Repository Structure

```text
CodeAlpha_Phishing_Awareness_Training/
│
├── 📄 index.html
│   └── Main website structure and educational content
│
├── 🎨 style.css
│   └── Website styling, layout, cards, and responsive design
│
├── ⚡ script.js
│   └── Interactive quiz logic and JavaScript functionality
│
├── 📦 Phishing-Awareness-Training.zip
│   └── Project ZIP archive
│
└── 📘 README.md
    └── Project documentation
```

## File Responsibilities

| File | Responsibility |
|---|---|
| `index.html` | Main website structure, navigation, educational content, and quiz interface. |
| `style.css` | Colors, typography, layout, cards, buttons, and responsive design. |
| `script.js` | Quiz questions, answer validation, feedback, score calculation, and restart functionality. |
| `Phishing-Awareness-Training.zip` | Project ZIP archive. |
| `README.md` | Project documentation and setup guide. |

---

# 🛠️ Technology Stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=html,css,js,vscode,git,github" />
</p>

| Technology | Role |
|---|---|
| HTML5 | Website structure and semantic content |
| CSS3 | Styling, layout, and responsive interface |
| Vanilla JavaScript | Quiz logic and user interactions |
| DOM Manipulation | Dynamically updating quiz elements |
| Event Listeners | Handling user selections and navigation |
| CSS Media Queries | Adapting the layout to different screen sizes |

### Why These Technologies?

- HTML keeps the content structured.
- CSS creates a consistent visual experience.
- JavaScript adds interactivity without requiring a backend.
- The lightweight architecture makes the project easy to run and understand.

---

# ⚙️ How to Run the Project

PhishGuard is a static website. It does not require Python, Node.js, a database, or a backend server.

### Step 01 — Clone the Repository

```bash
git clone https://github.com/Sanhita2006/CodeAlpha_Phishing_Awareness_Training.git
```

### Step 02 — Open the Project Folder

```bash
cd CodeAlpha_Phishing_Awareness_Training
```

### Step 03 — Open in VS Code

```bash
code .
```

### Step 04 — Run the Website

Simply open:

```text
index.html
```

in your preferred web browser.

Alternatively, use the VS Code Live Server extension and select **Open with Live Server**.

<badge color="success">No additional installation required</badge>

---

# 🔄 Internal Application Execution Flow

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant HTML as index.html
    participant CSS as style.css
    participant JS as script.js
    participant Quiz as Quiz Engine

    User->>Browser: Open Website
    Browser->>HTML: Load HTML
    HTML->>CSS: Load Stylesheet
    HTML->>JS: Load JavaScript
    JS->>Quiz: Initialize Quiz
    Quiz->>HTML: Render First Question

    User->>Quiz: Select Answer
    Quiz->>Quiz: Validate Answer
    Quiz->>HTML: Display Feedback and Score

    User->>Quiz: Click Next Question
    Quiz->>HTML: Render Next Question

    Quiz->>HTML: Display Final Results
    User->>Quiz: Restart Quiz
    Quiz->>HTML: Reset Quiz State
```

---

# 🔐 Security & Privacy

PhishGuard is designed as a defensive cybersecurity education project.

### What the Project Does

- Educates users about phishing and social engineering.
- Demonstrates suspicious-message scenarios.
- Provides security awareness guidance.
- Runs a local interactive knowledge quiz.

### What the Project Does Not Do

- It does not perform real phishing attacks.
- It does not collect passwords or OTPs.
- It does not provide a real credential submission form.
- It does not send quiz answers to a remote server.
- It does not require user account registration.

**Disclaimer:** This project is intended for educational and cybersecurity awareness purposes only. It is not a replacement for professional security training, organizational security policies, or technical security controls.

---

# 📚 Concepts & Skills Learned

| Area | Learning Outcome |
|---|---|
| Cybersecurity | Phishing awareness and online safety |
| Social Engineering | Understanding human-based attack techniques |
| Web Development | HTML structure and CSS styling |
| JavaScript | Functions, conditions, arrays, and event handling |
| DOM Manipulation | Dynamic webpage updates |
| UI/UX | User-friendly content organization |
| Responsive Design | Supporting different screen sizes |
| Problem Solving | Building an interactive quiz workflow |
| Security Awareness | Identifying suspicious online activities |

---

# 🚀 Future Improvements

The following are possible extensions for future versions. They are not claimed as current features.

- Add interactive phishing email analysis exercises.
- Add a suspicious URL identification exercise.
- Add more quiz questions and difficulty levels.
- Add learning progress tracking.
- Add a certificate-style completion summary.
- Add accessibility improvements and keyboard navigation.
- Add additional real-world case studies.
- Add multilingual training content.
- Add more interactive learning scenarios.

---

# 🎯 Core Security Message

Phishing prevention begins with awareness.

```mermaid
flowchart TD
    A(["🛑 STOP"]):::red
    B["🔍 CHECK"]:::orange
    C["🔐 VERIFY"]:::blue
    D["🛡️ PROTECT"]:::green
    E(["🚨 REPORT"]):::purple

    A --> B --> C --> D --> E

    classDef red fill:#B91C1C,stroke:#FCA5A5,color:#FFFFFF,stroke-width:3px
    classDef orange fill:#C2410C,stroke:#FDBA74,color:#FFFFFF,stroke-width:2px
    classDef blue fill:#1D4ED8,stroke:#93C5FD,color:#FFFFFF,stroke-width:2px
    classDef green fill:#047857,stroke:#6EE7B7,color:#FFFFFF,stroke-width:2px
    classDef purple fill:#6D28D9,stroke:#C4B5FD,color:#FFFFFF,stroke-width:3px
```

- **STOP** before reacting to unexpected messages.
- **CHECK** the sender, message, and website address.
- **VERIFY** unusual requests through trusted channels.
- **PROTECT** accounts using strong passwords and MFA.
- **REPORT** suspicious communication.

---

# 🎓 Internship Information

| Field | Details |
|---|---|
| Organization | CodeAlpha |
| Internship Domain | Cyber Security |
| Task Number | Task 2 |
| Task Name | Phishing Awareness Training |
| Project Name | PhishGuard |
| Project Type | Web-Based Cybersecurity Awareness Website |
| Technologies | HTML5, CSS3, JavaScript |

---

# 👩‍💻 Author

**Sanhita Bhattacharjee**

- GitHub: [@Sanhita2006](https://github.com/Sanhita2006)
- Repository: [CodeAlpha_Phishing_Awareness_Training](https://github.com/Sanhita2006/CodeAlpha_Phishing_Awareness_Training)

---

<p align="center">
  <b>🛡️ PHISHGUARD</b>
</p>

<p align="center">
  <b>Think Before You Click. Stay Safe Online.</b>
</p>

<p align="center">
  Built with HTML, CSS & JavaScript for Cybersecurity Awareness.
</p>
