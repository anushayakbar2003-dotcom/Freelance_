let services = [];
let selectedService = null;

function loadServices() {
    fetch("http://localhost:5000/api/services")
        .then(res => res.json())
        .then(data => {
            services = data;
            displayServices(services);
        })
        .catch(err => console.log(err));
}

loadServices();
function displayServices(list) {
    let container = document.getElementById("servicesContainer");
    if (!container) return;
    container.innerHTML = "";
    if (list.length === 0) {
        container.innerHTML = "<p>No services found</p>";
        return;
    }
    list.forEach(service => {
        container.innerHTML += `
            <div onclick="openModal(${service.id})"
                style="border:1px solid #000; margin:10px; padding:10px; cursor:pointer;">
                <h3>${service.name}</h3>
                <p>${service.category}</p>
                <p>Price: ${service.price}</p>
                <p>Rating: ${service.rating}</p>
            </div>
        `;
    });
}
function searchService() {
    let input = document.getElementById("searchInput");
    if (!input) return;
    let value = input.value.trim().toLowerCase();
    if (value === "") {
        displayServices(services);
        return;
    }
    let result = services.filter(s =>
        s.name.toLowerCase().includes(value)
    );

    displayServices(result);
}
function updateFilterOptions() {
    let type = document.getElementById("filterType").value;
    let filterValue = document.getElementById("filterValue");

    if (!filterValue) return;
    filterValue.innerHTML = "";
    if (type === "category") {
        filterValue.innerHTML = `
            <option value="Marketing">Marketing</option>
            <option value="Finance & Accounting">Finance & Accounting</option>
            <option value="Teaching & Academics">Teaching & Academics</option>
            <option value="Mobile Application Development">Mobile Application Development</option>
        `;
    }

    if (type === "price") {
        filterValue.innerHTML = `
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
        `;
    }

    if (type === "rating") {
        filterValue.innerHTML = `
            <option value="A">A</option>
            <option value="B">B</option>
        `;
    }
}

function filterService() {
    let type = document.getElementById("filterType").value;
    let value = document.getElementById("filterValue").value;

    let result = services.filter(s => {
        if (type === "category") return s.category === value;

        if (type === "price") {
            if (value === "low") return s.price < 15000;
            if (value === "medium") return s.price >= 15000 && s.price <= 30000;
            if (value === "high") return s.price > 30000;
        }
        if (type === "rating") return s.rating === value;
    });

    displayServices(result);
}
function sortService() {
    let type = document.getElementById("sortType").value;

    let sorted = [...services];

    if (type === "price") {
        sorted.sort((a, b) => a.price - b.price);
    }

    if (type === "rating") {
        sorted.sort((a, b) => a.rating.localeCompare(b.rating));
    }

    displayServices(sorted);
}

function openModal(id) {
    selectedService = services.find(s => s.id === id);
    if (!selectedService) return;
    document.getElementById("modalTitle").innerText = selectedService.name;
    document.getElementById("modalCategory").innerText = selectedService.category;
    document.getElementById("modalPrice").innerText = selectedService.price;
    document.getElementById("modalRating").innerText = selectedService.rating;

    document.getElementById("serviceModal").style.display = "block";
}

function closeModal() {
    document.getElementById("serviceModal").style.display = "none";
}

function saveService() {
    if (!selectedService) return;

    fetch("http://localhost:5000/api/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(selectedService)
    })
    .then(res => res.json())
    .then(() => {
        alert("Saved successfully");

        // 🔥 IMPORTANT FIX
        loadSavedServices();
    });
}
function hireService() {
    if (!selectedService) return;

    fetch("http://localhost:5000/api/hire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(selectedService)
    })
    .then(res => res.json())
    .then(() => {
        alert("Hired successfully");

        // 🔥 IMPORTANT FIX
        loadHiredServices();
    });
}

     function saveService() {
    if (!selectedService) return;

    fetch("http://localhost:5000/api/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(selectedService)
    })
    .then(res => res.json())
    .then(() => {
        alert("Saved successfully");

        // 🔥 REDIRECT
        window.location.href = "dashboard.html";
    });
}

function hireService() {
    if (!selectedService) return;

    fetch("http://localhost:5000/api/hire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(selectedService)
    })
    .then(res => res.json())
    .then(() => {
        alert("Hired successfully");

        // 🔥 REDIRECT
        window.location.href = "dashboard.html";
    });
}

if (document.getElementById("savedContainer")) {
    loadSavedServices();
}

if (document.getElementById("hiredContainer")) {
    loadHiredServices();
}




