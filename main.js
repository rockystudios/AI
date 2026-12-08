// 1. Grab the HTML elements by their IDs
const inputField = document.getElementById("userInput");
const submitButton = document.getElementById("submitBtn");
const outputDiv = document.getElementById("output");

// 2. Listen for a button click
submitButton.addEventListener("click", () => {
    // Get the text typed into the input box, remove extra spaces, and make it lowercase
    const typedText = inputField.value.trim().toLowerCase();
    
    // Send output to the webpage
    if (typedText === "hello") {
        outputDiv.textContent = "Hello, How can I help you today!";
    }
    
    // Optional: Clear the input box afterward
    inputField.value = "";
});
