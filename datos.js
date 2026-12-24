const DATOS = {  psicologicos: [
    ["Razonamiento abstracto","Crea seis series de símbolos en texto. Pídeme deducir la regla y elegir el elemento siguiente."],
    ["Atención selectiva","Diseña cuatro listas de códigos de carga parecidos para detectar duplicados y transposiciones."],
    ["Decisiones bajo presión","Plantea tres situaciones de guardia con prioridades en conflicto. Pídeme ordenar acciones y explicar mis criterios."],
    ["Liderazgo","Simula una tarea de equipo con recursos limitados. Evalúa cómo reparto responsabilidades y escucho objeciones."],
    ["Estabilidad emocional","Simula una crítica inesperada. Pregunta qué siento, cómo haría una pausa y cómo respondería con respeto."],
    ["Entrevista vocacional","Entrevístame sobre mi motivación para elegir mi especialidad. Haz cinco preguntas con repreguntas sobre experiencias reales."],
    ["Memoria de trabajo","Dame secuencias cortas de letras y números para reordenar mentalmente. Aumenta la longitud poco a poco."],
    ["Orientación espacial","Crea giros de 45 y 90 grados con rumbos iniciales distintos. Pregunta por la orientación final."],
    ["Concentración sostenida","Prepara tres bloques de búsqueda de patrones en cuadrículas de letras. Compara mi precisión por bloque."],
    ["Comunicación clara","Dame mensajes ambiguos y pídeme reformularlos con una confirmación de lo entendido."],
    ["Integridad","Presenta dilemas sobre errores propios y presión de compañeros. Pídeme razonar con honestidad y responsabilidad."],
    ["Adaptación al cambio","Simula una planificación que cambia a mitad de la tarea. Evalúa cómo actualizo mis prioridades."],
    ["Gestión del tiempo","Dame siete tareas con plazos y dependencias para organizarlas en un turno ficticio."],
    ["Trabajo en equipo","Interpreta a un compañero con opiniones opuestas. Practiquemos cómo llegar a un acuerdo sin ignorar riesgos."],
    ["Control de impulsos","Crea una prueba textual donde deba responder solo si se cumplen dos reglas simultáneas."],
    ["Autoconocimiento","Pregúntame por fortalezas y aspectos por mejorar. Pide ejemplos verificables y una acción concreta."],
    ["Razonamiento lógico","Construye cinco silogismos relacionados con turnos y tripulaciones. Pregunta qué conclusiones son válidas."],
    ["Tolerancia a la frustración","Presenta un objetivo que no alcancé. Guíame para distinguir hechos, interpretaciones y próximos pasos."],
    ["Observación de detalles","Muéstrame dos manifiestos ficticios casi iguales para localizar diferencias de cantidades y códigos."],
    ["Escucha activa","Simula una conversación difícil. Pídeme resumir lo que la otra persona necesita antes de proponer una solución."],
    ["Motivación y disciplina","Explora qué haría para mantener mi rutina en una semana difícil con cinco preguntas situacionales."],
    ["Flexibilidad cognitiva","Dame elementos para clasificar primero por una propiedad y luego por otra sin previo aviso."],
    ["Manejo de incertidumbre","Plantea escenarios con información incompleta. Pídeme separar hechos de supuestos y formular preguntas útiles."],
    ["Entrevista personal","Simula una entrevista sobre convivencia a bordo, distancia familiar y aprendizaje de errores. Pide respuestas sinceras."]
  ],
  habitos: ["Madrugar y descansar bien","Hidratación","Alimentación equilibrada",
            "Presentación personal","Orden del espacio","Estudio sin distracciones"]
};

