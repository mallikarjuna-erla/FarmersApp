const API = "http://localhost:8080/api/crops";

let crops = JSON.parse(localStorage.getItem("crops")) || [];
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const samplePrices = [
    { name: "Rice", price: "₹2,369 / quintal" },
    { name: "Wheat", price: "₹2,585 / quintal" },
    { name: "Cotton", price: "₹7,710 / quintal" },
    { name: "Maize", price: "₹2,400 / quintal" }
];

function saveCrops() {
    localStorage.setItem("crops", JSON.stringify(crops));
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

async function loadCrops() {
    try {
        const res = await fetch(API);
        if (res.ok) {
            crops = await res.json();
            saveCrops();
        }
    } catch (_) {
        // Fallback to localStorage if backend is not running
    }
    displayCrops();
}

function displayCrops() {
    const list = document.getElementById("cropList");
    list.innerHTML = "";

    crops.forEach((crop, index) => {
        const idOrIndex = crop.id != null ? crop.id : index;
        const isBackendId = crop.id != null;
        list.innerHTML += `
            <div class="crop-item">
                <h3>${escapeHTML(crop.name)}</h3>
                <p>Area: ${crop.area} acres</p>
                <button onclick="deleteCrop(${idOrIndex}, ${isBackendId})">
                    Delete
                </button>
            </div>
        `;
    });

    document.getElementById("cropCount").textContent =
        crops.length + (crops.length === 1 ? " Crop" : " Crops");
}

document.getElementById("cropForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("cropName").value.trim();
    const area = Number(document.getElementById("cropArea").value);

    if (!name || !Number.isFinite(area) || area <= 0) {
        alert("Enter valid crop details");
        return;
    }

    try {
        const res = await fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, area })
        });
        if (res.ok) {
            const created = await res.json();
            crops.push(created);
        } else {
            crops.push({ name, area });
        }
    } catch (_) {
        crops.push({ name, area });
    }

    saveCrops();
    displayCrops();
    this.reset();
});

async function deleteCrop(idOrIndex, isBackendId) {
    if (isBackendId) {
        try {
            await fetch(`${API}/${idOrIndex}`, { method: "DELETE" });
        } catch (_) {
            // Proceed to update local view if offline
        }
        crops = crops.filter(c => c.id !== idOrIndex);
    } else {
        crops.splice(idOrIndex, 1);
    }

    saveCrops();
    displayCrops();
}

function displayMarket() {
    document.getElementById("marketList").innerHTML =
        samplePrices.map(item => `
            <div class="crop-item">
                <strong>${escapeHTML(item.name)}</strong>
                <p>${escapeHTML(item.price)}</p>
            </div>
        `).join("");
}

function displayTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = task;

        const button = document.createElement("button");
        button.textContent = "Delete";
        button.onclick = () => {
            tasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            displayTasks();
        };

        li.appendChild(span);
        li.appendChild(button);
        list.appendChild(li);
    });
}

document.getElementById("addTask").addEventListener("click", function () {
    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if (!task) return;

    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";
    displayTasks();
});

loadCrops();
displayMarket();
displayTasks();
