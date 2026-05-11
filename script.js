function getAkanName() {
    // Step 1: Get user inputs
    let day = parseInt(document.getElementById("day").value);
    let month = parseInt(document.getElementById("month").value);
    let year = parseInt(document.getElementById("year").value);
    let gender = document.getElementById("gender").value;

    // Step 2: Validate inputs
    if (isNaN(day) || day < 1 || day > 31) {
        alert("Day must be between 1 and 31");
        return;
    }
    if (isNaN(month) || month < 1 || month > 12) {
        alert("Month must be between 1 and 12");
        return;
    }
    if (gender === "") {
        alert("Please select your gender");
        return;
    }

    // Step 3: Calculate the day of the week using the formula
    let CC = Math.floor(year / 100);     // Century
    let YY = year % 100;                 // Year
    let MM = month;
    let DD = day;

    let d = Math.floor(
        ((CC / 4) - 2 * CC - 1) +
        ((5 * YY) / 4) +
        ((26 * (MM + 1)) / 10) +
        DD
    ) % 7;

    // Fix negative values
    if (d < 0) d += 7;

    // Akan Names
    let maleNames = ["Kwasi", "Kwadwo", "Kwabena", "Kwaku", "Yaw", "Kofi", "Kwame"];
    let femaleNames = ["Akosua", "Adwoa", "Abena", "Akua", "Yaa", "Afua", "Ama"];

    let akanName = (gender === "Male") ? maleNames[d] : femaleNames[d];

    // Display result
    let result = document.getElementById("result");
    result.innerHTML = `
        <h2>Your Akan Name is: <strong>${akanName}</strong></h2>
        <p>Born on: ${day}/${month}/${year}</p>
    `;
    result.style.display = "block";
}