DATOS.psicologicos.push(
 ["Integridad","Presenta un dilema sobre ocultar un error del equipo. Pregunta cómo actuaría y por qué."],
 ["Valores marítimos","Simula un conflicto entre puntualidad y ayuda a un compañero en puerto. Evalúa mi responsabilidad."],
 ["Entrevista vocacional","Haz cinco preguntas sobre la especialidad que elegí, mis sacrificios y alternativas. Profundiza en cada respuesta."],
 ["Concentración sostenida","Crea tres rondas de búsqueda de patrones de letras con dificultad creciente."],
 ["Liderazgo compartido","Simula un relevo de responsable con dos tareas incompletas. Evalúa mi comunicación."]
);
const fuerzas=["Ejército","Armada","Fuerza Aérea"];
const forceIds=["ejercito","armada","fae"];
// La prioridad de cada escuela establece el orden inicial de las siete materias.
const horarioBase = [
  ["06:00",30],["06:40",30],["14:30",30],["15:10",30],
  ["16:00",30],["18:00",25],["18:35",25],["19:15",10]
];
const etapasIngreso = [
  "Registro en portal oficial","Validación de documentos","Pruebas académicas",
  "Pruebas físicas","Evaluación médica / Ficha médica",
  "Evaluación psicológica / Entrevista","Resultado final"
];
const estadosIngreso = ["Pendiente","En trámite","Aprobado","Observación"];
const documentosBase = [
  "Cédula vigente y copias en el formato solicitado",
  "Título de bachiller y acta de grado, o certificado de estar cursando si se admite",
  "Fotografías recientes con las medidas y el fondo indicados",
  "Comprobante de registro y formulario de postulación firmado",
  "Certificados médicos y carné de vacunas requeridos",
  "Certificados de antecedentes y declaraciones que señale el prospecto",
  "Carpeta identificada, separadores y copias digitales en el orden solicitado"
];
const documentosEscuela = {
  ESMIL:["Ficha de aspirante a cadete del Ejército","Constancia de inscripción en educación superior, si corresponde"],
  ESFORSE:["Formulario de aspirante a soldado de arma o servicio","Citación y documentos para la presentación en ESFORSE"],
  ESSUNA:["Ficha de guardiamarina y anexos de reclutamiento naval","Autorizaciones para las pruebas acuáticas que indique el prospecto"],
  ESMENA:["Solicitud de admisión a la especialidad elegida","Certificados de cursos modelo OMI cuando correspondan","Libreta de Embarco para la fase que la requiera","Certificado médico de gente de mar, según la fase"],
  ESGRUM:["Ficha de aspirante a grumete de arma","Convocatoria a evaluaciones acuáticas y de adaptación naval"],
  ESDEIM:["Registro para grumetes de Infantería de Marina","Comprobante de asignación de especialidad y sede de presentación"],
  ESMA:["Ficha de aspirante a cadete piloto o técnico","Formulario de evaluación aeromédica para vuelo, si aplica"],
  ETFA:["Ficha de aspirante a soldado técnico o infante aéreo","Soporte de la modalidad de bachillerato para la especialidad elegida"]
};
const preparacionMedica = [
  "Confirmar fecha, sede e instrucciones para la ficha médica",
  "Revisión odontológica","Agudeza visual y percepción de colores",
  "Audición y audiometría","Exámenes de laboratorio indicados",
  "Electrocardiograma si se solicita","Valoración de columna, articulaciones y movilidad",
  "Reunir informes y certificados solicitados por el equipo médico"
];
const revisionPorFuerza = [
  "Verificar los criterios de aptitud para marcha y carga",
  "Revisar los criterios de aptitud para actividades acuáticas y embarque",
  "Consultar los parámetros de aptitud para la especialidad aeronáutica"
];
const portales=["https://ejercitoecuatoriano.mil.ec/","https://reclutamiento.armada.mil.ec/preguntas-frecuentes","https://www.fae.mil.ec/"];
const materias=["Matemáticas","Física","Química","Lenguaje y Comunicación","Inglés","Razonamiento","Historia y Realidad Nacional"];
const temas=[
 "Aritmética y jerarquía de operaciones|Fracciones, porcentajes y regla de tres|Álgebra y factorización|Ecuaciones e inecuaciones|Sistemas de ecuaciones|Funciones lineales y cuadráticas|Funciones exponenciales y logarítmicas|Trigonometría e identidades|Geometría plana y del espacio|Geometría analítica|Matrices y determinantes|Sucesiones|Combinatoria|Probabilidad|Estadística descriptiva|Límites|Derivadas básicas",
 "Magnitudes, unidades y vectores|MRU y MRUV|Caída libre y tiro parabólico|Movimiento circular|Leyes de Newton|Estática y torque|Trabajo, energía y potencia|Cantidad de movimiento e impulso|Hidrostática y fluidos|Termodinámica básica|Electrostática|Circuitos y ley de Ohm|Magnetismo|Ondas y sonido",
 "Materia y propiedades|Estructura atómica|Configuración electrónica|Tabla periódica|Enlaces químicos|Nomenclatura de óxidos e hidróxidos|Ácidos y sales|Reacciones y balanceo|Estequiometría|Soluciones y molaridad|Gases ideales|pH|Química orgánica básica",
 "Comprensión lectora|Idea principal e inferencias|Ortografía y acentuación|Sintaxis y categorías gramaticales|Analogías verbales|Sinónimos y antónimos|Conectores lógicos|Tipos de texto",
 "Vocabulario esencial|Presente, pasado y futuro simple|Tiempos continuos y perfectos|Verbos modales|Condicionales|Voz pasiva|Preposiciones|Comparativos y superlativos|Lectura comprensiva",
 "Series numéricas|Series gráficas y abstracción|Matrices lógicas|Rotación espacial|Porcentajes y proporciones|Lógica proposicional|Relaciones verbales",
 "Geografía del Ecuador|Historia republicana|Civismo y Constitución|Símbolos patrios|Fuerzas Armadas del Ecuador|Cultura marítima y puertos nacionales"
].map(t=>t.split("|"));
const pruebas=["Carrera · 2 millas","Tiempo en 3000 m","Natación continua","Flexiones de pecho","Abdominales","Dominadas"];
const unidades=["m","s","m","rep.","rep.","rep."];
// Sustituye los PNG de 1 píxel en assets/logos/ por los oficiales, p. ej. esmena.png.
// Referencias históricas, sujetas a cambios por convocatoria:
// https://esmena.edu.ec/wp-content/uploads/2022/01/REQUISITOS-RECLUTAMIENTO-OFICIALES-MERCANTES-2022-1.pdf
// https://www.expreso.ec/servicios/guia-para-ingresar-las-escuelas-de-formacion-militar-del-ejercito-2026-273853.html
function ficha(id,f,t,nombre,perfil,lema,especial,prioridad,marcas){
 const mercante=id==="ESMENA";
 const rama=["tierra",t?"costa":"mar","aire"][f];
 const requisitos={
 "Ingreso":[
 mercante?"Referencia histórica de oficiales mercantes (2022) • mayores de 18 hasta 25 años, 0 meses. Verificar corte actual.":
 f===1?"Arma • mayoría de edad hasta 22 años, 0 meses y 0 días al ingreso.":"Referencia de planificación • desde 18 y antes de cumplir 22 al ingreso. Confirmar corte.",
 "Estatura referencial sin calzado • "+(id==="ESFORSE"?"163 cm para hombres. Confirmar los demás perfiles.":id==="ESMA"?"165 cm para hombres, 163 cm para mujeres pilotos y 160 cm para mujeres técnicas. Revisar máximos de vuelo.":"165 cm para hombres y 160 cm para mujeres.")+(mercante?" Referencia de 2022.":" Verificar prospecto y especialidad."),
 "Verificar nacionalidad y condiciones de residencia admitidas.",
 "Título de bachiller registrado y acta de grado. Revisar modalidad exigida.",
 "Cédula vigente, fotografías, ficha de inscripción y certificados solicitados.",
 "Revisar antecedentes, bajas previas e impedimentos legales según convocatoria.",especial],
 "Evaluaciones":["Examen académico y de aptitudes • priorizar "+prioridad.slice(0,3).map(i=>materias[i]).join(", "),
 "Evaluación psicológica y entrevista vocacional","Examen médico y odontológico","Verificar baremos de resistencia, fuerza y natación por grupo."],
 "Posibles impedimentos · valoración individual":[
 "Agudeza visual, percepción cromática y corrección óptica fuera del rango admitido.",
 "Pérdida auditiva en audiometría o alteraciones del equilibrio.",
 "Lesiones osteomusculares o limitaciones funcionales en columna y articulaciones.",
 "Enfermedades crónicas, respiratorias o cardiovasculares incompatibles con el servicio según dictamen médico.",
 "Revisar restricciones de tatuajes por ubicación, visibilidad y contenido.",
 ["Comprobar aptitud para marchas y carga en terreno irregular.","Confirmar aptitud para actividad acuática y embarque.",t?"Revisar audición para trabajo en hangares.":"Revisar evaluación aeromédica específica para vuelo."][f]]
 };
 return {id,f,categoria:t?"Tropa":"Oficial",nombre,perfil,lema,rama,prioridad,requisitos,
 photo:"assets/escuelas/"+id.toLowerCase()+".jpg",logo:"assets/logos/"+id.toLowerCase()+".png",url:mercante?"https://esmena.edu.ec/inicio/llamamiento-a-oficiales/":portales[f],
 metas:[3219,marcas[0],200,...marcas.slice(1)]};
}
const escuelas={
 ESMIL:ficha("ESMIL",0,0,"Escuela Superior Militar «Eloy Alfaro»","4 años · conducción de unidades terrestres y ciencias militares.","Lidera con el ejemplo.","Revisar inscripción universitaria y ruta de arma o servicio.",[0,5,1,6,3,4,2],[840,45,60,10]),
 ESFORSE:ficha("ESFORSE",0,1,"Escuela de Formación de Soldados «Vencedores del Cenepa»","2 años · formación técnica del soldado y trabajo en patrulla.","Constancia en cada paso.","Verificar cupos de arma y servicios y lugar de acuartelamiento.",[5,0,3,6,1,2,4],[870,42,55,9]),
 ESSUNA:ficha("ESSUNA",1,0,"Escuela Superior Naval «Cmdte. Rafael Morán Valverde»","4 años · guardiamarinas, mando y navegación naval.","El horizonte marca tu rumbo.","Consultar prospecto de guardiamarinas de arma y prácticas de embarque.",[1,0,4,5,6,2,3],[825,48,60,10]),
 ESMENA:ficha("ESMENA",1,0,"Escuela de la Marina Mercante Nacional","Formación civil de oficiales mercantes · teoría y embarque, planificar alrededor de 4 años y confirmar fases.","Mantén el rumbo.","Confirmar cursos modelo OMI, certificado médico de gente de mar y Libreta de Embarco para prácticas según fase.",[0,1,4,6,5,2,3],[900,45,60,10]),
 ESGRUM:ficha("ESGRUM",1,1,"Escuela de Grumetes «Contramaestre Juan Suárez»","2 años · maniobra, servicios de cubierta y especialidades navales.","Disciplina a bordo.","Consultar especialidades de grumetes y prueba de adaptación al agua.",[5,1,0,4,3,6,2],[860,45,56,9]),
 ESDEIM:ficha("ESDEIM",1,1,"Escuela de Infantería de Marina","Ruta de grumete · referencia de 2 años con formación anfibia. Confirmar fase en la escuela.","Firme en tierra y mar.","Verificar acceso por grumetes de Infantería de Marina y asignación de especialidad.",[5,0,6,1,3,4,2],[810,50,65,12]),
 ESMA:ficha("ESMA",2,0,"Escuela Superior Militar de Aviación «Cosme Rennella»","4 años · oficiales de aviación, vuelo y especialidades de tierra.","Eleva tu disciplina.","Confirmar medidas antropométricas y evaluación de aptitud de vuelo para pilotos.",[1,0,4,5,2,3,6],[830,46,60,10]),
 ETFA:ficha("ETFA",2,1,"Escuela Técnica de la Fuerza Aérea","2 años · soldados técnicos e infantes, mantenimiento y apoyo aéreo.","Precisión en cada tarea.","Revisar especialidades técnicas disponibles y perfil de bachillerato solicitado.",[1,5,0,2,4,3,6],[855,43,58,9])
};


