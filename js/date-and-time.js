/* ---------------------- Date and Time ------------------ */
const SHORT_MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];
const DAYS = [
  "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
];

dateRunner();


/* ---------------------- Helper Functions ------------------ */

function dateRunner() {
  const DATE = new Date();
  
  const DAY_NAME = DAYS[DATE.getDay()];
  const MONTH_NAME = SHORT_MONTHS[DATE.getMonth()];
  
  let hours = DATE.getHours();
  let minutes = DATE.getMinutes();
  let seconds = DATE.getSeconds();
  let pmAm = "AM";

  /* --- Hour Formating --- */
  if(hours === 0) {
    hours = 12;
    pmAm = "AM";
  }
  if(hours < 10) {
    hours = "0" + hours;
  }
  if(hours > 12) {
    hours -= 12;
    pmAm = "PM";
  }

  /* --- Minute Formating --- */
  if(minutes < 10) {
    minutes = "0" + minutes;
  }

  /* --- Second Formating --- */
  if(seconds < 10) {
    seconds = "0" + seconds;
  }

  const FULL_DATE = `${DAY_NAME}, ${DATE.getDate()} ${MONTH_NAME} ${hours}:${minutes}:${seconds} ${pmAm}`;
  const TIME_ONLY = `${hours}:${minutes}:${seconds} ${pmAm}`

  if(window.matchMedia("(min-width: 768px)").matches) {
    document.getElementById("display-date").textContent = FULL_DATE;
  } else {
    document.getElementById("display-date").textContent = TIME_ONLY;
    document.getElementById("display-date").setAttribute("title", FULL_DATE)
 }

  setTimeout(dateRunner, 1000);
}