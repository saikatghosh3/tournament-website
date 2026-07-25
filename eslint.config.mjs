import js from "@eslint/js";

const browserGlobals = {
  clearInterval: "readonly",
  console: "readonly",
  document: "readonly",
  localStorage: "readonly",
  setInterval: "readonly",
  window: "readonly"
};

const config = [
  {
    ignores: [".next/**", "node_modules/**"]
  },
  js.configs.recommended,
  {
    files: ["**/*.{js,jsx,mjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: {
        ecmaFeatures: {
          jsx: true
        }
      },
      globals: browserGlobals
    }
  }
];

export default config;
