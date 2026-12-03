const bancoCrudo = {
  tecnologia: "Developer:Desarrollador|Keyboard:Teclado|Database:Base de datos|Server:Servidor|Code:Código|Software:Software|Hardware:Equipo físico|Network:Red|Screen:Pantalla|Mouse:Ratón|Password:Contraseña|Browser:Navegador|Download:Descargar|Upload:Subir archivo|Cloud:Nube|Algorithm:Algoritmo|Variable:Variable|Function:Función|Array:Arreglo|Object:Objeto|Loop:Bucle|Error:Error|Bug:Fallo de código|Update:Actualizar|Security:Seguridad|File:Archivo|Folder:Carpeta|Link:Enlace|Website:Sitio web|Device:Dispositivo|Memory:Memoria|Storage:Almacenamiento|Processor:Procesador|Battery:Batería|Wireless:Inalámbrico|Cable:Cable|Router:Enrutador|Backup:Copia de seguridad|Framework:Marco de trabajo|Library:Librería|Interface:Interfaz|Request:Petición|Response:Respuesta|Endpoint:Ruta API|Token:Ficha de acceso|User:Usuario|Account:Cuenta|Settings:Configuración|Feature:Característica|System:Sistema",
  verbos: "To be:Ser o Estar|To have:Tener|To do:Hacer|To say:Decir|To go:Ir|To get:Obtener|To make:Crear|To know:Saber o Conocer|To think:Pensar|To take:Tomar|To see:Ver|To come:Venir|To want:Querer|To look:Mirar|To use:Usar|To find:Encontrar|To give:Dar|To tell:Contar|To work:Trabajar|To call:Llamar|To try:Intentar|To ask:Preguntar|To need:Necesitar|To feel:Sentir|To become:Convertirse|To leave:Salir o Dejar|To put:Poner|To mean:Significar|To keep:Mantener|To let:Permitir|To begin:Comenzar|To seem:Parecer|To help:Ayudar|To talk:Hablar|To turn:Girar|To start:Iniciar|To show:Mostrar|To hear:Oír|To play:Jugar|To run:Correr o Ejecutar|To move:Mover|To live:Vivir|To believe:Creer|To bring:Traer|To happen:Suceder|To write:Escribir|To provide:Proveer|To sit:Sentarse|To stand:Estar de pie|To learn:Aprender",
  cotidiano: "House:Casa|Kitchen:Cocina|Bedroom:Dormitorio|Bathroom:Baño|Window:Ventana|Door:Puerta|Table:Mesa|Chair:Silla|Bed:Cama|Mirror:Espejo|Water:Agua|Food:Comida|Bread:Pan|Coffee:Café|Milk:Leche|Breakfast:Desayuno|Lunch:Almuerzo|Dinner:Cena|Fruit:Fruta|Apple:Manzana|Family:Familia|Mother:Madre|Father:Padre|Brother:Hermano|Sister:Hermana|Friend:Amigo|Child:Niño o Hijo|Morning:Mañana|Afternoon:Tarde|Night:Noche|Today:Hoy|Tomorrow:Mañana (día)|Yesterday:Ayer|Week:Semana|Month:Mes|Year:Año|Time:Tiempo|Clock:Reloj|Money:Dinero|Clothes:Ropa|Shoes:Zapatos|Shirt:Camisa|Book:Libro|Pen:Bolígrafo|Phone:Teléfono|Key:Llave|Bag:Mochila|Street:Calle|City:Ciudad|Weather:Clima",
  trabajo: "Job:Empleo|Company:Empresa|Office:Oficina|Manager:Gerente|Team:Equipo|Meeting:Reunión|Project:Proyecto|Deadline:Fecha límite|Goal:Meta|Task:Tarea|Schedule:Horario|Salary:Salario|Contract:Contrato|Resume:Hoja de vida|Interview:Entrevista|Client:Cliente|Customer:Consumidor|Product:Producto|Service:Servicio|Market:Mercado|Price:Precio|Cost:Costo|Budget:Presupuesto|Profit:Ganancia|Invoice:Factura|Payment:Pago|Bank:Banco|Business:Negocio|Industry:Industria|Factory:Fábrica|Tool:Herramienta|Machine:Máquina|Safety:Seguridad|Quality:Calidad|Maintenance:Mantenimiento|Report:Informe|Email:Correo|Message:Mensaje|Skill:Habilidad|Experience:Experiencia|Training:Capacitación|Success:Éxito|Failure:Fracaso|Solution:Solución|Problem:Problema|Decision:Decisión|Strategy:Estrategia|Partner:Socio|Leader:Líder|Career:Carrera",
  adjetivos: "Good:Bueno|Bad:Malo|New:Nuevo|Old:Viejo|Big:Grande|Small:Pequeño|Long:Largo|Short:Corto|High:Alto|Low:Bajo|Fast:Rápido|Slow:Lento|Easy:Fácil|Hard:Difícil|Simple:Simple|Complex:Complejo|Clean:Limpio|Dirty:Sucio|Hot:Caliente|Cold:Frío|Warm:Tibio|Cool:Fresco|Happy:Feliz|Sad:Triste|Angry:Enojado|Tired:Cansado|Ready:Listo|Busy:Ocupado|Free:Libre|Strong:Fuerte|Weak:Débil|Heavy:Pesado|Light:Ligero|Dark:Oscuro|Bright:Brillante|Beautiful:Hermoso|Ugly:Feo|Rich:Rico|Poor:Pobre|Cheap:Barato|Expensive:Caro|Safe:Seguro|Dangerous:Peligroso|Important:Importante|Useful:Útil|Different:Diferente|Same:Igual|True:Verdadero|False:Falso|Possible:Posible",
  viajes: "Travel:Viajar|Trip:Viaje|Airport:Aeropuerto|Airplane:Avión|Flight:Vuelo|Ticket:Tiquete|Passport:Pasaporte|Luggage:Equipaje|Suitcase:Maleta|Hotel:Hotel|Room:Habitación|Reservation:Reserva|Map:Mapa|Direction:Dirección|Country:País|World:Mundo|Beach:Playa|Mountain:Montaña|River:Río|Lake:Lago|Sea:Mar|Forest:Bosque|Island:Isla|Park:Parque|Bridge:Puente|Station:Estación|Train:Tren|Bus:Autobús|Car:Carro|Bicycle:Bicicleta|Motorcycle:Motocicleta|Road:Carretera|Traffic:Tráfico|Turn left:Girar izquierda|Turn right:Girar derecha|Straight:Derecho|North:Norte|South:Sur|East:Este|West:Oeste|Restaurant:Restaurante|Store:Tienda|Hospital:Hospital|School:Escuela|University:Universidad|Church:Iglesia|Museum:Museo|Bank:Banco|Pharmacy:Farmacia|Tourist:Turista"
};

