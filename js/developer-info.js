/* ---------------------- Developer Info ------------------ */
const DEVELOPER_INFO = document.getElementById("developer-info");
const DEVELOPER_IMAGE = document.getElementById("developer-image");
const DEVELOPER_TEXT = document.getElementById("developer-text");

DEVELOPER_IMAGE.addEventListener("mouseenter", () => {
    DEVELOPER_TEXT.style.display = "inline";
});

DEVELOPER_INFO.addEventListener("mouseleave", () => {
  DEVELOPER_TEXT.style.display = "none";
})