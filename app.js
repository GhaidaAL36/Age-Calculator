const dateInput = document.getElementById("age-input");
const calculatebtn = document.getElementById("Calculate-btn");
const result = document.getElementById("result");

dateInput.max = new Date().toISOString().split("T")[0];

calculatebtn.addEventListener("click", () => {
  if (!dateInput.value) {
    result.innerText = "please select a birth date";
    return;
  }
  /* user date */
  const userDate = new Date(dateInput.value);
  let userDay = userDate.getDate();
  let userMonth = userDate.getMonth();
  let userYear = userDate.getFullYear();

  /* to get today date */
  let today = new Date();
  let todayDay = today.getDate();
  let todayMonth = today.getMonth();
  let todayYear = today.getFullYear();

  /* age calculation */
  let age = todayYear - userYear;
  let month = todayMonth - userMonth;
  let day = todayDay - userDay;

  if (day < 0) {
    month--;
    const preMonth = new Date(todayYear, todayMonth, 0);
    day += preMonth.getDate();
  }

  if (month < 0) {
    age--;
    month += 12;
  }

  if (userDay === todayDay && userMonth === todayMonth) {
    result.innerHTML =
      "Today is your Birthday!<br><span> Happy Birthday! </span>";
    return;
  }

  result.innerHTML = `You are <span>${age}</span> years, <span>${month}</span> months and <span>${day}</span> days old`;
});
