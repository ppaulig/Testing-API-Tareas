/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: "node",
  testMatch: ["**/dist/**/*.test.js"], // busca en dist
  modulePathIgnorePatterns: ["<rootDir>/src/"], // ignora src
};