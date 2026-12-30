export default [
  {
    files: ["**/*.js"],

    languageOptions: {
      globals: {
        require: "readonly",
        module: "readonly"
      }
    },

    rules: {
      "no-unused-vars": "error",
      "no-undef": "error",
      "no-debugger": "error"
    }
  }
];

