const html = document.documentElement
const button = document.querySelector("#switch button")

button.addEventListener("click", () => {
  html.classList.toggle("light")
})