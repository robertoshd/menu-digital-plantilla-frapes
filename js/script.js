let total = 0;
function agregarPedido(nombre, precio) {
    const lista = document.getElementById("lista-pedido");
    const item = document.createElement("li");
    item.textContent = `${nombre} - $${precio} MXN`;
    lista.appendChild(item);

    total += precio;
    document.getElementById("total").textContent = total;
}
