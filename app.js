(function () {
    [...document.querySelectorAll(".control")].forEach(button => {
        button.addEventListener("click", function() {
            document.querySelector(".active-btn").classList.remove("active-btn");
            this.classList.add("active-btn");
            document.querySelector(".active").classList.remove("active");
            document.getElementById(button.dataset.id).classList.add("active");
        })
    });
    document.querySelector(".theme-btn").addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
    })

    const readlitCodeButton = document.querySelector(".private-code-button");
    const readlitCodeNotice = document.querySelector("#readlit-code-notice");
    readlitCodeButton.addEventListener("click", () => {
        const isExpanded = readlitCodeButton.getAttribute("aria-expanded") === "true";
        readlitCodeButton.setAttribute("aria-expanded", String(!isExpanded));
        readlitCodeNotice.hidden = isExpanded;
    });
})();
