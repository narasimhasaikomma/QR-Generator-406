const qrText = document.getElementById("qrText");
const qrImage = document.getElementById("qrImage");
const imgBox = document.getElementById("imgBox");
const loader = document.getElementById("loader");
const downloadBtn = document.getElementById("downloadBtn");
const toast = document.getElementById("toast");

function generateQR() {

    const text = qrText.value.trim();

    if (text === "") {
        showToast("Please enter text or URL!", "#ef4444");
        return;
    }

    loader.style.display = "block";
    imgBox.style.display = "none";
    downloadBtn.style.display = "none";

    const url =
        "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=" +
        encodeURIComponent(text);

    qrImage.onload = function () {

        loader.style.display = "none";
        imgBox.style.display = "block";
        downloadBtn.style.display = "inline-flex";

        showToast("QR Generated Successfully!", "#22c55e");
    };

    qrImage.onerror = function () {

        loader.style.display = "none";
        showToast("Failed to generate QR!", "#ef4444");
    };

    qrImage.src = url;
}

function copyText() {

    const text = qrText.value.trim();

    if (text === "") {
        showToast("Nothing to copy!", "#ef4444");
        return;
    }

    navigator.clipboard.writeText(text);

    showToast("Copied to Clipboard!", "#2563eb");
}

function clearQR() {

    qrText.value = "";

    qrImage.src = "";

    imgBox.style.display = "none";

    downloadBtn.style.display = "none";

    loader.style.display = "none";

    showToast("Cleared Successfully!", "#9333ea");
}


function showToast(message, color) {

    toast.innerText = message;

    toast.style.background = color;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


qrText.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        generateQR();

    }

});


downloadBtn.addEventListener("click", async function (e) {

    e.preventDefault();

    try {

        const response = await fetch(qrImage.src);

        const blob = await response.blob();

        const blobUrl = URL.createObjectURL(blob);

        const a = document.createElement("a");

        a.href = blobUrl;

        a.download = "QR-Code.png";

        document.body.appendChild(a);

        a.click();

        document.body.removeChild(a);

        URL.revokeObjectURL(blobUrl);

        showToast("Download Started!", "#22c55e");

    } catch (error) {

        showToast("Download Failed!", "#ef4444");

    }

});