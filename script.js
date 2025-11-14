const typingBox = document.getElementById("typingBox");
const lines = [
  "A.M.ISURU SAMPATH",
  "NETWORK ENGINEER",
  "WEB DESIGNER",
  "UI/UX DESIGNER",
]; //  Add your lines
let i = 0;
let charIndex = 0;

function typeLine() {
  if (charIndex < lines[i].length) {
    typingBox.textContent += lines[i].charAt(charIndex);
    charIndex++;
    setTimeout(typeLine, 300); // typing speed 100s
  } else {
    setTimeout(() => {
      typingBox.textContent = ""; // clear line
      i++;
      charIndex = 0;

      // Loop back to first line if all lines are done
      if (i >= lines.length) {
        i = 0;
      }

      typeLine();
    }, 1000); // delay before next line
  }
}

typeLine(); //  Start the typing function
