document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       SEITENMENÜ
    ========================== */

    const menuButton =
        document.getElementById("menuButton");

    const closeMenu =
        document.getElementById("closeMenu");

    const sideMenu =
        document.getElementById("sideMenu");

    const overlay =
        document.getElementById("overlay");


    function openMenu() {

        if (sideMenu) {
            sideMenu.classList.add("active");
        }

        if (overlay) {
            overlay.classList.add("active");
        }

    }


    function closeSideMenu() {

        if (sideMenu) {
            sideMenu.classList.remove("active");
        }

        if (overlay) {
            overlay.classList.remove("active");
        }

    }


    if (menuButton) {
        menuButton.addEventListener(
            "click",
            openMenu
        );
    }


    if (closeMenu) {
        closeMenu.addEventListener(
            "click",
            closeSideMenu
        );
    }


    if (overlay) {
        overlay.addEventListener(
            "click",
            closeSideMenu
        );
    }


    /* ESC-TASTE */

    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Escape") {
                closeSideMenu();
            }

        }
    );

});
function filterCategory(category) {

    const products =
        document.querySelectorAll(".product-card");

    products.forEach(function (product) {

        if (
            category === "all" ||
            product.dataset.category === category
        ) {

            product.style.display = "";

        } else {

            product.style.display = "none";

        }

    });


    const productsSection =
        document.getElementById("products");

    if (productsSection) {

        productsSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

}