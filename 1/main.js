// Simulador de compras de Toman_Tech

// --- 1. DECLARACIÓN DE VARIABLES Y CONSTANTES ---
const IVA = 1.19;
const DESCUENTO_VIP = 0.15; // 15% de descuento
let nombresProductos = [];  // Array para guardar nombres
let preciosProductos = [];  // Array para guardar precios

// FUNCIONES 

// Datos del usuario y los guarda en arrays
function cargarProductos() {
    let seguirCompra = true;

    // ingresar varios productos 
    while (seguirCompra) {
        let nombre = prompt("Toman_Tech: Ingrese el nombre del producto:");
        
        //Validar que no cancele o deje vacío
        if (nombre === null || nombre.trim() === "") {
            alert("⚠️ Debe ingresar un nombre válido.");
            continue;
        }

        let precio = parseFloat(prompt("Ingrese el precio de " + nombre + ":"));

        // CONDICIONAL: Validar que el precio sea válido
        if (isNaN(precio) || precio <= 0) {
            alert("⚠️ Precio no válido. Intente de nuevo.");
        } else {
            // Agerag el nombre y precio del producto a los arrays
            nombresProductos.push(nombre);
            preciosProductos.push(precio);
            console.log("LOG: Producto '" + nombre + "' añadido con precio $" + precio);
        }

        seguirCompra = confirm("¿Desea agregar otro producto tecnológico?");
    }
}

//Calcula el subtotal, descuentos e impuestos
function calcularPresupuesto() {
    let subtotal = 0;

    //Recorre el array de precios para sumarlos
    for (let i = 0; i < preciosProductos.length; i++) {
        subtotal += preciosProductos[i];
    }

    console.log("LOG: Subtotal bruto calculado: $" + subtotal.toFixed(2));

    // Aplica descuento si cuenta con código VIP
    let esRey = confirm("¿Eres un 'Rey de la Tecnología'? (Presiona aceptar para 15% de descuento)");
    let montoDescuento = 0;
    
    if (esRey) {
        montoDescuento = subtotal * DESCUENTO_VIP;
        subtotal = subtotal - montoDescuento;
        console.log("LOG: Descuento aplicado: -$" + montoDescuento.toFixed(2));
        console.log("LOG: Nuevo subtotal: $" + subtotal.toFixed(2));
        alert("✅ Código aplicado. Se descontó $" + montoDescuento.toFixed(2) + " (15%)");
    } else {
        console.log("LOG: No se aplicó descuento.");
    }

    let totalConIVA = subtotal * IVA;
    console.log("LOG: IVA aplicado (19%): +$" + (totalConIVA - subtotal).toFixed(2));
    console.log("LOG: Total final con IVA: $" + totalConIVA.toFixed(2));
    
    // Retornar objeto con todos los datos
    return {
        total: totalConIVA,
        subtotal: subtotal + montoDescuento,
        descuento: montoDescuento,
        aplicoDescuento: esRey
    };
}

// Muestra el ticket final de la compra
function mostrarTicketFinal(datosCompra) {
    let fecha = new Date().toLocaleDateString();
    let mensaje = "=== TICKET DE VENTA TOMAN_TECH ===\n\n";
    mensaje += "Fecha: " + fecha + "\n\n";
    mensaje += "Productos comprados:\n";
    
    // Muestra cada producto con su precio
    for (let i = 0; i < nombresProductos.length; i++) {
        mensaje += "• " + nombresProductos[i] + " - $" + preciosProductos[i].toFixed(2) + "\n";
    }
    
    mensaje += "\n━━━━━━━━━━━━━━━━━━━━━━━━\n";
    mensaje += "Cantidad de artículos: " + nombresProductos.length + "\n";
    mensaje += "Subtotal: $" + datosCompra.subtotal.toFixed(2) + "\n";
    
    // Muestra descuento solo si se aplicó
    if (datosCompra.aplicoDescuento) {
        mensaje += "Descuento VIP (15%): -$" + datosCompra.descuento.toFixed(2) + "\n";
        mensaje += "Subtotal con descuento: $" + (datosCompra.subtotal - datosCompra.descuento).toFixed(2) + "\n";
    }
    
    mensaje += "IVA (19%): $" + ((datosCompra.total / IVA) * (IVA - 1)).toFixed(2) + "\n";
    mensaje += "━━━━━━━━━━━━━━━━━━━━━━━━\n";
    mensaje += "TOTAL A PAGAR: $" + datosCompra.total.toFixed(2) + "\n";
    mensaje += "━━━━━━━━━━━━━━━━━━━━━━━━\n\n";
    mensaje += "¡Gracias por comprar con los Reyes de la Tecnología!";

    alert(mensaje);
    console.log("LOG: Proceso finalizado. Total: $" + datosCompra.total.toFixed(2));
}

//Ejecución del simulador

console.log("Iniciando Simulador Toman_Tech...");
alert("Bienvenido al Simulador de compras de Toman_Tech.");

cargarProductos();

//Verifica si se ingresaron productos
if (nombresProductos.length > 0) {
    let datosCompra = calcularPresupuesto();
    mostrarTicketFinal(datosCompra);
} else {
    alert("No se ingresaron productos. El proceso ha finalizado.");
    console.log("LOG: No se ingresaron productos.");
}