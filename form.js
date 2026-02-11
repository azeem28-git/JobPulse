document.addEventListener("DOMContentLoaded", function () {
    let form = document.querySelector("form");

    form.addEventListener("submit", function (event) {
        //preventing from form submission
        event.preventDefault();
        //higher order funcion addevent listerner
        // callback funciton funciton paas kare add event listener me 
        let name = document.getElementById("Name").value.trim();
        let dob = document.getElementById("DOB").value;
        let field = document.getElementById("field").value;
        let gender = document.getElementById("Gender").value;
        let email = document.getElementById("Email Address").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let resume = document.getElementById("resume").files[0];
        


        // information div
        let infodiv = document.createElement("div");
        infodiv.classList.add("infodiv");
        form.append(infodiv);

        // creating the complaimt itens
        let names = document.createElement("h3");
        names.classList.add("names");
        names.innerText = `NAME : ${name}`;
        infodiv.append(names);
        // dateof birth
        let dateofbirth = document.createElement("h3");
        dateofbirth.classList.add("names");
        dateofbirth.innerText = `DOB : ${dob}`;
        names.appendChild(dateofbirth);

        let fields = document.createElement("h3");
        fields.classList.add("names");
        fields.innerText = `FIELD : ${field}`;
        dateofbirth.appendChild(fields);
        // gender
        let genders = document.createElement("h3");
        genders.classList.add("names");
        genders.innerText = `GENDER : ${gender}`;
        fields.appendChild(genders);

        // email
        let emails = document.createElement("h3");
        emails.classList.add("names");
        emails.innerText = `EMAIL : ${email}`;
        genders.appendChild(emails);
        //phone number
        let phones = document.createElement("h3");
        phones.classList.add("names");
        phones.innerText = `PHONE : ${phone}`;
        emails.appendChild(phones);



        if (!name || !dob || !gender || !email || !phone) {
            alert("Please fill out all required fields.");
            return;
        }

        if (!validateEmail(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (!validatePhone(phone)) {
            alert("Please enter a valid 10-digit phone number.");
            return;
        }

        alert("Form submitted successfully!");
        form.reset();
    });
});

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^\d{10}$/;
    return re.test(phone);
}






