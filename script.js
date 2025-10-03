const Modal = document.getElementById("videoModal");
const span = document.querySelector(".close");
const iframe = document.querySelector("#videoModal iframe");

const VideoURL = "https://www.youtube.com/embed/i1caRR8Jnu4?si=WxSbQAhbC2Npe8ob";

window.onload = function () {
    Modal.style.display = "block";
    iframe.src = VideoURL;
}

span.onclick = function () {
    Modal.style.display = "none";
    iframe.src = "";
}

window.onclick = function (event) {
    if (event.target === Modal) {
        Modal.style.display = "none";
        iframe.src = "";
    }
}

