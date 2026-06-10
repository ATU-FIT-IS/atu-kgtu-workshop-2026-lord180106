const jobs = [
    { id: 1, title: "Autopilot AI Engineer Intern", company: "Audi AG (Ingolstadt)", category: "it", salary: 280000 },
    { id: 2, title: "UI/UX Dashboard Designer", company: "Audi Design Studio", category: "design", salary: 210000 },
    { id: 3, title: "Motorsport Marketing Specialist", company: "Audi Sport Custom", category: "marketing", salary: 195000 },
    { id: 4, title: "Financial Analyst (EV Division)", company: "Audi Finance", category: "finance", salary: 240000 },
    { id: 5, title: "Aerodynamics & Body Engineer", company: "Audi Engineering", category: "engineering", salary: 310000 },
    { id: 6, title: "Connected Car iOS Developer", company: "Audi Digital Lab", category: "it", salary: 260000 },
    { id: 7, title: "Concept Car Interior Designer", company: "Audi Concept Munich", category: "design", salary: 230000 },
    { id: 8, title: "Brand PR Manager (TT RS Legacy)", company: "Audi Communication", category: "marketing", salary: 180000 },
    { id: 9, title: "Chassis & Suspension Trainee", company: "Audi Neckarsulm", category: "engineering", salary: 295000 },
    { id: 10, title: "Data Scientist (Predictive Maintenance)", company: "Audi Operations", category: "it", salary: 270000 }
];

const jobsContainer = document.getElementById("jobsContainer");
const searchInput = document.getElementById("searchInput");
const categories = document.querySelectorAll(".cat");

let currentCategory = "all";
let favorites = JSON.parse(localStorage.getItem("fav")) || [];

/* Инициализация иконок Lucide */
function initIcons() {
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

/* SAVE FAVORITES */
function saveFav() {
    localStorage.setItem("fav", JSON.stringify(favorites));
}

/* TOGGLE FAVORITE */
window.toggleFav = function(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(f => f !== id);
    } else {
        favorites.push(id);
    }
    saveFav();
    update();
};

/* FILTER */
function filterJobsData() {
    let text = searchInput.value.toLowerCase();
    return jobs.filter(job => {
        let matchText = job.title.toLowerCase().includes(text) || 
                        job.company.toLowerCase().includes(text);
        let matchCat = currentCategory === "all" || job.category === currentCategory;
        return matchText && matchCat;
    });
}

/* RENDER */
function render(list) {
    jobsContainer.innerHTML = "";
    
    if(list.length === 0) {
        jobsContainer.innerHTML = `<p class="no-results">🔍 По вашему запросу ничего не найдено</p>`;
        return;
    }

    list.forEach(job => {
        let isFav = favorites.includes(job.id);
        
        jobsContainer.innerHTML += `
            <div class="card">
                <div class="like" onclick="window.toggleFav(${job.id})">
                    ${isFav ? "❤️" : "🤍"}
                </div>
                <div>
                    <h3>${job.title}</h3>
                    <p class="card-company">${job.company}</p>
                    <span class="badge">${job.category}</span>
                </div>
                <div class="card-footer">
                    <span class="salary">${job.salary.toLocaleString('ru-RU')} ₸</span>
                    <button class="btn-apply" onclick="window.openModal()">Отклик</button>
                </div>
            </div>
        `;
    });
}

/* UPDATE */
function update() {
    render(filterJobsData());
}

/* SEARCH */
searchInput.addEventListener("input", update);

/* CATEGORY */
categories.forEach(btn => {
    btn.addEventListener("click", () => {
        categories.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentCategory = btn.dataset.category;
        update();
    });
});

/* MODAL CONTROL */
window.openModal = function() {
    document.getElementById("modal").style.display = "flex";
    document.body.style.overflow = "hidden";
};

const closeModalFunc = () => {
    document.getElementById("modal").style.display = "none";
    document.body.style.overflow = "auto";
};

document.getElementById("closeModal").onclick = closeModalFunc;

window.onclick = (e) => {
    const modal = document.getElementById("modal");
    if (e.target === modal) closeModalFunc();
};

/* Форма отправки */
window.handleApplySubmit = function() {
    alert("🚀 Ваш отклик успешно направлен в HR-департамент Audi AG! Удачи!");
    document.getElementById("applyForm").reset();
    closeModalFunc();
};

/* DARK MODE */
document.getElementById("themeBtn").onclick = () => {
    const body = document.body;
    body.classList.toggle("dark");
    
    const icon = document.querySelector(".theme-icon");
    if(body.classList.contains("dark")) {
        icon.setAttribute("data-lucide", "sun");
    } else {
        icon.setAttribute("data-lucide", "moon");
    }
    initIcons();
};

/* INITIALIZATION */
update();
initIcons();