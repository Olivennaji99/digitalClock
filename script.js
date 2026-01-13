function updateClock() {
  let date =new Date();
  let hour = date.getHours();
  let minute = date.getMinutes();
  let second = date.getSeconds();
  let today = date.getDate();
  let month = date.getMonth();
  let year = date.getFullYear();
  let months = ["JAN ", " FEB ", " MAR ", " APR ", " MAY ", " JUN ", " JUL ", " AUG ", " SEP ", " OCT ", " NOV ", " DEC "];
  hour = hour < 10 ? "0" + hour : hour;
  minute = minute < 10 ? "0" + minute : minute;
  second = second < 10 ? "0" + second : second;
  today = today < 10 ? "0" + today : today;
  document.querySelector(".hour").innerText = hour;
  document.querySelector(".minute").innerText = minute;
  document.querySelector(".second").innerText = second;
  document.querySelector(".today").innerText = today;
  document.querySelector(".month").innerText = months[month];
  document.querySelector(".year").innerText = year;

}
setInterval(updateClock, 1000);
updateClock();