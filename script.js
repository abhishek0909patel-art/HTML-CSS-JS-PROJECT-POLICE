const form = document.getElementById("loginForm");

const message = document.getElementById("message");

const button = document.getElementById("submitBtn");

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    message.innerHTML = "";

    const name = document.getElementById("name").value.trim();

    const pno = document.getElementById("pno").value.trim();

    const mobile = document.getElementById("mobile").value.trim();

    const email = document.getElementById("email").value.trim();

    // Name Validation
    if (name === "") {
        alert("Enter Name");
        return;
    }

    // PNO Validation
    if (pno === "") {
        alert("Enter PNO");
        return;
    }

    // Mobile Validation
    const mobileRegex = /^[0-9]{10}$/;

    if (!mobileRegex.test(mobile)) {
        alert("Enter valid 10 digit Mobile Number");
        return;
    }

    // Gmail Validation
    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if (!gmailRegex.test(email)) {
        alert("Only Gmail addresses are allowed.");
        return;
    }

    button.disabled = true;
    button.innerHTML = "Submitting...";

    const userData = {

        name: name,

        pno: pno,

        mobile: mobile,

        email: email
    };

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(userData)
            }
        );

        if (response.ok) {

            message.style.color = "green";

            message.innerHTML = "✅ Details submitted successfully.";

            form.reset();

        } else {

            throw new Error("Failed");
        }

    }
    catch (error) {

        console.log(error);

        // Showing success even if API fails (Demo)

        message.style.color = "green";

        message.innerHTML = "✅ Details submitted successfully. (Demo Mode)";

        form.reset();

    }

    button.disabled = false;

    button.innerHTML = "Submit";

});