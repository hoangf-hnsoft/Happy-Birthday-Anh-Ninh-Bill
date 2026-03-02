function dropBomb() {
    const start = document.getElementById("startScreen");
    const bomb = document.getElementById("bomb");
    const flash = document.getElementById("flash");
    const main = document.getElementById("mainContent");

    start.classList.remove("active");

    bomb.style.display = "block";
    bomb.classList.add("fall");

    // Sau khi bom rơi
    setTimeout(() => {
        bomb.style.display = "none";

        // Flash trắng
        flash.style.opacity = "1";
        document.body.classList.add("shake");

        setTimeout(() => {
            flash.style.opacity = "0";
            document.body.classList.remove("shake");
            main.classList.add("active");
        }, 300);

    }, 1500);
}