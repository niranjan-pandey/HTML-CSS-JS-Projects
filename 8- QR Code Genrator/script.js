let imageBox = document.getElementById("img-box");
let qrImage = document.getElementById("qrImage");
let qrText = document.getElementById("qrText");
const button = document.querySelector("button");

function generateQR() {
     qrImage.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Example" + qrText.value;
     qrImage.classList.add("showImg");
}

button.addEventListener("click", generateQR);