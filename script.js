import { getProducts } from "./fetchProducts.js";

const container = document.getElementById("container");
const loader = document.getElementById("loader");
const button = document.getElementById("loadBtn");

loader.style.display = "none";

button.addEventListener("click", async ()=> {
    loader.style.display = "block";
    setTimeout(async ()=> {
        const products = await getProducts();
        loader.style.display = "none";
        products.forEach(product => {
            const card = document.createElement("div");
            card.innerHTML = `
            <h3>${product.name}</h3>
            <p>Categoria: ${product.categoria}</p>
            <p>Prezzo: €${product.prezzo}</p>`;

            container.appendChild(card);
        });
    }, 2000);
});


//PER QUESTO ESERCIZIO HO AVUTO UN BEL PO' DI DIFFICOLTA' E MI SONO FATTA AIUTARE MOLTO DALL'INTELLIGENZA ARTIFICIALE 