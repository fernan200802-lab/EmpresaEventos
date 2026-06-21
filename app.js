





// INNICIO-BANNER.
const slides = [
    {   // Puedo agragar más eventos
        imagen: "imagenes/PeruGusto.jpg",
        titulo: "Perú mucho Gusto",
        descripcion: "Diversos mundos gastronómicos y entretenimiento."

    },
    {   
        imagen: "imagenes/sinfónica.jpg",
        titulo: "Orquesta Sinfónica",
        descripcion: "Disfruta del musical amor sin barreras."
    },
    {   
        imagen: "imagenes/pachamama.avif",
        titulo: "Mes Jubilar de Cusco",
        descripcion: "La ofrenda a la Pachamama."
    }
];




function actualizarIndicadores(){

    const indicadores =
        document.querySelectorAll(".indicadores span");

    indicadores.forEach(i =>
        i.classList.remove("activo")
    );

    indicadores[indice].classList.add("activo");
}

// MOver las imagénes con las felchas del teclado
document.addEventListener("keydown", function(event){

    if(event.key === "ArrowRight"){
        cambiarSlide(1);
    }

    if(event.key === "ArrowLeft"){
        cambiarSlide(-1);
    }

});

setInterval(() => {
    cambiarSlide(1);
}, 5000);

// Ocultar y mostrar secciones principales de la páginas (incio,Eventos, Mis eventos, Nosostro, Contacto)
function mostrarPagina(id){

    const paginas =
        document.querySelectorAll('.pagina');

    paginas.forEach(pagina => {
        pagina.classList.add('d-none');
    });

    document
        .getElementById(id)
        .classList.remove('d-none');
}








const btnRegistro = document.getElementById("btnRegistro");

if(btnRegistro){

    btnRegistro.addEventListener("click", ()=>{

        const modal = new bootstrap.Modal(
            document.getElementById("modalRegistro"));
        modal.show();
    });
}

// =========================
// MODAL LOGIN
// =========================

const btnSesion = document.getElementById("btnSesion");

if(btnSesion){

    btnSesion.addEventListener("click", ()=>{

        const modal = new bootstrap.Modal(
            document.getElementById("modalLogin")
        );
        modal.show();
    });
}



class Persona{

    constructor(nombre){

        this.nombre = nombre;
    }

    mostrarNombre(){

        return this.nombre;
    }

}


class Usuario extends Persona{

    constructor(
        nombre,
        dni,
        password
    ){

        super(nombre);

        this.dni = dni;
        this.password = password;
    }

    validarDni(){

        return /^\d{8}$/
            .test(this.dni);
    }

    validarPassword(){

        return /^(?=.*[a-z])(?=.*[A-Z]).{11,}$/
            .test(this.password);
    }

    esValido(){

        return (
            this.validarDni() &&
            this.validarPassword()
        );
    }
}

const usuario = new Usuario(nombre, dni,password);

if(usuario.esValido()){
    alert("Registro correcto");
}







// Registro de los Eventos-cards     
// registro y cancelación

function registrarEvento(boton){

    boton.disabled = true;

    const cancelar = boton.nextElementSibling;

    cancelar.disabled = false;

    const estado = boton.parentElement.previousElementSibling;

    estado.textContent = "Registrado";

    estado.classList.remove("text-danger");
    estado.classList.add("text-success");

    // Agregar a Mis Eventos

    const card = boton.closest(".card");

    const titulo =  card.querySelector(".card-title").textContent;

    const fecha = card.querySelectorAll("p")[1].textContent;

    const lugar = card.querySelectorAll("p")[2].textContent;

    const lista = document.getElementById("listaMisEventos");

    document.getElementById("mensajeVacio")
        ?.remove();

    const nuevoEvento = document.createElement("div");

    nuevoEvento.className = "col-md-4 evento-registrado";

    nuevoEvento.setAttribute("data-evento",titulo);

    nuevoEvento.innerHTML = `
        <div class="card shadow">
            <div class="card-body">
                <h5>${titulo}</h5>
                <p>${fecha}</p>
                <p>${lugar}</p>
            </div>
        </div>`;
    lista.appendChild(nuevoEvento);
}


