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
  A responsive, interactive cybersecurity awareness website designed to help users understand phishing attacks, recognize suspicious messages, identify social engineering techniques, and develop safer online habits.
</p>

---

## 🌐 Project Overview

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

# ✨ Key Features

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

## 1. High-Level Architecture

```mermaid
flowchart TD
    A["User / Web Browser"] --> B["PhishGuard Website"]

    B --> C["index.html"]
    B --> D["style.css"]
    B --> E["script.js"]

    C --> F["Website Structure & Learning Content"]
    D --> G["Visual Design & Responsive Layout"]
    E --> H["Interactive Quiz Engine"]

    F --> I["Phishing Awareness Modules"]
    F --> J["Social Engineering Content"]
    F --> K["Security Best Practices"]
    F --> L["Real-World Examples"]

    H --> M["Question Rendering"]
    H --> N["Answer Validation"]
    H --> O["Score Calculation"]
    H --> P["Instant Feedback"]
    H --> Q["Quiz Results & Restart"]

    I --> R["Learning Experience"]
    J --> R
    K --> R
    L --> R
    M --> R
    N --> R
    O --> R
    P --> R
    Q --> R
```

## 2. Application Architecture

```mermaid
flowchart TB
    A["PhishGuard Application"]

    A --> B["Presentation Layer"]
    A --> C["Styling Layer"]
    A --> D["Interaction Layer"]

    B --> E["index.html"]
    C --> F["style.css"]
    D --> G["script.js"]

    E --> H["Navigation"]
    E --> I["Hero Section"]
    E --> J["Learning Sections"]
    E --> K["Quiz Interface"]

    F --> L["Typography & Colors"]
    F --> M["Cards & Layout"]
    F --> N["Responsive Design"]

    G --> O["Question Data"]
    G --> P["Quiz State"]
    G --> Q["Answer Checking"]
    G --> R["Score & Results"]
```

## 3. User Learning Workflow

The website follows a structured learning journey:

```mermaid
flowchart TD
    A["Visit PhishGuard"] --> B["Explore Introduction"]
    B --> C["Understand Phishing"]
    C --> D["Recognize Warning Signs"]
    D --> E["Learn Social Engineering"]
    E --> F["Study Protection Methods"]
    F --> G["Explore Real-World Examples"]
    G --> H["Take Interactive Quiz"]
    H --> I["Receive Instant Feedback"]
    I --> J["View Final Score"]
    J --> K{"Want to Try Again?"}
    K -->|Yes| H
    K -->|No| L["Complete Training"]
```

---

# 📚 Complete Learning Modules

PhishGuard is organized into six major learning sections.

## Module 01 — Understanding Phishing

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

**Learning Outcome:** Understand different phishing techniques and the ways attackers use trusted communication channels to deceive people.

## Module 02 — Recognizing Phishing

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

### Important Security Lesson

**HTTPS does not automatically mean a website is trustworthy.**

A secure connection does not prove that the website operator is legitimate. Always verify the domain and the source of a request.

**Learning Outcome:** Develop the ability to identify suspicious communication and avoid interacting with potentially fraudulent links and websites.

## Module 03 — Social Engineering Techniques

**Website Section:** `#social-engineering`

Social engineering attacks exploit human psychology rather than relying only on technical vulnerabilities.

### Techniques Explained

| Technique | Description |
|---|---|
| Pretexting | Creating a false identity or believable story to obtain information. |
| Baiting | Offering something attractive to trick a person into taking an unsafe action. |
| Tailgating | Gaining unauthorized physical access by following an authorized person. |
| Urgency and Fear | Creating panic or pressure to influence decisions without verification. |

**Learning Outcome:** Understand how attackers exploit trust, curiosity, fear, and human behavior to manipulate victims.

## Module 04 — Phishing Prevention

**Website Section:** `#protection`

This module presents practical security habits that help reduce the risk of phishing attacks.

### Six Essential Protection Practices

| No. | Practice | Why It Matters |
|---|---|---|
| 01 | Verify the Sender | Confirm the identity of the sender before trusting unexpected requests. |
| 02 | Think Before Clicking | Avoid suspicious links and visit official websites directly. |
| 03 | Use Strong Passwords | Use unique passwords and a trusted password manager. |
| 04 | Enable MFA | Add an extra authentication layer to online accounts. |
| 05 | Keep Software Updated | Install security updates for operating systems and applications. |
| 06 | Report Suspicious Messages | Report suspected phishing attempts to the relevant organization or security team. |

**Learning Outcome:** Build safer online habits and understand how simple security practices can prevent common phishing incidents.

## Module 05 — Real-World Phishing Examples

**Website Section:** `#examples`

This section connects theoretical knowledge with practical examples.

### Case Study: Google & Facebook Business Email Compromise

The website describes a business email compromise fraud case involving impersonation of a legitimate supplier and fraudulent invoices.

The incident demonstrates how attackers can exploit trust in business communication and manipulate employees into making unauthorized payments.

**Key Lessons:**

