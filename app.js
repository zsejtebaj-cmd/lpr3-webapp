let count = 0;
const value = document.querySelector("#value");
document.querySelector("#increment").addEventListener("click", () => {
  count += 1;
  value.textContent = count;
});
document.querySelector("#reset").addEventListener("click", () => {
  count = 0;
  value.textContent = count;
});
