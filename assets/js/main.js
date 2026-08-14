// updatetimedate
function updateTimeDate() {
  const now = new Date();
  const element = (document.getElementById("datetime").innerText =
    now.toLocaleString());
}
setInterval(updateTimeDate, 1000);
