// ========================================
// SIMULADOR DE TIENDA ONLINE
// CONSIGNAS: Variables, Constantes, Funciones, Ciclos, Condicionales y Arrays
// ========================================

// --- CONSTANTES - Valores que no cambian durante la ejecución ---
const DESCUENTO_BASICO = 0.05;  // 5% de descuento
const DESCUENTO_MEDIO = 0.10;   // 10% de descuento
const DESCUENTO_PREMIUM = 0.15; // 15% de descuento

const LIMITE_DESCUENTO_BASICO = 1000;
const LIMITE_DESCUENTO_MEDIO = 2000;

// --- ARRAYS DE PRODUCTOS - Catálogo de la tienda (arrays paralelos) ---
const productoNombres = ["Laptop", "Mouse", "Teclado", "Monitor", "Auriculares"];
const productoPrecios = [800, 25, 50, 300, 75];
const productoStock = [5, 20, 15, 8, 12];

// --- VARIABLES GLOBALES - Carrito de compras (arrays paralelos) ---
let carritoNombres = [];
let carritoPrecios = [];
let carritoCantidades = [];


// --- FUNCIÓN 1: MOSTRAR CATÁLOGO DE PRODUCTOS ---
function mostrarProductos() {
    console.log("=================================");
    console.log("📦 CATÁLOGO DE PRODUCTOS");
    console.log("=================================");
    
    let catalogo = "🛒 PRODUCTOS DISPONIBLES:\n\n";
    
    // CICLO FOR - Recorre todos los productos del catálogo
    for (let i = 0; i < productoNombres.length; i++) {
        let numero = i + 1;
        console.log(numero + ". " + productoNombres[i] + " - $" + productoPrecios[i] + " (Stock: " + productoStock[i] + ")");
        catalogo += numero + ". " + productoNombres[i] + " - $" + productoPrecios[i] + "\n";
        catalogo += "   Stock disponible: " + productoStock[i] + " unidades\n\n";
    }
    
    return catalogo;
}

// --- FUNCIÓN 2: AGREGAR PRODUCTO AL CARRITO ---
function agregarAlCarrito(numeroProducto, cantidad) {
    // Convertir número de producto (1-5) a índice del array (0-4)
    let indice = numeroProducto - 1;
    
    // CONDICIONAL - Validar que el producto existe
    if (indice < 0 || indice >= productoNombres.length) {
        console.log("❌ Error: Producto no encontrado");
        return false;
    }
    
    // CONDICIONAL - Validar stock disponible
    if (cantidad > productoStock[indice]) {
        console.log("❌ Error: Stock insuficiente. Solo hay " + productoStock[indice] + " unidades disponibles");
        alert("Lo sentimos, solo tenemos " + productoStock[indice] + " unidades de " + productoNombres[indice]);
        return false;
    }
    
    // CONDICIONAL - Validar cantidad positiva
    if (cantidad <= 0) {
        console.log("❌ Error: La cantidad debe ser mayor a 0");
        return false;
    }
    
    // Agregar producto al carrito usando arrays paralelos
    carritoNombres.push(productoNombres[indice]);
    carritoPrecios.push(productoPrecios[indice]);
    carritoCantidades.push(cantidad);
    
    let subtotal = productoPrecios[indice] * cantidad;
    console.log("✅ " + cantidad + " " + productoNombres[indice] + "(s) agregado(s) al carrito");
    console.log("   Subtotal: $" + subtotal);
    
    return true;
}

