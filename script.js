let addBtn = document.querySelector(".addBtn")
let inputName = document.querySelector(".name")
let inputPrice = document.querySelector(".price")
let inputDescription = document.querySelector(".description")
let inputPhoto = document.querySelector(".link")
let h1 = document.querySelector("h1")
let h2 = document.querySelector("h2")
let h3 = document.querySelector("h3")
let showImg = document.querySelector(".showImg")



addBtn.addEventListener("click", function(){
h1.innerText =  inputName.value
h1.style.display = "block"

h2.innerText = inputPrice.value
h2.style.display = "block"


h3.innerText = inputDescription.value
h3.style.display = "block"

showImg.src = inputPhoto.value
showImg.style.display = "block"
})