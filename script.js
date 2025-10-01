function display_A() {
  let firstName = "Saka";
  let lastName = "Idris";
  let age = 21;
  let isStudent = true;
  let favoriteColor = "blue";

  // Calculate future age
  let futureAge = age + 5;

  // Create formatted display

  document.getElementById("show-output").innerHTML = `
    <div style="border: 2px solid ${favoriteColor}; padding: 15px; border-radius: 8px; background-color: #f9f9f9;">
    <h4 style="color: ${favoriteColor}; margin-top: 0;">Your Personal Information Card</h4>
    <p><strong>Name: </strong> ${firstName} ${lastName} </p>
    <p><strong>Age: </strong> ${age} years old </p>
    <p><strong>Student Status: </strong> ${
      isStudent ? "yes, I am a student" : "No, I am not a student"
    }</p>
    <p><strong>Facorite Color: </strong> ${favoriteColor}</p>
    <p><strong>Age: </strong> ${age} years old </p>
    <p><strong>Fun Fact:</strong> Your name has ${
      firstName.length + lastName.length
    } letters total!</p>


    </div>
    `;
}


function display_B() {
  // To get user input
  let firstName = prompt("Enter your first name:") || "Student";
  let lastName = prompt("Enter your last name:") || "Learner";
  let age = parseInt(prompt("Enter your age:")) || 25;
  let isStudent = confirm("Are you currently a student?");
  let favoriteColor = prompt("Enter your favorite color:") || "green";

  let futureAge = age + 5;

  document.getElementById("show-output").innerHTML = `
    <div style="border: 2px solid ${favoriteColor}; padding: 15px; border-radius: 8px; background-color: #f9f9f9;">
    <h4 style="color: ${favoriteColor}; margin-top: 0;">Your Personal Information Card</h4>
    <p><strong>Name: </strong> ${firstName} ${lastName} </p>
    <p><strong>Age: </strong> ${age} years old </p>
    <p><strong>Student Status: </strong> ${
      isStudent ? "yes, I am a student" : "No, I am not a student"
    }</p>
    <p><strong>Facorite Color: </strong> ${favoriteColor}</p>
    <p><strong>Age: </strong> ${age} years old </p>
    <p><strong>Fun Fact:</strong> Your name has ${
      firstName.length + lastName.length
    } letters total!</p>


    </div>
    `;
}