// --- FUNCIÓN 3: CALCULAR TOTAL Y APLICAR DESCUENTOS ---
function calcularTotal() {
    let total = 0;
    
    console.log("\n=================================");
    console.log("🛒 RESUMEN DEL CARRITO");
    console.log("=================================");
    
    // CICLO FOR - Recorre el carrito y suma todos los subtotales
    for (let i = 0; i < carritoNombres.length; i++) {
        let subtotal = carritoPrecios[i] * carritoCantidades[i];
        console.log(carritoCantidades[i] + "x " + carritoNombres[i] + " - $" + subtotal);
        total += subtotal;
    }
    
    console.log("---------------------------------");
    console.log("Subtotal: $" + total);
    
    // VARIABLES para el descuento
    let descuento = 0;
    let porcentajeDescuento = 0;
    
    // CONDICIONALES ANIDADOS (IF-ELSE IF-ELSE) - Aplica descuento según el monto
    if (total >= LIMITE_DESCUENTO_MEDIO) {
        // Descuento Premium: 15%
        porcentajeDescuento = DESCUENTO_PREMIUM * 100;
        descuento = total * DESCUENTO_PREMIUM;
        console.log("🎉 Descuento Premium (" + porcentajeDescuento + "%): -$" + descuento.toFixed(2));
    } else if (total >= LIMITE_DESCUENTO_BASICO) {
        // Descuento Medio: 10%
        porcentajeDescuento = DESCUENTO_MEDIO * 100;
        descuento = total * DESCUENTO_MEDIO;
        console.log("🎉 Descuento Medio (" + porcentajeDescuento + "%): -$" + descuento.toFixed(2));
    } else if (total > 0) {
        // Descuento Básico: 5%
        porcentajeDescuento = DESCUENTO_BASICO * 100;
        descuento = total * DESCUENTO_BASICO;
        console.log("🎉 Descuento Básico (" + porcentajeDescuento + "%): -$" + descuento.toFixed(2));
    }
    
    let totalFinal = total - descuento;
    console.log("---------------------------------");
    console.log("💰 TOTAL A PAGAR: $" + totalFinal.toFixed(2));
    console.log("=================================\n");
    
    // Devolver valores en un array simple
    return [total, descuento, porcentajeDescuento, totalFinal];
}

// --- FUNCIÓN 4: MOSTRAR CARRITO DETALLADO ---
function mostrarCarrito() {
    // CONDICIONAL - Verificar si el carrito está vacío
    if (carritoNombres.length === 0) {
        return "Tu carrito está vacío 😢";
    }
    
    let mensaje = "🛒 TU CARRITO DE COMPRAS:\n\n";
    
    // CICLO FOR - Recorre y muestra cada producto del carrito
    for (let i = 0; i < carritoNombres.length; i++) {
        let subtotal = carritoPrecios[i] * carritoCantidades[i];
        mensaje += "• " + carritoCantidades[i] + "x " + carritoNombres[i] + "\n";
        mensaje += "  Precio unitario: $" + carritoPrecios[i] + "\n";
        mensaje += "  Subtotal: $" + subtotal + "\n\n";
    }
    
    return mensaje;
}