const vocabulario = [];
for (const [categoria, cadena] of Object.entries(bancoCrudo)) {
  cadena.split('|').forEach(par => {
    const [ingles, espanol] = par.split(':');
    vocabulario.push({
      ingles,
      espanol,
      categoria,
      ejemplo: `Practice using "${ingles}" in your daily English.`
    });
  });
}

let palabrasFiltradas = [...vocabulario];
let indiceActual = 0;

// 2. FUNCIÓN DE VOZ REFORZADA
function pronunciarPalabra(texto) {
  if (!('speechSynthesis' in window)) {
    alert('Tu navegador no soporta audio de voz.');
    return;
  }
  window.speechSynthesis.cancel();
  const voz = new SpeechSynthesisUtterance(texto);
  voz.lang = 'en-US';
  voz.rate = 0.9;
  voz.volume = 1;
  
  const vocesDisponibles = window.speechSynthesis.getVoices();
  const vozIngles = vocesDisponibles.find(v => v.lang.includes('en'));
  if (vozIngles) voz.voice = vozIngles;

  window.speechSynthesis.speak(voz);
}

// 3. ACTUALIZAR TARJETA
function mostrarTarjeta() {
  const elContador = document.getElementById('contador');
  const elTema = document.getElementById('etiqueta-tema');
  const elIngles = document.getElementById('palabra-ingles');
  const elEspanol = document.getElementById('palabra-espanol');
  const elEjemplo = document.getElementById('ejemplo');
  const cajaTraduccion = document.getElementById('traduccion-caja');

  if (palabrasFiltradas.length === 0) {
    elContador.textContent = '0 resultados';
    elIngles.textContent = 'No encontrada';
    elEspanol.textContent = 'Prueba otra búsqueda';
    cajaTraduccion.classList.remove('oculto');
    return;
  }

  const actual = palabrasFiltradas[indiceActual];
  elContador.textContent = `Palabra ${indiceActual + 1} de ${palabrasFiltradas.length}`;
  elTema.textContent = actual.categoria.toUpperCase();
  elIngles.textContent = actual.ingles;
  elEspanol.textContent = actual.espanol;
  elEjemplo.textContent = actual.ejemplo;
  cajaTraduccion.classList.add('oculto');
}

