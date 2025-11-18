let contador = 0;

function cambiarImagen(){
    let lista = ['img/im1.jpeg', 'img/im2.jpeg', 'img/im3.jpeg','img/im4.png']
    const imagen = document.getElementById("banner");
    imagen.style.opacity = 0;
    setTimeout(() => {
        imagen.src = lista [contador];
        imagen.style.opacity = 1;
    }, 300);
    contador ++;
}
