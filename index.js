


let precio = 400000;


const precioSpan = document.querySelector(".precio-inicial");
const cantidadSpan = document.querySelector(".cantidad");
const totalSpan = document.querySelector(".valor-total");
const btnSumar = document.querySelector(".btn-sumar");
const btnRestar = document.querySelector(".btn-restar");


let cantidad = 0;


precioSpan.innerHTML = precio;

function actualizarTotal() {
  const total = precio * cantidad;
  totalSpan.innerHTML = total;
}


btnSumar.onclick = function() {
  cantidad++;
  cantidadSpan.innerHTML = cantidad;
  actualizarTotal();
};

btnRestar.onclick = function() {
  if (cantidad > 0) {
    cantidad--;
    cantidadSpan.innerHTML = cantidad;
    actualizarTotal();
  }
};