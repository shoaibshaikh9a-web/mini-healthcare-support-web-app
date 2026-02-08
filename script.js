
document.getElementById("supportForm").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("response").innerText =
        "Thank you! Your request has been submitted. Our healthcare team will contact you soon.";
});


function chatbot() {
    let question = document.getElementById("chatInput").value.toLowerCase();
    let answer = "";

    if (question.includes("appointment")) {
        answer = "You can book an appointment using the support form above.";
    } 
    else if (question.includes("timing")) {
        answer = "Hospital visiting hours are from 9 AM to 6 PM.";
    } 
    else if (question.includes("medicine")) {
        answer = "Please submit your medicine query through the support form.";
    } 
    else {
        answer = "Sorry, I could not understand. Please contact support using the form.";
    }

    document.getElementById("chatResponse").innerText = answer;
}
