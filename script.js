const services = [{
    name: "water supply",
    description :"report water supply issues",
},
{
    name: "electricity",
    description :"report electricity issues",
},
{
    name: "road maintenance",
    description :"report road maintenance issues",
}];

const serviceCardsContainer = document.getElementById("serviceCards");

services.forEach(service => {
    const card = document.createElement("div");
    card.className = "col-md-4 mb-3";

    card.innerHTML = `
        <div class="card h-100"></div>
            <div class="card-body">
                <h5 class="card-title">${service.name}</h5>
                <p class="card-text">${service.description}</p>
                <button class ="btn btn-outline-primary">Report Service</button>
            </div>
        </div>
    `;  
    serviceCardsContainer.appendChild(card);
});
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".page.section");
    
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetSection = link.getAttribute("data-section");

        sections.forEach(section => {
            section.classList.add("d-none");
        });

        document.getElementById(targetSection).classList.remove("d-none");
    });
});
document.getElementById("requestBtn").addEventListener("click", () => {
    sections.forEach(section => {
        section.classList.add("d-none");
        document.getElementById("request").classList.remove("d-none");
    });
});

const requestForm = document.getElementById("requestForm");
const successMsg = document.getElementById("successMsg");
const requestList = document.getElementById("requestList");

let requests =[];

requestForm.addEventListener("submit", function (e){
    e.preventDefault(); 
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const serviceType = document.getElementById("serviceType").value;
    const description = document.getElementById("description").value.trim();

    if (!name || !email || !serviceType || !description) {
        alert("Please fill in all fields.");
        return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }
    const requestData ={
        name,
        email,
        serviceType,
        description,
        status: "Pending"};
    requests.push(requestData);
    requestForm.reset();
    successMsg.classList.remove("d-none");
    displayRequests();
});

function displayRequests() {
    requestList.innerHTML = "";
    requests.forEach((request, index) => {
        const div = document.createElement("div");
        div.className = "alert alert-info";
        div.innerHTML = `
        <strong>${index + 1}. ${request.serviceType}</strong><br/>
        ${request.description}<br/>
        <em>Status: ${request.status}</em>
        `;
        requestList.appendChild(div);
    }
    );
}
fetch("data.json")
    .then(response => response.json())
    .then(data => {
        console.log("DService contacts:", data);
    })
    .catch(error => {
        console.error("Error loading data:", error);
    });