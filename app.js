// 1.  5 student names
const students = ["Ali", "Sara", "Ahmed", "Zainab", "Bilal"];

// 2. 
const userName = prompt("Please enter your name:");


let isAllowed = false;
let foundIndex = -1;

// 3. 
for (let i = 0; i < students.length; i++) {
  // 4. Use === for name comparison
  if (students[i] === userName) {
    isAllowed = true;
    foundIndex = i;
    break; 
  }
}

// 5. 
if (isAllowed) {
  alert("Welcome! You are allowed.");
  console.log("Access Granted");
  
  console.log("Student Index:", foundIndex);
} else {
  alert("Sorry! You are not allowed.");
  console.log("Access Denied");
}
