//instanciamos la libreria que vamos a utilizar
const dayjs = require('dayjs');

//vamos a crear las constantes para aquellos valores fijos
const IVA = 0.21;

//creamos tambien aquellas variables 
let nombreCliente = "Raul Perez";
let direccionCliente = "Calle Falsa 123";
let telefonoCliente = '555-1234';
let subtotal = 110;
let stock = true;
let porcentajeDescuentoAplicado = 0;
let fechaEntrega = dayjs().add(3,'day').format('YYYY-MM-DD')


//lista de productos en un array con las propiedades del objeto
const productos = [
  { nombre: 'Producto A', precio: 50, cantidad: 1 },
  { nombre: 'Producto B', precio: 25, cantidad: 3 },
  { nombre: 'Producto C', precio: 99, cantidad: 2 },
  { nombre: 'Producto D', precio: 15, cantidad: 5 },
  { nombre: 'Producto E', precio: 120, cantidad: 1 },
  { nombre: 'Producto F', precio: 8, cantidad: 10 }
]  

//Normalizamos el formato de cada variable para entandarizarlo

let clienteNormalizado = nombreCliente.toUpperCase();
let direccionNormalizada = direccionCliente.toUpperCase();
let telefonoNormalizado = telefonoCliente.replace(/-/g, '');

//Comprobamos los objetos de los productos que en el nombre tienen fragil

const tieneFragil = productos.includes(producto => producto.nombre.toLowerCase().includes('frágil'));

//una vez que tenemos todos los datos que neceistamos para operar podemos empezar a crear funciones segun cada caso de uso

//comprobar si hay stock en el producto que quieres comprar
function comprobacionStock(productos){
    if(!stock){
       console.log("No hay stock disponible para este pedido.")
       return false;
    }
    return productos.every(producto => producto.cantidad > 0);
}

//Aplicar porcentaje de descuento si se da el caso

function porcentajeDescuento(subtotal){
    if (subtotal >= 100){
        return porcentajeDescuentoAplicado = 0.05;
    } else {
        return porcentajeDescuentoAplicado = 0;
    }
}

//calculo total de la compra 

function calcularTotal(subtotal,porcentajeDescuento){
    const descuento = subtotal * porcentajeDescuento;
    const totalConDescuento = subtotal - descuento;
    const totalConIva = totalConDescuento * (1 + IVA);
    return totalConIva.toFixed(2)
}

//entregar pedido que involucra cumplir con funciones definidas previamente para poderse enviar correctamente
function entregarPedido(){
    //si queda stock disponible 
    if(comprobacionStock(productos)){
        const descuentoAplicado = porcentajeDescuento(subtotal);
        const total = calcularTotal(subtotal,descuentoAplicado);
        console.log(`Pedido entregado a ${clienteNormalizado} en ${direccionNormalizada}. Total a pagar: $${total}. Fecha de entrega: ${fechaEntrega}`);
    } 
}

// CREAMOS UN LITERAL CON LO QUE QUEREMOS QUE SALGA POR CONSOLA

const resumenPedido = `
=========================================
🌱 TIENDA ECO - RESUMEN DEL PEDIDO 🌱
=========================================
👤 Cliente: ${clienteNormalizado}
📦 Productos: ${productos.join(", ")}
⚠️ ¿Contiene frágiles?: ${tieneFragil ? "Sí (Se requiere embalaje especial)" : "No"}

--- Desglose de Facturación ---
Subtotal inicial: ${subtotal.toFixed(2)}€
Descuento aplicado: ${porcentajeDescuento * 100}%
Subtotal tras descuento: ${subtotalConDescuento.toFixed(2)}€
Impuestos (IVA 21%): ${(subtotalConDescuento * IVA).toFixed(2)}€
-----------------------------------------
💶 TOTAL A PAGAR: ${total.toFixed(2)}€
=========================================
🚚 Fecha estimada de entrega: ${fechaEntrega}
=========================================
`;

console.log(resumenPedido)