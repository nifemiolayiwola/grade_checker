function checkGrade() {
    var name = document.getElementById("name").value;
    var score = document.getElementById("score").value;
    var message = document.getElementById("message");
    var result = document.getElementById("result");

    if (name == "") {
        message.innerHTML = "Please enter your name.";
        return;
    }

    if (score == "") {
        message.innerHTML = "Please enter your score.";
        return;
    }

    if (score < 0 || score > 100) {
        message.innerHTML = "Score must be between 0 and 100.";
        return;
    }

    message.innerHTML = "";

    var grade;

    if (score >= 90) {
        grade = "A";
    } else if (score >= 80) {
        grade = "B";
    } else if (score >= 70) {
        grade = "C";
    } else if (score >= 60) {
        grade = "D";
    } else {
        grade = "F";
    }

    var status;

    if (score >= 60) {
        status = "PASS";
    } else {
        status = "FAIL";
    }

    result.innerHTML =
        "<h2>Grade Result</h2>" +
        "<p>Name: " + name + "</p>" +
        "<p>Score: " + score + "</p>" +
        "<p>Grade: " + grade + "</p>" +
        "<p>Status: " + status + "</p>";
}

function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("score").value = "";
    document.getElementById("message").innerHTML = "";
    document.getElementById("result").innerHTML = "";
}

function calculateGPA() {

    var credit1 = Number(document.getElementById("credit1").value);
    var credit2 = Number(document.getElementById("credit2").value);
    var credit3 = Number(document.getElementById("credit3").value);
    var credit4 = Number(document.getElementById("credit4").value);

    var grade1 = document.getElementById("grade1").value.toUpperCase();
    var grade2 = document.getElementById("grade2").value.toUpperCase();
    var grade3 = document.getElementById("grade3").value.toUpperCase();
    var grade4 = document.getElementById("grade4").value.toUpperCase();

    var message = document.getElementById("gpaMessage");
    var result = document.getElementById("gpaResult");

    message.innerHTML = "";

    var points1;
    var points2;
    var points3;
    var points4;

    if (grade1 == "A") {
        points1 = 4;
    } else if (grade1 == "B") {
        points1 = 3;
    } else if (grade1 == "C") {
        points1 = 2;
    } else if (grade1 == "D") {
        points1 = 1;
    } else if (grade1 == "F") {
        points1 = 0;
    } else {
        message.innerHTML = "Please enter A, B, C, D, or F.";
        return;
    }

    if (grade2 == "A") {
        points2 = 4;
    } else if (grade2 == "B") {
        points2 = 3;
    } else if (grade2 == "C") {
        points2 = 2;
    } else if (grade2 == "D") {
        points2 = 1;
    } else if (grade2 == "F") {
        points2 = 0;
    } else {
        message.innerHTML = "Please enter A, B, C, D, or F.";
        return;
    }

    if (grade3 == "A") {
        points3 = 4;
    } else if (grade3 == "B") {
        points3 = 3;
    } else if (grade3 == "C") {
        points3 = 2;
    } else if (grade3 == "D") {
        points3 = 1;
    } else if (grade3 == "F") {
        points3 = 0;
    } else {
        message.innerHTML = "Please enter A, B, C, D, or F.";
        return;
    }

    if (grade4 == "A") {
        points4 = 4;
    } else if (grade4 == "B") {
        points4 = 3;
    } else if (grade4 == "C") {
        points4 = 2;
    } else if (grade4 == "D") {
        points4 = 1;
    } else if (grade4 == "F") {
        points4 = 0;
    } else {
        message.innerHTML = "Please enter A, B, C, D, or F.";
        return;
    }

    var totalCredits = credit1 + credit2 + credit3 + credit4;

    var totalPoints =
        (credit1 * points1) +
        (credit2 * points2) +
        (credit3 * points3) +
        (credit4 * points4);

    var gpa = totalPoints / totalCredits;

    result.innerHTML =
        "<h2>Your GPA</h2>" +
        "<p>" + gpa.toFixed(2) + "</p>";
}


function clearGPA() {

    document.getElementById("course1").value = "";
    document.getElementById("credit1").value = "";
    document.getElementById("grade1").value = "";

    document.getElementById("course2").value = "";
    document.getElementById("credit2").value = "";
    document.getElementById("grade2").value = "";

    document.getElementById("course3").value = "";
    document.getElementById("credit3").value = "";
    document.getElementById("grade3").value = "";

    document.getElementById("course4").value = "";
    document.getElementById("credit4").value = "";
    document.getElementById("grade4").value = "";

    document.getElementById("gpaMessage").innerHTML = "";
    document.getElementById("gpaResult").innerHTML = "";
}