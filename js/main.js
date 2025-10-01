const HR = document.getElementById("hr");

if(window.matchMedia("(min-width: 768px)").matches) {
  HR.remove();
}