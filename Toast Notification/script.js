let toastBox = document.getElementById("toastBox");

let successMsg = "<i class='bx bxs-check-circle' ></i>Sucessfully submited";
let errorMsg = "<i class='bx bxs-x-circle'></i> Please fix the error!";

function showToast(message) {
     let toast = document.createElement("div");
     toast.classList.add("toast");
     toast.innerHTML = message;
     toastBox.appendChild(toast);

     if(message.includes("error")) {
        toast.classList.add("error");
     }

}