- Verify unexpected payment requests independently.
- Do not trust an email based only on its display name.
- Confirm changes to payment information through a separate trusted channel.
- Follow organizational financial approval procedures.

### Educational Phishing Simulation

The website also presents a fictional example of a message threatening account suspension unless the recipient immediately verifies their password.

**Warning Signs:**

- Artificial urgency.
- Unexpected credential requests.
- Unverified links.
- Threatening language.

This is an educational example, not a real credential collection page.

## Module 06 — Interactive Phishing Awareness Quiz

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

### Quiz Execution Architecture

```mermaid
flowchart TD
    A["Start Quiz"] --> B["Load Question"]
    B --> C["Display Four Options"]
    C --> D["User Selects Answer"]
    D --> E["Validate Answer"]

    E --> F{"Correct?"}

    F -->|Yes| G["Increase Score"]
    F -->|No| H["Keep Score Unchanged"]

    G --> I["Display Explanation"]
    H --> I

    I --> J{"More Questions?"}

    J -->|Yes| K["Load Next Question"]
    K --> B

    J -->|No| L["Calculate Percentage"]
    L --> M["Display Final Results"]
    M --> N["Restart Quiz"]
```

### Score Calculation

The quiz calculates the percentage using:

```text
Percentage = (Correct Answers / Total Questions) × 100
```

The result message depends on the final percentage:

| Score | Feedback |
|---|---|
| 80% or above | Excellent! Strong understanding of phishing awareness. |
| 50%–79% | Good effort! Review the lessons to improve your knowledge. |
| Below 50% | Keep learning! Review the training materials and try again. |

**Learning Outcome:** Evaluate phishing awareness through practical questions and immediate explanations.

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

### `index.html` — Presentation Structure

Contains:

- Navigation bar
- Hero section
- Phishing awareness content
- Phishing warning signs
- Social engineering content
- Protection practices
- Real-world examples
- Interactive quiz interface
- Footer

### `style.css` — Visual Design

Responsible for:

- Website colors and typography
- Navigation styling
- Hero section layout
- Content cards and grids
- Buttons and interactive elements
- Quiz appearance
- Responsive layout for different screen sizes

### `script.js` — Interactive Functionality

Responsible for:

- Quiz question data
- Displaying questions and answer options
- Validating selected answers
- Disabling answer options after selection
- Displaying correct and incorrect feedback
- Updating the score
- Moving between questions
- Calculating final results
- Restarting the quiz

---

# 🛠️ Technology Stack

<details>
<summary><b>View Technology Details</b></summary>

| Technology | Role |
|---|---|
| HTML5 | Website structure and semantic content |
| CSS3 | Styling, layout, and responsive interface |
| Vanilla JavaScript | Quiz logic and user interactions |
| DOM Manipulation | Dynamically updating quiz elements |
| Event Listeners | Handling user answer selections and navigation |
| CSS Media Queries | Adapting the layout to different screen sizes |

</details>

### Why These Technologies?

The project uses core front-end technologies without requiring a large framework.

- HTML keeps the content structured.
- CSS creates a consistent visual experience.
- JavaScript adds interactivity without requiring a backend.
- The lightweight architecture makes the project easy to run and understand.

---

# ⚙️ How to Run the Project

PhishGuard is a static website. It does not require Python, Node.js, a database, or a backend server.

## Step 01 — Clone the Repository

```bash
git clone https://github.com/Sanhita2006/CodeAlpha_Phishing_Awareness_Training.git
```

## Step 02 — Open the Project Folder

```bash
cd CodeAlpha_Phishing_Awareness_Training
```

## Step 03 — Open in VS Code

```bash
code .
```

## Step 04 — Run the Website

Simply open:

```text
index.html
```

in your preferred web browser.

Alternatively, use the VS Code Live Server extension and select:

```text
Open with Live Server
```

### No Additional Installation Required!

The website uses HTML, CSS, and browser-native JavaScript.

---

# 🔄 Internal Application Flow

The project separates content presentation from interactive quiz behavior.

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

# 🎓 Learning Outcomes

Developing and exploring this project helps strengthen knowledge in:

| Area | Skills Developed |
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

The current project provides a foundation for further development.

Possible future enhancements include:

- Add interactive phishing email analysis exercises.
- Add a suspicious URL identification exercise.
- Add more quiz questions and difficulty levels.
- Add learning progress tracking.
- Add a certificate-style completion summary.
- Add accessibility improvements and keyboard navigation.
- Add additional real-world case studies.
- Add multilingual training content.
- Add more interactive learning scenarios.

These are proposed improvements, not existing features.

---

# 🎯 Core Security Message

Phishing prevention begins with awareness.

Before trusting an unexpected message, always:

```text
       STOP
         ↓
       CHECK
         ↓
      VERIFY
         ↓
      PROTECT
         ↓
       REPORT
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

GitHub: [@Sanhita2006](https://github.com/Sanhita2006)

Project Repository: [CodeAlpha_Phishing_Awareness_Training](https://github.com/Sanhita2006/CodeAlpha_Phishing_Awareness_Training)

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