// 4. EVENTOS DE BOTONES Y FILTROS
document.getElementById('tarjeta').onclick = () => {
  document.getElementById('traduccion-caja').classList.toggle('oculto');
};

document.getElementById('btn-voltear').onclick = () => {
  document.getElementById('traduccion-caja').classList.toggle('oculto');
};

document.getElementById('btn-audio').onclick = () => {
  if (palabrasFiltradas.length > 0) {
    pronunciarPalabra(palabrasFiltradas[indiceActual].ingles);
  }
};

document.getElementById('btn-siguiente').onclick = () => {
  if (palabrasFiltradas.length > 0) {
    indiceActual = (indiceActual + 1) % palabrasFiltradas.length;
    mostrarTarjeta();
  }
};

document.getElementById('btn-anterior').onclick = () => {
  if (palabrasFiltradas.length > 0) {
    indiceActual = (indiceActual - 1 + palabrasFiltradas.length) % palabrasFiltradas.length;
    mostrarTarjeta();
  }
};

function aplicarFiltros() {
  const cat = document.getElementById('categoria').value;
  const texto = document.getElementById('buscador').value.toLowerCase().trim();

  palabrasFiltradas = vocabulario.filter(p => {
    const coincideCat = cat === 'todas' || p.categoria === cat;
    const coincideTexto = p.ingles.toLowerCase().includes(texto) || p.espanol.toLowerCase().includes(texto);
    return coincideCat && coincideTexto;
  });

  indiceActual = 0;
  mostrarTarjeta();
}

document.getElementById('categoria').onchange = aplicarFiltros;
document.getElementById('buscador').oninput = aplicarFiltros;

// 5. MINI QUIZ
function generarQuiz() {
  const correcta = vocabulario[Math.floor(Math.random() * vocabulario.length)];
  document.getElementById('quiz-palabra').textContent = correcta.ingles;
  const feedback = document.getElementById('quiz-feedback');
  feedback.textContent = '';

  const incorrectas = vocabulario
    .filter(p => p.espanol !== correcta.espanol)
    .sort(() => Math.random() - 0.5)
    .slice(0, 2);

  const opciones = [correcta, ...incorrectas].sort(() => Math.random() - 0.5);
  const contenedor = document.getElementById('quiz-opciones');
  contenedor.innerHTML = '';

  opciones.forEach(opcion => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-opcion';
    btn.textContent = opcion.espanol;
    btn.onclick = () => {
      if (opcion.espanol === correcta.espanol) {
        feedback.style.color = '#16a34a';
        feedback.textContent = '✅ ¡Correcto!';
        pronunciarPalabra(correcta.ingles);
        setTimeout(generarQuiz, 1300);
      } else {
        feedback.style.color = '#dc2626';
        feedback.textContent = '❌ Intenta de nuevo.';
      }
    };
    contenedor.appendChild(btn);
  });
}

// Iniciar aplicación
mostrarTarjeta();
generarQuiz();