// --- FUNCIÓN PRINCIPAL: INICIAR SIMULADOR ---
function iniciarSimulador() {
    console.clear(); // Limpiar consola
    console.log("🚀 Iniciando simulador de tienda...\n");
    
    // PROMPT - Solicita el nombre del usuario (entrada de datos)
    let nombreUsuario = prompt("¡Bienvenido a nuestra tienda! 🛒\n\n¿Cuál es tu nombre?");
    
    // CONDICIONAL - Valida que ingresó un nombre válido
    if (nombreUsuario === null || nombreUsuario.trim() === "") {
        alert("❌ Debes ingresar tu nombre para continuar");
        console.log("❌ Simulador cancelado: No se ingresó nombre");
        return;
    }
    
    console.log("👤 Cliente: " + nombreUsuario);
    alert("¡Hola " + nombreUsuario + "! 👋\n\nBienvenido a nuestra tienda online.\nVamos a ver los productos disponibles.");
    
    // Mostrar catálogo de productos
    let catalogo = mostrarProductos();
    alert(catalogo);
    
    // VARIABLE de control para el ciclo
    let seguirComprando = true;
    
    // CICLO WHILE - Permite agregar varios productos al carrito
    while (seguirComprando) {
        // PROMPT - Solicita el número del producto
        let numeroProductoStr = prompt("Ingresa el número del producto que deseas comprar:\n\n(O escribe 0 para finalizar)");
        
        // CONDICIONAL - Validar si el usuario canceló
        if (numeroProductoStr === null) {
            seguirComprando = false;
            break;
        }
        
        // Convertir texto a número
        let numeroProducto = parseInt(numeroProductoStr);
        
        // CONDICIONAL - Verificar si quiere salir
        if (numeroProducto === 0) {
            seguirComprando = false;
            break;
        }
        
        // CONDICIONAL - Validar entrada numérica válida
        if (isNaN(numeroProducto) || numeroProducto < 1 || numeroProducto > productoNombres.length) {
            alert("❌ Por favor ingresa un número de producto válido (1-" + productoNombres.length + ")");
            continue; // Vuelve al inicio del ciclo
        }
        
        // PROMPT - Solicita la cantidad
        let cantidadStr = prompt("¿Cuántas unidades deseas comprar?");
        
        // CONDICIONAL - Validar si canceló
        if (cantidadStr === null) {
            continue;
        }
        
        let cantidad = parseInt(cantidadStr);
        
        // CONDICIONAL - Validar cantidad
        if (isNaN(cantidad) || cantidad <= 0) {
            alert("❌ Por favor ingresa una cantidad válida");
            continue;
        }
        
        // Agregar producto al carrito
        let agregado = agregarAlCarrito(numeroProducto, cantidad);
        
        // CONDICIONAL - Mostrar mensaje según resultado
        if (agregado) {
            alert("✅ Producto agregado al carrito exitosamente!");
        }
        
        // CONFIRM - Pregunta si desea seguir comprando
        seguirComprando = confirm("¿Deseas agregar otro producto?");
    }
    
    // CONDICIONAL - Verificar si hay productos en el carrito
    if (carritoNombres.length === 0) {
        alert("No agregaste ningún producto al carrito 😢\n\n¡Vuelve pronto!");
        console.log("🛒 Carrito vacío - Fin del simulador");
        return;
    }
    
    // Mostrar resumen del carrito
    let resumenCarrito = mostrarCarrito();
    alert(resumenCarrito);
    
    // Calcular total con descuentos (retorna array: [subtotal, descuento, porcentaje, total])
    let totales = calcularTotal();
    
    // Extraer valores del array retornado
    let subtotal = totales[0];
    let descuento = totales[1];
    let porcentaje = totales[2];
    let totalFinal = totales[3];
    
    // Mensaje final con toda la información
    let mensajeFinal = "🎊 ¡GRACIAS POR TU COMPRA, " + nombreUsuario + "!\n\n";
    mensajeFinal += "━━━━━━━━━━━━━━━━━━━━━━\n";
    mensajeFinal += "Subtotal: $" + subtotal.toFixed(2) + "\n";
    
    // CONDICIONAL - Mostrar descuento si existe
    if (descuento > 0) {
        mensajeFinal += "Descuento (" + porcentaje + "%): -$" + descuento.toFixed(2) + "\n";
    }
    
    mensajeFinal += "━━━━━━━━━━━━━━━━━━━━━━\n";
    mensajeFinal += "💰 TOTAL A PAGAR: $" + totalFinal.toFixed(2) + "\n";
    mensajeFinal += "━━━━━━━━━━━━━━━━━━━━━━\n\n";
    mensajeFinal += "¡Que disfrutes tus productos! 🎁";
    
    alert(mensajeFinal);
    
    console.log("\n✅ Compra finalizada exitosamente para " + nombreUsuario);
    console.log("¡Gracias por usar nuestro simulador! 🎉");
    
    // Reiniciar carrito (vaciar arrays)
    carritoNombres = [];
    carritoPrecios = [];
    carritoCantidades = [];
}


// ========================================
// INICIO AUTOMÁTICO DEL SIMULADOR
// ========================================

console.log("═══════════════════════════════════════");
console.log("  🛒 SIMULADOR DE TIENDA ONLINE");
console.log("═══════════════════════════════════════");
console.log("🚀 Iniciando simulador automáticamente...");
console.log("═══════════════════════════════════════\n");

// Llamar directamente a la función para iniciar el simulador
iniciarSimulador();

