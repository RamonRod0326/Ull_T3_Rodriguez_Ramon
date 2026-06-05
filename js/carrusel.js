    let indice = 0;
    let imagenes = ["img/tugi.jpg", "img/camello.jpg", "img/chivo.jpg", "img/juan.png",
    "img/pedro.jpg"];
    document.getElementById("siguiente").addEventListener('click', () =>{
    if(indice <4){
    indice++;
}
    document.getElementById("img").setAttribute("src", imagenes[indice]);
});
    document.getElementById("anterior").addEventListener('click', () => {
        if (indice > 0) {
            indice--;
        }
        document.getElementById("img").setAttribute("src", imagenes[indice]);
    });
