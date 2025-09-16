// GPA Grade Points based on your scale
const gradePoints = {
  "H": 10,
  "S": 9,
  "A": 8,
  "B": 7,
  "C": 6,
  "F": 0,
  "Ab": 0
};

// Populate grade dropdowns
document.querySelectorAll(".gradeSelect").forEach(select => {
  Object.keys(gradePoints).forEach(grade => {
    let option = document.createElement("option");
    option.value = grade;
    option.textContent = grade;
    select.appendChild(option);
  });
});

// Calculate GPA
function calculateGPA() {
  let rows = document.querySelectorAll("#courseTable tr");
  let totalCredits = 0;
  let weightedPoints = 0;

  rows.forEach(row => {
    let credits = parseInt(row.cells[3].textContent);
    let grade = row.querySelector("select").value;
    if (credits > 0) { // Skip audit courses (0 credits)
      totalCredits += credits;
      weightedPoints += credits * gradePoints[grade];
    }
  });

  let gpa = (weightedPoints / totalCredits).toFixed(2);
  document.getElementById("gpaResult").textContent = "GPA: " + gpa;
}
