const form = document.getElementById('myForm');
const nameInput = document.getElementById('fname');
const email = document.getElementById('email');
// const nameError = document.getElementById('nameError');
// const succesMessage = document.getElementById('successMessage');

const result = document.createElement("p");
form.appendChild(result);


form.onsubmit = (event) => {
event.preventDefault();



const nameValue = nameInput.value.trim();
const emailValue = email.value.trim();

const age = parseInt(document.getElementById('age').value.trim());

if (nameValue === '') {
    result.innerHTML = "Name is required.";
    result.style.color = "red";
    // showError.textContent = "Name is required.";
    return false;
}

if (nameValue.length < 2) {
     result.innerHTML = "Name must be atleast 2 character long.";
     result.style.color = "red";

    return false;
}

if(!/^[a-zA-Z]+$/.test(nameValue)) {
    result.innerHTML = "Name must contain only letters.";
    result.style.color = "red";
    return false;
}

const emailat  = '@';
const emaildot = ".";

if(emailValue === '') {
    result.innerHTML = `Please input an email format.`;
    result.style.color = "red";
    return false;
} else if(!emailValue.includes('@')) {
    result.innerHTML = `Please input ${emailat} correct email format.`;
    result.style.color = "red";
    return false;
} else if(!emailValue.includes('.')) {
    result.innerHTML = `Please input ${emaildot} correct email format.`;
    result.style.color = "red";
    return false;
}

if (age < 18) {
    result.innerHTML = "You must be at least 18 years old.";
    result.style.color = "red";
    return false;
}


result.innerHTML = "Form Submitted Successfully!";
result.style.color = "green";

// const showError = (message) => {
//     nameError.textContent = message;
//     nameError.style.display = "block";
// }


console.log("Form Data :", nameValue, emailValue);
}
