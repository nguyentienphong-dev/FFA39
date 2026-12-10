const termekek = [
    {
        nev: "Citrom",
        ar: 550,
        leiras: "Frissítő, enyhén savanykás citromfagylalt."
    },
    {
        nev: "Sós mogyoró",
        ar: 750,
        leiras: "Krémes fagylalt pirított, sós mogyoróval."
    },
    {
        nev: "Áfonya",
        ar: 650,
        leiras: "Gyümölcsös fagylalt valódi áfonyával."
    },
    {
        nev: "Tiramisu",
        ar: 800,
        leiras: "Kávés, mascarponés olasz fagylalt."
    },
    {
        nev: "Zöldalma",
        ar: 600,
        leiras: "Frissítő, savanykás zöldalmafagylalt."
    },
    {
        nev: "Mézeskalács",
        ar: 700,
        leiras: "Fahéjas, mézes, fűszeres fagylalt."
    }
];

const fagyiLekerdezoGomb = document.querySelector('#fagyiLekerdezoGomb');
const fagyiKartyaTarolo = document.querySelector('#fagyiKartyaTarolo');

fagyiLekerdezoGomb.addEventListener("click", lekerdezes);

function lekerdezes() {
    termekek.forEach(fagyi => {
        fagyiKartyaTarolo.innerHTML += `
                <div class="col">
                    <div class="card p-3">
                        <h5 class="card-title fw-bold">${fagyi.nev}</h5>
                        <p class="card-text"><b>Ár:</b> ${fagyi.ar}</p>
                        <p class="card-text">${fagyi.leiras}</p>
                        <div class="flex-column gap-2">
                            <button class="btn btn-outline-primary fagyiSzerkesztes" id="">Szerkesztés</button>
                            <button class="btn btn-outline-danger fagyiTorles" id="">Törlés</button>
                        </div>
                    </div>
                </div>
        `;
    })
    torlesGomb();
}


function torlesGomb(){
    fagyiKartyaTarolo.addEventListener('click', (e) => {
        if (e.target.classList.contains('fagyiTorles')){
            e.target.closest('.col').remove();
        }
    })
    console.log('törlés');
}