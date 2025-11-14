const MAX_CHARS = 50;
const textarea = document.getElementById("myTextarea");
const currentCountElement = document.getElementById("currentCount");
const remainingCountElement = document.getElementById("remainingCount");

function updateCharCount() {
  let currentLength = textarea.value.length;

  let remainingLength = MAX_CHARS - currentLength;

  if (currentLength > MAX_CHARS) {
    textarea.value = textarea.value.substring(0, MAX_CHARS);
    currentLength = MAX_CHARS;
    remainingLength = 0;
  }

  currentCountElement.textContent = currentLength;
  remainingCountElement.textContent = remainingLength;
}

textarea.addEventListener("input", updateCharCount);
updateCharCount();
