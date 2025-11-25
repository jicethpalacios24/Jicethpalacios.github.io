

function cambiarFondo() {
    const colores = [
        "#FFE4E1",
        "#AFEEEE",
        "#FFFAFA",
        "#D8BFD8",
        "#EE82EE",
        "#F3C4FB",
        "#C1F0F6",
        "#FCE4EC", 
        "#E1F5FE", 
        "#F3E5F5", 
        "#E8F5E9", 
        "#FBE9E7", 
        "#EDE7F6", 
        "#F0F4C3", 
        "#FFEBEE", 
        "#E0F7FA"  
    ];

    const colorRandom = colores[Math.floor(Math.random() * colores.length)];
    document.body.style.background = colorRandom;
}




function verTrailer(url) {
    const modal = document.getElementById("modal");
    const iframe = document.getElementById("videoTrailer");

   
    const videoID = url.split("v=")[1];
    const embedURL = "https://www.youtube.com/embed/" + videoID;

    iframe.src = embedURL;
    modal.style.display = "flex";
}




function cerrarModal() {
    const modal = document.getElementById("modal");
    const iframe = document.getElementById("videoTrailer");

    modal.style.display = "none";
    iframe.src = ""; // Detiene el video
}




function buscar() {
    const texto = document.getElementById("buscador").value.toLowerCase();
    const tarjetas = document.querySelectorAll(".tarjeta");

    tarjetas.forEach(t => {
        const titulo = t.querySelector("h3").textContent.toLowerCase();
        if (titulo.includes(texto)) {
            t.style.display = "block";
        } else {
            t.style.display = "none";
        }
    });
}