// Cancelar Registro de Eventos
function cancelarRegistro(boton){

    boton.disabled = true;

    const registrar = boton.previousElementSibling;

    registrar.disabled = false;

    const estado = boton.parentElement.previousElementSibling;

    estado.textContent = "No registrado";

    estado.classList.remove("text-success");
    estado.classList.add("text-danger");

    const card = boton.closest(".card");

    const titulo = card.querySelector(".card-title").textContent;

    const evento = document.querySelector(
        `[data-evento="${titulo}"]`
    );

    if(evento){
        evento.remove();
    }

    const lista = document.getElementById("listaMisEventos");

    if(lista.children.length === 0){

        lista.innerHTML = `
        <p id="mensajeVacio"
           class="text-center">
           Aún no tienes eventos registrados.
        </p>`;
    }
}




// =========================
// MODAL REGISTRO
// =========================

class Evento{

    constructor(nombre){

        this.nombre = nombre;
        this.inscrito = false;
    }

    registrar(){

        this.inscrito = true;

        return `Te registraste en ${this.nombre}`;
    }

    cancelar(){

        this.inscrito = false;

        return `Registro cancelado`;
    }

}





document.addEventListener("DOMContentLoaded", ()=>{

    document.getElementById("imagen").src =
        slides[0].imagen;

    document.getElementById("titulo").textContent =
        slides[0].titulo;

    document.getElementById("descripcion").textContent =
        slides[0].descripcion;
});



// Mover el baner o slide
class Slider {

    constructor(slides){

        this.slides = slides;
        this.indice = 0;

        this.imagen =
            document.getElementById("imagen");

        this.titulo =
            document.getElementById("titulo");

        this.descripcion =
            document.getElementById("descripcion");
    }

    mostrar(){

        this.imagen.src =
            this.slides[this.indice].imagen;

        this.titulo.textContent =
            this.slides[this.indice].titulo;

        this.descripcion.textContent =
            this.slides[this.indice].descripcion;
    }

    siguiente(){

        this.indice++;

        if(this.indice >= this.slides.length){
            this.indice = 0;
        }

        this.mostrar();
    }

    anterior(){

        this.indice--;

        if(this.indice < 0){
            this.indice =
                this.slides.length - 1;
        }

        this.mostrar();
    }
}
const slider = new Slider(slides);

slider.mostrar();

document.addEventListener("keydown",(e)=>{

    if(e.key==="ArrowRight")
        slider.siguiente();

    if(e.key==="ArrowLeft")
        slider.anterior();
});







// =========================
// REGISTRO USUARIO     
// =========================

const formRegistro = document.getElementById("formRegistro");

if(formRegistro)

    formRegistro.addEventListener("submit", (e) => {

        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const dni = document.getElementById("dni").value.trim();
        const password = document.getElementById("password").value;

        // Nombre mayor a 10 caracteres
        if(nombre.length <= 10){
            alert("El nombre debe tener más de 10 caracteres.");
            return;
        }

        // DNI exactamente 8 dígitos
        const regexDni = /^\d{8}$/;

        if(!regexDni.test(dni)){
            alert("El DNI debe contener exactamente 8 dígitos.");
            return;
        }

        // Contraseña mayor a 10 caracteres
        if(password.length <= 10){
            alert("La contraseña debe tener más de 10 caracteres.");
            return;
        }

        // Debe contener al menos una mayúscula y una minúscula
        const regexPassword =
            /^(?=.*[a-z])(?=.*[A-Z]).{11,}$/;

        if(!regexPassword.test(password)){
            alert(
                "La contraseña debe contener al menos una mayúscula, una minúscula y más de 10 caracteres."
            );
            return;
        }

        alert("Registro realizado correctamente.");
        formRegistro.reset();
    });





// =========================
// LOGIN
// =========================

const formLogin = document.getElementById("formLogin");

if(formLogin){

    formLogin.addEventListener("submit",(e)=>{

        e.preventDefault();

        alert("Bienvenido al sistema.");
    });
}

// =========================
// CONTACTO
// =========================

const formContacto = document.getElementById("formContacto");

if(formContacto){

    formContacto.addEventListener("submit",(e)=>{

        e.preventDefault();

        alert("Mensaje enviado correctamente.");
    });
}