// *************** LOGIN VALIDATION ***************
function clientlogin() {
    let email = document.loginForm.email.value.trim();
    let pass = document.loginForm.password.value.trim();

    if (email == "" || !email.includes("@")) {
        alert("Please enter a valid Email");
        return false;
    }

    if (pass.length < 6) {
        alert("Password must be at least 6 characters");
        return false;
    }

    alert("Login Successful!");
    return true;
}


// *************** SIGNUP VALIDATION ***************
function signup() {

    let name = document.signup.name.value.trim();
    let email = document.signup.email.value.trim();
    let phone = document.signup.phone.value.trim();
    let pass = document.signup.password.value.trim();
    let cpass = document.signup.cpassword.value.trim();

    if (name == "" || !/^[A-Za-z\s]+$/.test(name)) {
        alert("Enter a valid Full Name (Only alphabets allowed)");
        return false;
    }

    if (email == "" || !email.includes("@")) {
        alert("Enter a valid Email");
        return false;
    }

    if (!/^\d{10}$/.test(phone)) {
        alert("Enter a valid 10-digit Mobile Number");
        return false;
    }

    if (pass.length < 6) {
        alert("Password must be at least 6 characters");
        return false;
    }

    if (pass !== cpass) {
        alert("Passwords do not match!");
        return false;
    }

    alert("Registration Successful!");
    return true;
}


// *************** FORGOT PASSWORD VALIDATION ***************
function clientlogin() {

    let email = document.clientlogin.email.value.trim();

    if (email == "" || !email.includes("@")) {
        alert("Enter a valid Email");
        return false;
    }

    alert("Reset Link Sent to Your Email!");
    return true;
}


// *************** CONTACT FORM VALIDATION ***************
function contact() {

    let name = document.contact.name.value.trim();
    let email = document.contact.email.value.trim();
    let message = document.contact.message.value.trim();

    if (name == "" || !/^[A-Za-z\s]+$/.test(name)) {
        alert("Enter a valid Name");
        return false;
    }

    if (email == "" || !email.includes("@")) {
        alert("Enter a valid Email");
        return false;
    }

    if (message.length < 10) {
        alert("Message must contain at least 10 characters");
        return false;
    }

    alert("Message Sent Successfully!");
    return true;
}


// *************** TRAVEL BOOKING VALIDATION ***************
function booking() {

    let place = document.booking.place.value;
    let person = document.booking.person.value;
    let date = document.booking.date.value;

    if (place == "") {
        alert("Please Select a Travel Destination");
        return false;
    }

    if (person == "" || person <= 0) {
        alert("Enter Number of Persons correctly");
        return false;
    }

    if (date == "") {
        alert("Select a Valid Travel Date");
        return false;
    }

    alert("Booking Done Successfully!");
    return true;
}
