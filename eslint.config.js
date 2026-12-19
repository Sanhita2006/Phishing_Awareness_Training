
const security = require("eslint-plugin-security");

module.exports = [
  {
    files: ["**/*.js"],
    plugins: {
      security
    },
    rules: {
      "security/detect-eval-with-expression": "warn",
      "security/detect-non-literal-regexp": "warn",
      "security/detect-unsafe-regex": "warn",
      "security/detect-object-injection": "warn",
      "security/detect-non-literal-fs-filename": "warn",
      "security/detect-child-process": "warn",
      "security/detect-possible-timing-attacks": "warn"
    }
  }
];
