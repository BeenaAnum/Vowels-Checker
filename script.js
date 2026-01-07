function checkVowels() {
  let inputText = document.getElementById("inputText").value;
  let resultDiv = document.getElementById("result");
  let errorDiv = document.getElementById("error");
  resultDiv.textContent = "";
  errorDiv.textContent = "";

  if (!inputText.trim()) { // Check if empty
    errorDiv.textContent = "❌ Please enter some text";
    return;
  }
  let vowels = ["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"];
  let count = 0;

  for (let i = 0; i < inputText.length; i++) {
    if (vowels.includes(inputText[i])) {
      count++;
    }
    resultDiv.textContent = " Number of vowels:" + count;
  }
}
// Added .value to actually read the text.

// Used .trim() to ignore spaces when checking for empty input.

// Loop now works correctly because inputText is a string.


// function checkVowels() {
//   const input = document.getElementById("inputText").value;
//   const resultDiv = document.getElementById("result");
//   const errorDiv = document.getElementById("error");

// //Clear old messages
//   resultDiv.textContent = "";
//   errorDiv.textContent = "";

//   if (input.trim() === "") {
//     errorDiv.textContent = "❌ Please enter something.";
//     return;
//   }

//   // Match vowels (case-insensitive)
//   const vowels = input.match(/[aeiou]/gi);
//   if (vowels) {
//     resultDiv.textContent = `✅ Found ${vowels.length} vowels: ${vowels.join(", ")}`;
//   } else {
//     resultDiv.textContent = "😕 No vowels found." ;
//   }
// }
