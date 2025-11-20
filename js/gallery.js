window.onload = setupGallery;

function setupGallery() {
    console.log("Page loaded — setupGallery() running.");

    const imgs = document.querySelectorAll(".grid img");

    // Add tabindex via JavaScript (required)
    for (let i = 0; i < imgs.length; i++) {
        imgs[i].setAttribute("tabindex", "0");
    }

    // Add mouse + keyboard listeners
    imgs.forEach(img => {
        img.addEventListener("mouseover", () => upDate(img));
        img.addEventListener("mouseleave", unDo);
        img.addEventListener("focus", () => upDate(img));
        img.addEventListener("blur", unDo);
    });
}

/* ============================
   Update Large Preview
=============================== */
function upDate(previewPic) {
    console.log("upDate triggered for: " + previewPic.alt);

    const display = document.getElementById("display");

    // Change background image
    display.style.backgroundImage = "url('" + previewPic.src + "')";
    display.style.backgroundSize = "cover";
    display.style.backgroundPosition = "center";

    // Change text to alt text
    display.textContent = previewPic.alt;
}

/* ============================
   Reset Display
=============================== */
function unDo() {
    console.log("unDo triggered.");

    const display = document.getElementById("display");

    // Reset background
    display.style.backgroundImage = "none";

    // Reset text
    display.textContent = "Hover or focus any flower below to display it here.";
}