/*
const termekek = [
    {
        "nev": "Sárga laskagomba",
        "ar": 2800,
        "leiras": "Aranysárga kalapú, fürtös termék."
    },
    {
        "nev": "Rózsaszín laskagomba",
        "ar": 3200,
        "leiras": "Rózsaszín árnyalatú, legyezőszerű kalapú gomba."
    },
    {
        "nev": "Süngomba",
        "ar": 5400,
        "leiras": "Fehér, elágazó tüskés felületű termék."
    },
    {
        "nev": "Bocskorosgomba",
        "ar": 3600,
        "leiras": "Világosbarna, tojásdad alakú gomba."
    },
    {
        "nev": "Nameko",
        "ar": 4200,
        "leiras": "Apró, borostyánszínű kalapokból álló termék."
    },
    {
        "nev": "Júdásfülgomba",
        "ar": 3100,
        "leiras": "Barna, fül alakú, rugalmas termőtestű gomba."
    }
]; */

function KartyaGeneralas() {

    const tarolo = document.getElementById("tarolo");
    tarolo.innerHTML = "";

    termekek.forEach(termek => {
        tarolo.innerHTML += `
            <div class="col-12 col-md-4 col-lg-3">
                    <div class="card h-100">
                        <div class="card-body">
                            <h5 class="card-title">${termek.nev}</h5>
                            <p class="card-text">${termek.ar} Ft/kg</p>
                            <p class="card-text">${termek.leiras}</p>
                            <button class="btn btn-danger text-white" onclick="">
                                Törlés
                            </button>
                        </div>
                    </div>
                </div>
        `;
    })



}


const API = "http://localhost:4000/api/gombak"

try {
    document.querySelector("#gombaLekerdezoGomb").addEventListener("click", httpget)
} catch { }
function httpget() {

    const tarolo = document.getElementById("tarolo");
    tarolo.innerHTML = "";

    fetch(API)
        .then(response => response.json())
        .then(data => {
            data.forEach(termek => {
                tarolo.innerHTML += `
                    <div class="col-12 col-md-4 col-lg-3">
                        <div class="card h-100">
                            <div class="card-body">
                                <h5 class="card-title">${termek.nev}</h5>
                                <p class="card-text">${termek.ar} Ft/kg</p>
                                <p class="card-text">${termek.leiras}</p>
                            </div>
                            <button class="btn btn-danger text-white w-50 m-2" onclick="httpdelete(${termek.id})">
                                Törlés
                            </button>
                            <button class="btn btn-info text-white w-50 m-2" onclick="modal(${termek.id})">
                                Szerkesztés
                            </button>
                        </div>
                    </div>
                `;
            })
        })
}

try {
    document.querySelector("#ujTermekForm").addEventListener("submit", (e) => {
        e.preventDefault();

        httppost();
    })
} catch { }
function httppost() {
    const termek = {
        nev: document.querySelector("#nevInput").value,
        ar: Number(document.querySelector("#arInput").value),
        leiras: document.querySelector("#leirasInput").value
    };

    fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(termek)
    })
        .then(() => {
            alert("Sikeres hozzáadás");
        })
        .catch(h => {
            console.log(h)
        })
}

function httpdelete(id) {
    fetch(`${API}/${id}`, {
        method: "DELETE"
    })
        .then(() => {
            alert("Sikeres törlés");
        })
        .catch(h => {
            console.log(h)
        })
        .finally(() => {
            httpget();
        })
}

function modal(id) {
    fetch(`${API}/${id}`)
    .then(response => response.json())
    .then(data => {
        const container = document.querySelector("#lekerdezes");
        
        container.innerHTML += `
            <div class="modal fade" id="editModal" tabindex="-1" aria-labelledby="editModalLabel" aria-hidden="true">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h1 class="modal-title fs-5" id="editModalLabel">Termék szerkesztése</h1>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <div class="mb-3">
                                <label for="nevInput" class="form-label">Termék neve</label>
                                <input type="text" class="form-control" id="nevInput" value="${data.nev}" required>
                            </div>

                            <div class="mb-3">
                                <label for="arInput" class="form-label">Ár (Ft/kg)</label>
                                <input type="number" class="form-control" id="arInput" value="${data.ar}" required>
                            </div>

                            <div class="mb-3">
                                <label for="leirasInput" class="form-label">Leírás</label>
                                <textarea class="form-control" id="leirasInput" rows="3" required>${data.leiras}</textarea>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Bezárás</button>
                            <button type="button" class="btn btn-primary" onclick="httpput('${id}')">Mentés</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const modalElement = document.querySelector('#editModal');
        const modalInstance = new bootstrap.Modal(modalElement);
        modalInstance.show();
    })
    .catch(error => console.error("Hiba a lekérdezés során:", error))
    .finally(() => {
        httpget();
    })  
    
}
function httpput(id) {

    fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            id: id,
            nev: document.querySelector("#nevInput").value,
            ar: Number(document.querySelector("#arInput").value),
            leiras: document.querySelector("#leirasInput").value
        })
    })
        .then(response => response.json())
        .then(data => {
            alert("Sikeres módosítás");
            console.log(data);
        })
        .catch(h => {
            console.log(h)
        })
        .finally(() => {
            httpget();
        })


}
