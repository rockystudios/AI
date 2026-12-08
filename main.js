// 1. Grab the HTML elements by their IDs
const inputField = document.getElementById("userInput");
const submitButton = document.getElementById("submitBtn");
const outputDiv = document.getElementById("output");

// 2. Listen for a button click
submitButton.addEventListener("click", () => {
  // Get the text typed into the input box
  const typedText = inputField.value;

  // Send output to the webpage
  outputDiv.textContent = "You typed: " + typedText;

  // Optional: Clear the input box afterward
  inputField.value = "";
});
