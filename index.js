/* let saludo = prompt("Bienvenido a Blackpool Libros, ¿cómo te llamás?");
console.log(saludo);

let genero = prompt(
  "Hola " + saludo + " ¿qué género de novela buscás?" +  " 1. Romance" + " 2. Comedia" + " 3. Ciencia ficción" + " 4. Policiales" + " 5. Terror" + " 6.Preventa");
console.log(genero);

if (genero == "1" || genero == "Romance") {
  alert("Te recomendamos 'Orgullo y prejuicio' de Jane Austen.");
} else if (genero == "2" || genero == "Comedia") {
  alert("Te recomendamos 'Maldito karma' de David Safier.");
} else if (genero == "3" || genero == "Ciencia ficción") {
    let carrito = ["'Duna' de Frank Herbert, '1984' de George Orwell, 'La guerra de los mundos' de H. G. Wells, 'El cuento de la criada' de Maragaret Atwood"]

    let compra = [];
    let comprando = true;

    while (comprando) {
        let seleccion = prompt ("Elige entre estos cuatro grandes titulos " + "1.'Duna' de Frank Herbert " + "2.'1984' de George Orwell " + "3.'La guerra de los mundos' de H. G. Wells " + "4.'El cuento de la criada' de Maragaret Atwood");

        if (seleccion == "1" || seleccion == "Duna") {
            compra.push ("Duna");
        }else if (seleccion == "2" || seleccion == "1984") {
            compra.push ("1984")
        }else if (seleccion == "3" || seleccion == "La guerra de los mundos") {
            compra.push ("La Guerra de los mundos")
        }else if (seleccion == "4" || seleccion == "El cuento de la criada") {
            compra.push ("El cuento de la criada")
        }else {
            alert ("Intente de nuevo con los titulos mostrados");
            continue;
        }

        comprando = confirm("quieres seguir viendo titulos?")
    }
    
    if (compra.length > 0) {
    alert("Tus libros seleccionados: , " + compra.join(","));
  } else {
    alert("No seleccionaste ningún libro.");
  }
 
 

  alert("Te recomendamos 'Dune' de Frank Herbert."); 
} else if (genero == "4" || genero == "Policiales" ) {
  alert("Te recomendamos 'Ragdoll' de Daniel Cole.");
} else if (genero == "5" || genero == "Terror") {
  let edad = prompt ("Debido a los temas de algunos titulos este genero se encuentra limitado, por favor ingresa tu edad para continuar, gracias.")
  if (edad <= 17 ){
    alert ("Te recomendamos visitar la seccion de terror juvenil o venir acompañado de un adulto" );
    }
  else if (edad >= 18) {
    alert ("Puedes adquirir cualquier titulo");
    }
} else if (genero == "6" || genero == "Preventa") {
  let reserva = prompt ("Con la compra de 'No tengas miedo' elegi otro libro del mismo autor de regalo, recomendados 1. 'El Talisman', 2. 'It', 3' Bellas durmientes, 4. 'Joyland' o elige el titulo que quieras") 
}else {
  alert("¡No reconocimos ese género! Pero tenemos muchas opciones en la librería.");
}  */



 let terror = [{nombre: "Stephen King", titulo: "It", precio: 15000},
    {nombre: "Stephen King", titulo: "Si te gusta la oscuridad", precio: 30000},
    {nombre: "Stephen King", titulo: "Cementerio de animales", precio: 10000},
    {nombre: "Stephen King", titulo: "El misterio de salem lot", precio: 10000},
    {nombre: "Paul Tremblay", titulo: "Desaparicion en la roca del diablo", precio: 20000},
    {nombre: "Paul Tremblay", titulo: "Una cabeza llena de fantasmas", precio: 20000},
    {nombre: "Paul Tremblay", titulo: "La cancion del superviviente", precio: 15000},
    {nombre: "Stephen Chbosky", titulo: "Amigo imaginario", precio: 40000},
    {nombre: "Neil Gaiman", titulo: "Coraline", precio: 5000},
  ]; 

  let fantasia = [{nombre: "George R. R. Martin", titulo: "Fuego y sangre.", precio: 50000},
    {nombre: "JRR Tolkien", titulo: "El señor de los anillos, la comunidad del anillo.", precio: 15000},
    {nombre: "Stephen King", titulo: "Cuentos de hadas", precio: 25000},
    {nombre: "JRR Tolkien", titulo: "El señor de los anillos, Las dos torres", precio: 15000},
    {nombre: "JRR Tolkien", titulo: "El señor de los anillos, El retorno del rey", precio: 15000},
    {nombre: "Neil Gaiman", titulo: "El oceano al final del camino", precio: 10000},
    {nombre: "Liliana Badoc", titulo: "Los dias del venado", precio: 15000},
    {nombre: "Liliana Badoc", titulo: "Los dias del fuego", precio: 15000},
    {nombre: "Liliana Badoc", titulo: "Los dias de la sombra", precio: 15000},
  ]; 

  let cienciaFiccion = [{nombre: "Stephen King", titulo: "11/22/63", precio: 30000},
    {nombre: "Frank Herbert", titulo: "Duna", precio: 10000},
    {nombre: "George Orwell", titulo: "1984", precio: 5000},
    {nombre: "George RR Martin", titulo: "Una cancion para Lya", precio: 10000},
    {nombre: "George RR Martin", titulo: "Viajeros de la noche", precio: 10000},
    {nombre: "Agustina Bazterrica", titulo: "Cadaver exiquisito", precio: 20000},
    {nombre: "Margaret Atwood", titulo: "El cuento de la criada", precio: 30000},
    {nombre: "George Orwell", titulo: "Rebelion en la granja", precio: 5000},
    {nombre: "Margaret Atwood", titulo: "Oryx y Crake", precio: 20000},
  ]; 

   /* console.log(terror);
   console.log(fantasia);
   console.log(cienciaFiccion);
    */



   


  

document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".pedidos");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); 

        
        const datosPedido = {
            nombre: form.nombre.value.trim(),
            email: form.email.value.trim(),
            telefono: form.telefono.value.trim(),
            mensaje: form.mensaje.value.trim(),
            
        };

        
        let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];
        pedidos.push(datosPedido);
        localStorage.setItem("pedidos", JSON.stringify(pedidos));

        alert("Pedido guardado con éxito");

        form.reset(); 
    });
});



  
  
  

  