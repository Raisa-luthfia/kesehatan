const inputCari = document.getElementById("inputCari");
const artikel = document.querySelectorAll(".article-section .box p");

inputCari.addEventListener("input", () => {

    const keyword = inputCari.value.toLowerCase();
    let ditemukan = false;

    artikel.forEach(item => {

        if (item.textContent.toLowerCase().includes(keyword)) {
            item.style.display = "block";
            ditemukan = true;
        } else {
            item.style.display = "none";
        }

    });

    const pesanLama = document.getElementById("tidakDitemukan");
    if (pesanLama) pesanLama.remove();

    if (!ditemukan && keyword !== "") {
        const pesan = document.createElement("p");
        pesan.id = "tidakDitemukan";
        pesan.textContent = "❌ Artikel tidak ditemukan";
        pesan.style.color = "red";

        document.querySelector(".article-section .box")
                .appendChild(pesan);
    }

});