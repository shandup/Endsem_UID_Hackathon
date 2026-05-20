// DATE & TIME
const dateTime = document.getElementById("dateTime");

if(dateTime){
    setInterval(() => {
        dateTime.innerHTML = new Date().toLocaleString();
    },1000);
}

// PARTICIPATION FORM
const sportsForm = document.getElementById("sportsForm");

let participants = [];
let count = 0;

if(sportsForm){

sportsForm.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const reg = document.getElementById("regNo").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const dept = document.getElementById("department").value.trim();
    const year = document.getElementById("year").value;
    const event = document.getElementById("event").value;
    const type = document.getElementById("participationType").value;
    const team = document.getElementById("teamName").value.trim();
    const members = document.getElementById("teamMembers").value;

    const successMsg = document.getElementById("successMsg");

    const regPattern = /^[A-Z]{2}[0-9]{3}$/;
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    const mobilePattern = /^[0-9]{10}$/;

    if(name.length < 3){
        alert("Invalid student name");
        return;
    }

    if(!regPattern.test(reg)){
        alert("Registration number format should be like CS101");
        return;
    }

    if(!emailPattern.test(email)){
        alert("Invalid email");
        return;
    }

    if(!mobilePattern.test(mobile)){
        alert("Mobile number must be 10 digits");
        return;
    }

    if(event === ""){
        alert("Select an event");
        return;
    }

    if(event === "Badminton"){
        alert("This event is closed");
        return;
    }

    // Duplicate check
    const duplicate = participants.find(
        p => p.reg === reg && p.event === event
    );

    if(duplicate){
        alert("Duplicate participation not allowed");
        return;
    }

    if(type === "Team"){

        if(team === ""){
            alert("Enter team name");
            return;
        }

        if(members < 2 || members > 6){
            alert("Team members should be between 2 and 6");
            return;
        }
    }

    participants.push({
        name, reg, event
    });

    count++;

    document.getElementById("count").innerHTML = count;

    successMsg.innerHTML = "Registration Successful!";

    const div = document.createElement("div");

    div.innerHTML = `
        <h4>${name}</h4>
        <p>Reg No: ${reg}</p>
        <p>Event: ${event}</p>
        <p>Department: ${dept}</p>
    `;

    document.getElementById("participantList").appendChild(div);

    sportsForm.reset();

});
}

// FEEDBACK FORM

const feedbackForm = document.getElementById("feedbackForm");

let totalRating = 0;
let feedbackCount = 0;

if(feedbackForm){

feedbackForm.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("fbName").value.trim();
    const reg = document.getElementById("fbReg").value.trim();
    const event = document.getElementById("fbEvent").value;
    const rating = document.getElementById("rating").value;
    const comments = document.getElementById("comments").value.trim();

    const regPattern = /^[A-Z]{2}[0-9]{3}$/;

    if(!regPattern.test(reg)){
        alert("Invalid register number");
        return;
    }

    if(event === ""){
        alert("Select event");
        return;
    }

    if(rating === ""){
        alert("Select rating");
        return;
    }

    if(comments.length < 20){
        alert("Comments should contain minimum 20 characters");
        return;
    }

    document.getElementById("fbMsg").innerHTML =
        "Feedback Submitted Successfully";

    const div = document.createElement("div");

    div.innerHTML = `
        <h4>${name}</h4>
        <p>Event: ${event}</p>
        <p>Rating: ${rating}/5</p>
        <p>${comments}</p>
    `;

    document.getElementById("feedbackList").appendChild(div);

    totalRating += Number(rating);
    feedbackCount++;

    const avg = (totalRating / feedbackCount).toFixed(2);

    document.getElementById("avgRating").innerHTML = avg;

    feedbackForm.reset();

});
}