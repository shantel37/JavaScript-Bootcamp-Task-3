// ==========================
// RESEND VERIFICATION TIMER
// ==========================

const resendBtn = document.getElementById("resendBtn");

let countdown = 10;

const timer = setInterval(() => {
    resendBtn.textContent =
        `Resend Verification (${countdown})`;

    countdown--;

    if (countdown < 0) {
        clearInterval(timer);
        resendBtn.textContent = "Resend Verification";
        resendBtn.disabled = false;
    }
}, 1000);

// ==========================
// FAKE DATABASE
// ==========================

const studentDatabase = [
    {
        id: 1,
        firstName: "Shantel",
        lastName: "Khohliso",
        email: "shantelkhohliso@16gmail.com",
        course: "Business Analysis",
        age: 22
    },
    {
        id: 2,
        firstName: "Neverson",
        lastName: "Sishi",
        email: "sishielimhlophe11@gmail.com",
        course: "Web Development",
        age: 25
    },
    {
        id: 3,
        firstName: "Njabulo",
        lastName: "Mthembu",
        email: "njabulo22@gmail.com",
        course: "Cyber Security",
        age: 24
    },
    {
        id: 4,
        firstName: "Prosperouse",
        lastName: "Mvelase",
        email: "mvelase01@gmail.com",
        course: "Networking",
        age: 23
    },
    {
        id: 5,
        firstName: "Nonhlanhla",
        lastName: "Nyawuza",
        email: "nnyawuza09@gmail.com",
        course: "Software Engineering",
        age: 21
    }
];

// ==========================
// QUESTION 1
// SYNCHRONOUS JAVASCRIPT
// ==========================

function synchronousDemo() {
    console.log("Step-1 - The function is starting");
    console.log("Step-2 - The Process is in action");
    console.log("Step-3 - The function reached the final stage");
}

synchronousDemo();

// ==========================
// QUESTION 2
// SETTIMEOUT()
// ==========================

function displayStudents() {
    setTimeout(() => {
        console.log("Student Records:");

        studentDatabase.forEach(student => {
            console.log(student);
        });
    }, 3000);
}

displayStudents();