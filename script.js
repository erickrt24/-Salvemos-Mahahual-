// Esperamos a que todo el HTML esté completamente cargado para que no haya errores
document.addEventListener('DOMContentLoaded', function() {

    // --- 1. Base de Datos de Ideas (Contenido Extendido para el Modal) ---
    // Este objeto guarda la información detallada que aparecerá al hacer clic en cada tarjeta.
    // La 'data-idea-id' del HTML debe coincidir con los números de aquí.
    const ideasDetalladas = {
        1: {
            titulo: "Turismo masivo en arrecifes",
            badgetxt: "Ecosistemas",
            fecha: "Junio 2026",
            textoFull: `
                <p>Mahahual forma parte del Sistema Arrecifal Mesoamericano, el segundo más grande del mundo. El proyecto de Royal Caribbean para expandir el muelle y traer megacruceros presenta una amenaza crítica.</p>
                <p>Este aumento masivo de turistas y embarcaciones altera las corrientes marinas y la sedimentación. Cuando los corales reciben demasiada sedimentación, no pueden fotosintetizar y mueren, provocando el fenómeno conocido como blanqueamiento.</p>
                <ul>
                    <li>Deterioro físico directo por anclajes y hélices.</li>
                    <li>Aumento de la contaminación del agua por combustible y desechos.</li>
                    <li>Pérdida de biodiversidad vital para la pesca y el buceo local.</li>
                </ul>
                <p>Nuestra postura es clara: el desarrollo económico no debe poner en riesgo la existencia de este ecosistema irremplazable. Necesitamos estudios de impacto ambiental transparentes y objetivos.</p>
            `,
            imgSrc: "img/entrada1.jpg" // Imagen que aparecerá en el modal
        },
        2: {
            titulo: "Alternativas sustentables locales",
            badgetxt: "Comunidad",
            fecha: "Junio 2026",
            textoFull: `
                <p>Frente al modelo de turismo de megacruceros, Mahahual tiene el potencial de desarrollarse como un destino líder en ecoturismo y turismo regenerativo.</p>
                <p>Estas alternativas no solo protegen el medio ambiente, sino que distribuyen la riqueza de manera más equitativa entre los habitantes locales, guías de buceo y pequeños empresarios, en lugar de centralizarla en grandes corporaciones transnacionales.</p>
                <ul>
                    <li><strong>Buceo Responsable:</strong> Limitar el número de buzos y educar sobre la importancia de no tocar el coral.</li>
                    <li><strong>Ecoturismo Ciudadano:</strong> Fomentar cooperativas locales que ofrezcan recorridos de avistamiento de aves y vida marina.</li>
                    <li><strong>Economía Circular:</strong> Promover el uso de productos locales en restaurantes y hoteles para reducir la huella de carbono.</li>
                </ul>
                <p>Invertir en estas áreas asegura un futuro a largo plazo para Mahahual, manteniendo su esencia y atractivo natural.</p>
            `,
            imgSrc: "img/entrada2.jpg"
        },
        3: {
            titulo: "Peticiones digitales funcionales",
            badgetxt: "Acción Ciudadana",
            fecha: "Junio 2026",
            textoFull: `
                <p>Muchas personas se preguntan si firmar una petición en línea realmente tiene impacto. La respuesta es un rotundo sí, especialmente cuando se integra en una estrategia de defensa legal y mediática.</p>
                <p>En el caso de "Salvemos Mahahual", cada firma es una prueba tangible del rechazo masivo al proyecto destructivo. Esta presión civil es fundamental para:</p>
                <ul>
                    <li><strong>Visibilidad Mediática:</strong> Una petición con miles de firmas atrae la atención de medios nacionales e internacionales.</li>
                    <li><strong>Presión Política:</strong> Las autoridades locales y federales son más propensas a escuchar cuando ven una comunidad organizada y respaldada.</li>
                    <li><strong>Respaldo Jurídico:</strong> Las firmas pueden ser presentadas como pruebas de interés público en procesos de amparo o demandas ambientales.</li>
                </ul>
                <p>Firma la petición en change.org para que las voces de la comunidad de Mahahual sean escuchadas y podamos detener la destrucción del arrecife.</p>
            `,
            imgSrc: "img/entrada3.jpg"
        }
    };


    // --- 2. Interactividad General (Botones y Galería con Giros/Scale) ---
    const allButtons = document.querySelectorAll('.nav-btn, .peticion-btn');
    allButtons.forEach(btn => {
        btn.addEventListener('mouseenter', () => btn.style.transform = 'scale(1.2)');
        btn.addEventListener('mouseleave', () => btn.style.transform = 'scale(1)');
    });

    const galleryImages = document.querySelectorAll('.gallery-img');
    galleryImages.forEach(img => {
        img.addEventListener('mouseenter', () => img.style.transform = 'rotate(5deg) scale(1.05)');
        img.addEventListener('mouseleave', () => img.style.transform = 'rotate(0deg) scale(1)');
    });


    // --- 3. Funcionalidad del Modal General (Imagen Grande) ---
    const modal = document.getElementById("modal");
    const modalImg = document.getElementById("img-modal");
    const spanCloseModal = document.querySelector(".modal .close");

    galleryImages.forEach(img => {
        img.onclick = function() {
            modal.style.display = "block";
            modalImg.src = this.src;
        }
    });

    if (spanCloseModal) {
        spanCloseModal.onclick = () => modal.style.display = "none";
    }

    // --- 4. Funcionalidad del Modal de Detalles del Blog ---
    const blogModal = document.getElementById("blog-modal");
    const spanCloseBlogModal = document.querySelector(".blog-modal .close-modal");
    const blogCards = document.querySelectorAll('.blog-card');

    // Elementos dentro del modal del blog que actualizaremos dinámicamente
    const modalBadge = document.getElementById("modal-badge");
    const modalMainImg = document.getElementById("modal-img");
    const modalTitle = document.getElementById("modal-title");
    const modalDate = document.getElementById("modal-date");
    const modalText = document.getElementById("modal-text");

    // Función para abrir el modal y llenarlo con la información correcta
    function abrirModalBlog(id) {
        const info = ideasDetalladas[id]; // Buscamos la info en nuestra base de datos
        
        if (info) {
            modalBadge.textContent = info.badgetxt;
            modalBadge.className = `blog-badge modal-badge ${info.badgetxt.toLowerCase().replace(' ', '-')}`;
            modalMainImg.src = info.imgSrc;
            modalTitle.textContent = info.titulo;
            modalDate.textContent = info.fecha;
            modalText.innerHTML = info.textoFull; // Insertamos el HTML del texto largo

            blogModal.style.display = "block";
            document.body.style.overflow = "hidden"; // Desactivar scroll del fondo
        }
    }

    // Función para cerrar el modal
    function cerrarModalBlog() {
        blogModal.style.display = "none";
        document.body.style.overflow = "auto"; // Reactivar scroll del fondo
    }

    // Evento de clic en cada tarjeta del blog
    blogCards.forEach(card => {
        card.addEventListener('click', function() {
            const ideaId = this.getAttribute('data-idea-id'); // Obtenemos el ID de la tarjeta
            abrirModalBlog(ideaId);
        });
    });

    // Cerrar modal al hacer clic en la 'x'
    if (spanCloseBlogModal) {
        spanCloseBlogModal.onclick = cerrarModalBlog;
    }

    // Cerrar modal al hacer clic fuera del contenido
    window.addEventListener('click', function(event) {
        if (event.target == blogModal) {
            cerrarModalBlog();
        }
        if (event.target == modal) {
            modal.style.display = "none";
        }
    });


    // --- 5. Inicialización de la Gráfica con Chart.js ---
    const ctxAmbiente = document.getElementById('graficaAmbiente');
    if (ctxAmbiente) {
        const graficaAmbiente = new Chart(ctxAmbiente.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Muy Interesados', 'Interesados', 'Poco Interesados', 'Sin Interés'],
                datasets: [{
                    label: '% de la población mexicana',
                    data: [42, 35, 18, 5],
                    backgroundColor: ['#004d40', '#2196F3', '#FFC107', '#d32f2f'],
                    borderColor: ['#00332c', '#1976D2', '#FFA000', '#B71C1C'],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: function(value) { return value + "%"; }
                        }
                    }
                },
                plugins: {
                    legend: { display: false }
                }
            }
        });
    }
});