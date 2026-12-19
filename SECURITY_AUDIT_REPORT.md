# CODEALPHA CYBER SECURITY INTERNSHIP
## Task 3 – Secure Coding Review

**Project Name:** PhishGuard – Phishing Awareness Training Website  
**Programming Languages:** HTML, CSS, JavaScript  
**Tools Used:** Visual Studio Code, ESLint, ESLint Security Plugin  
**Review Date:** 19 December 2026

---

### 1. Project Overview

PhishGuard is a cybersecurity awareness training website designed to educate users about phishing attacks, social engineering techniques, suspicious emails, and online safety practices.

The application includes educational content and an interactive quiz containing 10 questions.

### 2. Objective

The objective of this secure coding review was to inspect the application's source code, identify potential security weaknesses, evaluate coding practices, and recommend appropriate security improvements.

### 3. Tools and Techniques Used

- Manual Source Code Review
- ESLint Static Code Analysis
- ESLint Security Plugin
- HTML, CSS and JavaScript Inspection

### 4. Security Findings

**Finding 1: Potential Object Injection Warnings**

- Severity: Low / Requires Review
- Location: script.js
- Evidence: ESLint reported two warnings under `security/detect-object-injection`.
- Description: The static analyzer identified two code patterns that may involve dynamic object access.
- Recommendation: Review the affected expressions and validate array indexes and object access.
- Status: Warnings identified; not confirmed as exploitable vulnerabilities.

**Finding 2: Content Security Policy Not Configured in Reviewed HTML**

- Severity: Security Improvement
- Location: index.html
- Description: No Content Security Policy configuration was observed in the supplied HTML.
- Recommendation: Configure an appropriate CSP through HTTP response headers on the hosting server.

**Finding 3: Third-Party Font Dependency**

- Severity: Low
- Location: style.css
- Description: Google Fonts is loaded through an external resource.
- Recommendation: Consider self-hosting fonts or reviewing the privacy and availability implications of third-party resources.

**Finding 4: Inline CSS Usage**

- Severity: Low
- Location: index.html
- Description: An inline style attribute is used for the quiz result element.
- Recommendation: Move inline styling into the external CSS file to support stricter Content Security Policy configurations.

**Finding 5: Automated Testing Not Configured**

- Severity: Low
- Location: package.json
- Description: The test script is still the default placeholder.
- Recommendation: Add automated tests for quiz functionality and important application behavior.

### 5. Positive Security Practices Identified

The application already follows several secure coding practices:

1. Uses `textContent` for displaying text.
2. Uses `replaceChildren()` instead of clearing content with `innerHTML`.
3. No `eval()` usage was identified in the reviewed JavaScript.
4. No `document.write()` usage was identified.
5. Uses event listeners instead of inline JavaScript event handlers.
6. Uses `defer` when loading the JavaScript file.
7. Uses button elements with appropriate `type="button"` attributes.
8. Prevents users from answering the same quiz question multiple times.

### 6. Static Analysis Results

**Command Executed:**

`npx eslint script.js`

**Observed Output:**

- Errors: 0
- Warnings: 2
- Security rule: `security/detect-object-injection`

The two warnings were documented for further review. They do not independently establish exploitable vulnerabilities.

### 7. Remediation Performed

The following improvements were made during the code review:

- Removed unsafe `innerHTML` usage from quiz answer rendering.
- Replaced dynamic result HTML generation with safe DOM element creation.
- Used `textContent` to display quiz questions, answers, feedback, and results.
- Replaced duplicate quiz section ID usage with a single unique ID.
- Corrected the JavaScript `showResults()` function structure.

### 8. Recommendations

The following improvements are recommended:

- Configure a suitable Content Security Policy.
- Review the two ESLint security warnings.
- Consider hosting external fonts locally.
- Move inline CSS into the stylesheet.
- Implement automated tests.
- Run dependency vulnerability checks using `npm audit`.
- Perform browser compatibility and functional testing.

### 9. Conclusion

The secure coding review of the PhishGuard application identified several areas for improvement and confirmed the presence of useful secure coding practices.

The JavaScript code was updated to use safer DOM manipulation methods. ESLint reported zero errors and two security-related warnings.

This review was a static source code inspection and did not constitute a full penetration test or guarantee that the application is free from all security vulnerabilities.

**Project Status:** Secure Coding Review Completed – Recommendations Documented.

**Prepared for:** CodeAlpha Cyber Security Internship – Task 3