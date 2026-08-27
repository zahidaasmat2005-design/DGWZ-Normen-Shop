document.addEventListener("DOMContentLoaded", function () {

    const searchInput =
        document.getElementById("searchInput");

    const searchButton =
        document.getElementById("searchButton");

    const products =
        document.querySelectorAll(".product-card");

    const hero =
        document.querySelector(".hero");

    const productsSection =
        document.getElementById("products");


    if (!searchInput) return;


    function searchProducts() {

        const searchText =
            searchInput.value.toLowerCase().trim();


        /* =========================
           SUCHFELD LEER
        ========================== */

        if (searchText === "") {

            products.forEach(function (product) {

                product.style.display = "";

            });


            if (hero) {

                hero.style.display = "";

            }

            return;
        }


        /* =========================
           SUCHE AKTIV
        ========================== */

        if (hero) {

            hero.style.display = "none";

        }


        let found = false;


        products.forEach(function (product) {

            const productText =
                product.textContent.toLowerCase();


            if (productText.includes(searchText)) {

                product.style.display = "";

                found = true;

            } else {

                product.style.display = "none";

            }

        });


        /* =========================
           KEIN ERGEBNIS
        ========================== */

        if (!found) {

            products.forEach(function (product) {
                product.style.display = "none";
            });

        }


        /* =========================
           ZU PRODUKTEN SCROLLEN
        ========================== */

        if (productsSection) {

            productsSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    }


    searchInput.addEventListener(
        "input",
        searchProducts
    );


    if (searchButton) {

        searchButton.addEventListener(
            "click",
            searchProducts
        );

    }

});