
let patients = [
    {name:"Aarav Sharma", id:"CP-1001", department:"Cardiology", age:32, phone:"", status:"Active"},
    {name:"Meera Kapoor", id:"CP-1002", department:"Neurology", age:27, phone:"", status:"Active"},
    {name:"Kabir Singh", id:"CP-1003", department:"Orthopedics", age:45, phone:"", status:"Active"},
    {name:"Ananya Das", id:"CP-1004", department:"Pediatrics", age:12, phone:"", status:"Active"},
    {name:"Rohan Mehta", id:"CP-1005", department:"General Medicine", age:38, phone:"", status:"Active"}
];

let doctors = [
    {name:"Dr. Neha Verma", department:"Cardiology", icon:"♥", hours:"09:00 AM – 02:00 PM"},
    {name:"Dr. Arjun Rao", department:"Neurology", icon:"✦", hours:"10:00 AM – 04:00 PM"},
    {name:"Dr. Sana Ali", department:"Orthopedics", icon:"✚", hours:"09:30 AM – 01:30 PM"},
    {name:"Dr. Vikram Shah", department:"General Medicine", icon:"＋", hours:"11:00 AM – 05:00 PM"},
    {name:"Dr. Pooja Nair", department:"Pediatrics", icon:"♧", hours:"08:30 AM – 12:30 PM"},
    {name:"Dr. Kabir Joshi", department:"Dental", icon:"☼", hours:"12:00 PM – 06:00 PM"}
];

let appointments = [
    {patient:"Aarav Sharma", doctor:"Dr. Neha Verma", department:"Cardiology", time:"09:30 AM"},
    {patient:"Meera Kapoor", doctor:"Dr. Arjun Rao", department:"Neurology", time:"10:15 AM"},
    {patient:"Kabir Singh", doctor:"Dr. Sana Ali", department:"Orthopedics", time:"11:00 AM"},
    {patient:"Ananya Das", doctor:"Dr. Pooja Nair", department:"Pediatrics", time:"12:30 PM"}
];


// Change dashboard section
function showPage(page) {

    let pages = document.getElementsByClassName("page");

    for (let i = 0; i < pages.length; i++) {
        pages[i].classList.remove("active");
    }

    let buttons = document.getElementsByClassName("nav-item");

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active");

        if (buttons[i].getAttribute("data-page") == page) {
            buttons[i].classList.add("active");
        }
    }

    document.getElementById(page + "-page").classList.add("active");

    document.getElementById("page-title").innerText =
        page.charAt(0).toUpperCase() + page.slice(1);
}


// Navigation buttons
let navigation = document.querySelectorAll("[data-page]");

for (let i = 0; i < navigation.length; i++) {
    navigation[i].addEventListener("click", function() {
        showPage(this.getAttribute("data-page"));
    });
}


// Show patients
function showPatients(list) {

    let html = "";

    for (let i = 0; i < list.length; i++) {

        html += "<tr>";
        html += "<td>" + list[i].name + "</td>";
        html += "<td>" + list[i].id + "</td>";
        html += "<td>" + list[i].department + "</td>";
        html += "<td>" + list[i].age + "</td>";
        html += "<td><span class='status'>" + list[i].status + "</span></td>";
        html += "</tr>";
    }

    document.getElementById("patient-table").innerHTML = html;

    document.getElementById("patient-total").innerText =
        list.length + " patients";


    // Show recent patients
    let recent = "";

    for (let i = 0; i < patients.length && i < 4; i++) {

        let initials = patients[i].name.charAt(0);
        let space = patients[i].name.indexOf(" ");

        if (space != -1) {
            initials += patients[i].name.charAt(space + 1);
        }

        recent += "<div class='patient-mini'>";

        recent += "<div class='person-icon'>" + initials + "</div>";

        recent += "<div class='person-details'>";
        recent += "<strong>" + patients[i].name + "</strong>";
        recent += "<small>" + patients[i].department + "</small>";
        recent += "</div>";

        recent += "<span class='tag'>Active</span>";

        recent += "</div>";
    }

    document.getElementById("recent-patients").innerHTML = recent;

    updateDashboard();
}


// Search patients
function searchPatients() {

    let search = document.getElementById("patient-search").value.toLowerCase();

    let result = [];

    for (let i = 0; i < patients.length; i++) {

        let name = patients[i].name.toLowerCase();
        let department = patients[i].department.toLowerCase();

        if (name.indexOf(search) != -1 || department.indexOf(search) != -1) {
            result.push(patients[i]);
        }
    }

    showPatients(result);
}

document.getElementById("patient-search").addEventListener("input", searchPatients);


// Scroll to patient form
document.getElementById("show-add-form").addEventListener("click", function() {

    document.getElementById("add-patient-panel").scrollIntoView({
        behavior: "smooth"
    });

});


// Add patient
function addPatient(event) {

    event.preventDefault();

    let form = document.getElementById("patient-form");

    let patient = {
        name: form.elements["name"].value,
        id: "CP-" + (1001 + patients.length),
        department: form.elements["department"].value,
        age: form.elements["age"].value,
        phone: form.elements["phone"].value,
        status: "Active"
    };

    patients.unshift(patient);

    form.reset();

    document.getElementById("patient-search").value = "";

    showPatients(patients);

    alert("Patient added to this demo!");
}

document.getElementById("patient-form").addEventListener("submit", addPatient);


// Show doctors
function showDoctors() {

    let html = "";

    for (let i = 0; i < doctors.length; i++) {

        html += "<article class='doctor-card'>";

        html += "<div class='doctor-top'>";

        html += "<div class='doctor-avatar'>" + doctors[i].icon + "</div>";

        html += "<div>";
        html += "<h3>" + doctors[i].name + "</h3>";
        html += "<p>" + doctors[i].department + "</p>";
        html += "</div>";

        html += "</div>";

        html += "<div class='availability'>";
        html += "● Available hours: " + doctors[i].hours;
        html += "</div>";

        html += "</article>";
    }

    document.getElementById("doctor-grid").innerHTML = html;
}


// Show appointments
function showAppointments() {

    let html = "";

    for (let i = 0; i < appointments.length; i++) {

        html += "<tr>";

        html += "<td>" + appointments[i].patient + "</td>";
        html += "<td>" + appointments[i].doctor + "</td>";
        html += "<td>" + appointments[i].department + "</td>";
        html += "<td>" + appointments[i].time + "</td>";
        html += "<td><span class='status'>Scheduled</span></td>";

        html += "</tr>";
    }

    document.getElementById("appointment-table").innerHTML = html;


    // Today's schedule preview
    let schedule = "";

    for (let i = 0; i < appointments.length && i < 3; i++) {

        schedule += "<div class='schedule-item'>";

        schedule += "<span class='time'>" + appointments[i].time + "</span>";

        schedule += "<div class='person-details'>";
        schedule += "<strong>" + appointments[i].patient + "</strong>";
        schedule += "<small>" + appointments[i].department +
                    " · " + appointments[i].doctor + "</small>";
        schedule += "</div>";

        schedule += "</div>";
    }

    document.getElementById("schedule-preview").innerHTML = schedule;

    updateDashboard();
}


// Update dashboard counts
function updateDashboard() {

    document.getElementById("patient-count").innerText = patients.length;

    document.getElementById("appointment-count").innerText = appointments.length;
}


// Show today's date
function showDate() {

    let today = new Date();

    document.getElementById("today").innerText =
        today.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
}


// Display all data when page loads
showPatients(patients);
showDoctors();
showAppointments();
showDate();
