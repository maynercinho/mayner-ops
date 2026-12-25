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
const ingresoMilitar="https://www.defensa.gob.ec/ingreso-a-escuelas-militares/";
const portales=[ingresoMilitar,ingresoMilitar,"https://www.fae.mil.ec/reclutamiento-fae/"];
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
const pruebas=["Carrera · 3,219 m","Tiempo en 3,000 m","Natación · 200 m","Flexiones de pecho","Abdominales","Dominadas"];
const unidades=["m","s","m","rep.","rep.","rep."];
function ficha(id,f,t,nombre,perfil,lema,especial,prioridad,marcas){
 const mercante=id==="ESMENA";
 const rama=["tierra",t?"costa":"mar","aire"][f];
 const requisitos={
 "Ingreso":[
 "Consultar la edad admitida y la fecha de corte en el prospecto de esta promoción.",
 "Confirmar los criterios antropométricos vigentes por modalidad y grupo.",
 "Verificar nacionalidad y condiciones de residencia admitidas.",
 "Título de bachiller registrado y acta de grado. Revisar modalidad exigida.",
 "Cédula vigente, fotografías, ficha de inscripción y certificados solicitados.",
 "Revisar antecedentes, bajas previas e impedimentos legales según convocatoria.",especial],
 "Evaluaciones":["Examen académico y de aptitudes • plan sugerido de "+prioridad.slice(0,3).map(i=>materias[i]).join(", "),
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
 photo:"assets/escuelas/"+id.toLowerCase()+".jpg",logo:"assets/logos/"+id.toLowerCase()+".png",url:mercante?"https://www.dirnea.org/resoluciones":portales[f],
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


const prioridades=["Todas","Alta","Media","Baja"];
DATOS.dayD=["Cédula original vigente","Certificados vigentes","Ropa deportiva reglamentaria","Agua","Documentos impresos en orden","Ruta y hora de llegada confirmadas"];
DATOS.faq=[
 ["¿Cómo preparo dos intentos en una escuela?","En Escuelas / Mis progresos, añade otro progreso y ponle una etiqueta. Cada intento tiene su propio horario, historial y fecha objetivo. Abrir uno cambia toda la vista. Solo el nombre de tu cuenta es común."],
 ["¿Qué significan los porcentajes?","Hoy muestra las tareas del día. Mis progresos promedia el avance de las seis metas físicas, temas estudiados, lección de hoy y hábitos de hoy de cada intento. Las metas personales no certifican admisión."],
 ["¿Qué mantiene mi racha?","Suma una fecha con la lección psicológica, el quiz mixto o una marca física. Los descansos del plan semanal permiten mantener la racha sin sumar días ficticios."],
 ["¿Cuándo vuelvo a estudiar?","Completa un tema para programar repasos a 3, 7 y 14 días desde cada sesión anterior. Usa Estudiar un tema extra para buscar Cálculo o filtrar por prioridad. Los bloques se reajustan en Ajustar horario."],
 ["¿Cómo practico sin salir de la app?","En Académico, inicia el quiz corto o repasa fallos. Elige una respuesta para ver la explicación. Un acierto al repasar retira el fallo. Para importar usa la plantilla JSON, con respuesta numerada desde 0. No pegues datos personales."],
 ["¿Cómo uso el Pomodoro?","Elige 25/5 o 50/10. Se cuenta la sesión al completar la fase de estudio. Mantén el diálogo abierto durante el descanso. Cerrar cancela el temporizador."],
 ["¿Cómo registro mis carreras?","Registra la distancia en metros o tu tiempo en 3 000 m con formato mm:ss. Importa un GPX con puntos de recorrido o usa GPS en HTTPS. Solo se guarda el resumen. Un recorrido parcial no es una prueba de 3 000 m."],
 ["¿Qué mide Atención?","Durante un minuto pulsa el símbolo distinto. Cada acierto suma uno y cada error resta uno. Es práctica personal, sin valor diagnóstico."],
 ["¿Son oficiales los requisitos?","Consulta el origen y la edición en Requisitos → Documentos y Seguimiento. Una guía o un prospecto histórico no reemplaza la convocatoria actual. Evita escribir diagnósticos o identificadores sensibles."],
 ["¿Cómo evito perder datos?","Espera Guardado automático antes de cambiar de equipo. Exporta un respaldo privado en Cuenta. Si hay conflicto, descarga primero tu copia y elige qué versión conservar. La caché del navegador no está cifrada. Usa navegación privada en equipos compartidos."],
 ["¿Puedo instalar MaynerOps?","Usa Instalar aplicación o Añadir a inicio en el menú del navegador. La autenticación y la sincronización requieren red. El resumen se genera en tu dispositivo."],
 ["Atajos de teclado","Pulsa 1 a 7 para navegar en orden, ? para Ayuda y Esc para cerrar un diálogo. Los atajos no se aplican mientras escribes."]
];
const calculo=[
 [15,"Límites y continuidad","Límites algebraicos y factorización|Indeterminación 0/0|Límites trigonométricos en radianes|Límites al infinito|Continuidad lateral y puntual"],
 [16,"Derivadas","Pendiente y velocidad instantánea|Potencia, producto, cociente y cadena|Trigonométricas, exponenciales y logarítmicas|Derivación implícita|Orden superior"],
 [17,"Funciones reales y modelado","Dominio y rango|Monotonía|Composición e inversa|Exponenciales y logarítmicas"],
 [18,"Aplicaciones de la derivada","Rectas tangente y normal|Crecimiento y decrecimiento|Máximos y mínimos|Concavidad|Optimización básica"],
 [19,"Integrales introductorias","Antiderivada e integral indefinida|Sustitución simple|Integral definida|Área bajo la curva"]
];
// Una fila por materia, en el orden estable de los identificadores históricos.
const detalles=[
 "Signos y paréntesis;Potencias y raíces|Razones;Variación porcentual|Productos notables;Factor común|Intervalos;Ecuación cuadrática|Reducción;Sustitución|Pendiente;Vértice y ceros|Propiedades de logaritmos;Crecimiento|Razones en triángulos;Identidades y radianes|Semejanza;Áreas y volúmenes|Rectas;Distancia entre puntos|Operaciones;Determinante 2×2|Progresiones aritméticas;Geométricas|Permutaciones;Combinaciones|Espacio muestral;Eventos independientes|Media y mediana;Dispersión",
 "Conversión al SI;Componentes|Gráficas posición-tiempo;Aceleración|Tiempo de vuelo;Alcance|Frecuencia;Aceleración centrípeta|Fricción;Diagramas de fuerzas|Momentos;Equilibrio|Conservación;Rendimiento|Colisiones;Impulso de una fuerza|Pascal;Empuje|Calor específico;Primera ley|Cargas;Ley de Coulomb|Serie y paralelo;Resistencia|Campo;Fuerza magnética|Frecuencia;Longitud de onda",
 "Mezclas;Densidad|Isótopos;Número atómico|Orbitales;Valencia|Grupos;Electronegatividad|Iónico;Covalente|Estados de oxidación;Sistema Stock|Neutralización;Nomenclatura|Conservación de masa;Coeficientes|Moles;Reactivo limitante|Dilución;Concentración|Presión y volumen;Temperatura absoluta|Acidez;Logaritmos|Hidrocarburos;Grupos funcionales",
 "Propósito;Evidencia textual|Tesis;Conclusión implícita|Hiato;Tilde diacrítica|Sujeto;Concordancia|Parte y todo;Causa y efecto|Contexto;Polisemia|Contraste;Consecuencia|Narrativo;Argumentativo",
 "Daily routines;Numbers|Auxiliaries;Irregular verbs|Present perfect;Past continuous|Ability;Obligation|Zero and first;Second conditional|Agent;Past participle|Time;Place|Short adjectives;Irregular forms|Skimming;Scanning",
 "Diferencias;Series alternas|Patrones cíclicos;Simetría|Filas;Columnas|Giros;Vistas|Escalas;Proporción inversa|Negación;Implicación|Analogías;Exclusión semántica",
 "Regiones;Hidrografía|1830;Revolución Liberal|Derechos;Funciones del Estado|Bandera;Escudo|Misión constitucional;Ramas|Puertos;Regiones costeras"
].map(row=>row.split("|").map(x=>x.split(";")));
const enfoque={
 ESMIL:["Topografía y desplazamiento","Escala cartográfica|Componentes y pendiente","Terrain and maps","Directions|Elevation"],
 ESFORSE:["Distancias en terreno","Pasos y metros|Tiempo de marcha","Field instructions","Time|Directions"],
 ESSUNA:["Estabilidad y navegación","Vector velocidad relativa|Centro de empuje","Navigation","Bearing|Port and starboard"],
 ESMENA:["Carga y flotación","Desplazamiento de volumen|Densidad y calado","Merchant shipping","Cargo|Bridge and deck"],
 ESGRUM:["Maniobra y fuerza","Poleas|Tensión en cabos","Deck safety","Rope|Life jacket"],
 ESDEIM:["Movimiento en medios distintos","Rapidez media|Resistencia del agua","Coastal geography","Shore|Tide"],
 ESMA:["Aerodinámica introductoria","Presión dinámica|Sustentación y resistencia","Flight instruments","Heading|Altitude and airspeed"],
 ETFA:["Mantenimiento eléctrico","Multímetro|Potencia de un circuito","Technical instructions","Voltage|Tools and warnings"]
};
// Aplicaciones didácticas propias. El perfil orienta los ejemplos, sin atribuir
// estos ejercicios al examen ni trasladar un baremo de una fuerza a otra.
const rutasEstudio={
 ESMIL:[
  [0,"Trigonometría en levantamientos","Ángulos de elevación|Ley de senos y cosenos|Distancia horizontal e inclinada"],
  [6,"Organización territorial del Ecuador","Provincias y capitales|Relieve interandino|Fronteras terrestres"],
  [3,"Lectura de textos históricos","Fuente primaria y secundaria|Orden cronológico|Hechos y opiniones"],
  [1,"Equilibrio de estructuras","Diagramas de fuerzas|Momentos en dos dimensiones|Centro de masa"]
 ],
 ESFORSE:[
  [5,"Razonamiento numérico con horarios","Reloj de 24 horas|Patrones de turnos|Duración acumulada"],
  [0,"Escalas y medidas","Conversión de unidades|Escalas gráficas|Distancia real"],
  [3,"Comprensión de instrucciones","Secuencia de pasos|Verbos en imperativo|Restricciones y excepciones"]
 ],
 ESSUNA:[
  [0,"Trigonometría para navegación","Rumbos y azimut|Proyecciones|Triángulos oblicuángulos"],
  [1,"Movimiento de una nave en corriente","Suma de vectores|Velocidad respecto a tierra|Tiempo de travesía"],
  [6,"Geografía marítima del Ecuador","Litoral continental|Región Insular|Ubicación de puertos"],
  [4,"Weather and navigation reports","Wind directions|Visibility|Forecast expressions"]
 ],
 ESMENA:[
  [0,"Matemática de transporte marítimo","Escalas de cartas|Conversión de nudos|Estimación de llegada"],
  [2,"Propiedades de líquidos","Densidad relativa|Salinidad|Corrosión y oxidación"],
  [3,"Lectura de documentación marítima","Abreviaturas|Unidades y fechas|Comparación de formularios"],
  [4,"Shipboard communication","Watchkeeping|Requests and confirmations|Emergency vocabulary"]
 ],
 ESGRUM:[
  [0,"Proporciones a bordo","Distribución de carga|Conversión de millas náuticas|Lectura de escalas"],
  [5,"Razonamiento abstracto espacial","Vistas de un sólido|Simetría axial|Rotación de referencias"],
  [4,"Parts of a ship","Bow and stern|Deck levels|Position prepositions"]
 ],
 ESDEIM:[
  [5,"Orientación en un plano costero","Puntos cardinales|Coordenadas de una cuadrícula|Giros encadenados"],
  [6,"Realidad de la Costa ecuatoriana","Provincias costeras|Estuarios|Ecosistemas de manglar"],
  [0,"Razones en recorridos mixtos","Cálculo por tramos|Tiempo total|Distancia en escala"]
 ],
 ESMA:[
  [0,"Trigonometría del vuelo","Ángulo de ascenso|Distancia horizontal|Componentes del viento"],
  [1,"Movimiento y energía en vuelo","Trabajo de una fuerza variable|Energía potencial|Presión y velocidad de flujo"],
  [4,"Aviation weather","Clouds and visibility|Altitude restrictions|Reading forecasts"],
  [5,"Orientación tridimensional","Ejes de giro|Vistas ortogonales|Rotación mental"]
 ],
 ETFA:[
  [1,"Electricidad aplicada","Fusibles y continuidad|Resistencias equivalentes|Potencia nominal"],
  [2,"Materiales y mantenimiento","Aleaciones|Oxidación|Propiedades de aislantes"],
  [5,"Razonamiento mecánico","Relación de engranajes|Sentido de giro|Patrones en diagramas"]
 ]
};
function syllabus(s,specialty){
  const officer=s.categoria==="Oficial";
  const [tech,parts,english,words]=enfoque[s.id];
  const machines=specialty==="Máquinas";
  const sourceRef=s.id==="ESMIL"?"Prospecto ESMIL 2025, p. 18 · materias, sin desglose de temas":
    s.id==="ESMENA"?"Perfil de formación · DIRNEA 026/18, art. 12. Examen por confirmar":
    s.f===2?"Perfil institucional FAE · "+s.id+". Examen por confirmar":
    s.id==="ESFORSE"?"Proceso de selección de soldados 2024–2026 · contenidos por confirmar":
    s.id+" · práctica por perfil. Sin temario de admisión verificado";
  const make=(id,m,title,subtopics,priority)=>({id,m,subject:materias[m],title,subtopics,
    priority:priority||prioridades[1+Math.floor(s.prioridad.indexOf(m)/3)],sourceRef,
    sourceStatus:"referencial_basado_en_convocatoria"});
  const list=detalles.flatMap((row,m)=>row.map((parts,i)=>make(m+"-"+i,m,temas[m][i],parts)));
  const oldTech=machines?"Motores":["Vectores","Flotación","Sustentación"][s.f];
  list.unshift(make("fis-"+oldTech,1,machines?"Motores y ciclos térmicos":tech,
    (machines?"Ciclo diésel|Transferencia de calor|Rendimiento":parts).split("|"),"Alta"),
    make("eng-"+s.f,4,english,words.split("|"),officer?"Alta":"Media"));
  if(officer)list.push(make("model",0,"Modelado técnico · "+tech,["Ajuste de funciones","Análisis dimensional","Error relativo"]),
    make("reading",4,"Technical reading · "+english,["Passive instructions","Conditional warnings","Inference from charts"]));
  const blocks=calculo.map(([i,title,details])=>make("0-"+i,0,"Cálculo · "+title,details.split("|"),officer?"Media":"Baja"));
  blocks.unshift(...blocks.splice(2,1));
  list.splice(officer?10:17,0,...blocks);
  const route=rutasEstudio[s.id].map(([m,title,details],i)=>
    make("ruta-"+s.id.toLowerCase()+"-"+i,m,title,details.split("|"),"Alta"));
  if(machines)route[0]=make("maq-0",0,"Cálculos de máquinas",["Relación de transmisión","Revoluciones por minuto","Consumo por hora"],"Alta");
  // Las materias de apoyo se conservan para no perder repasos de versiones anteriores.
  for(const topic of list){
    if(s.id==="ESMIL"&&[2,5].includes(topic.m))topic.priority="Baja";
    if(!officer&&["0-10","0-12","1-12","2-12","4-5"].includes(topic.id))topic.priority="Baja";
  }
  return [...route,...list];
}
// Preguntas originales de práctica. La primera alternativa del catálogo es correcta.
// El runner baraja las opciones antes de presentarlas.
const bancoBase=Object.entries({
 "Cálculo":[
 ["Dominio real de √(x−2)","[2,∞)","(2,∞)","ℝ","(−∞,2]","El radicando x−2 debe ser mayor o igual que cero."],
 ["Si f(x)=2x y g(x)=x+3, ¿cuánto vale f(g(1))?","8","5","6","2","Primero g(1)=4, luego f(4)=8."],
 ["Límite de (x²−1)/(x−1) cuando x tiende a 1","2","1","0","No existe","Para x distinto de 1 se simplifica a x+1."],
 ["Límite de sen(x)/x en cero, en radianes","1","0","π","∞","Es el límite fundamental del seno, obtenido por el teorema del encaje."],
 ["Derivada de (3x+1)²","6(3x+1)","2(3x+1)","6x","3","La regla de la cadena multiplica por la derivada interna 3."],
 ["Derivada de x·sen(x)","sen(x)+x·cos(x)","cos(x)","x·cos(x)","−x·sen(x)","Producto: deriva cada factor por separado y suma."],
 ["Mínimo de x²−4x+5 en ℝ","1","2","−4","5","Se escribe (x−2)²+1. El cuadrado se anula en 2."],
 ["Integral de 2x entre 0 y 3","9","6","3","18","Una primitiva es x². Al evaluar resulta 9−0."]
 ],
 "Matemáticas":[
 ["¿Cuánto es 15 % de 240?","36","24","32","48","Multiplica 240 por 0,15."],
 ["Si 3x−2=10, x vale…","4","3","6","8","Suma 2 y divide por 3."],
 ["Hipotenusa con catetos 5 y 12","13","17","14","15","Por Pitágoras, √(25+144)=13."],
 ["sen(30°)","1/2","1","√3/2","0","El cateto opuesto mide la mitad de la hipotenusa."],
 ["Mediana de 7, 1, 4, 2, 9","4","2","7","5","Ordena 1, 2, 4, 7, 9 y toma el centro."],
 ["log₂(32)","5","16","4","8","Dos elevado a cinco es 32."]
 ],
 "Física":[
 ["Rapidez media al recorrer 300 m en 60 s","5 m/s","18 m/s","6 m/s","0,2 m/s","Divide distancia por tiempo."],
 ["Fuerza neta para acelerar 4 kg a 3 m/s²","12 N","7 N","1 N","4 N","F=ma, por tanto 4×3=12."],
 ["Energía cinética de 2 kg a 5 m/s","25 J","10 J","50 J","5 J","La energía cinética es mv²/2."],
 ["Corriente a través de 4 Ω con 12 V","3 A","48 A","8 A","0,33 A","Ley de Ohm: I=V/R."],
 ["¿Qué mide un pascal?","Presión","Potencia","Energía","Fuerza","Equivale a un newton por metro cuadrado."],
 ["Frecuencia de una onda de período 0,2 s","5 Hz","2 Hz","0,2 Hz","10 Hz","La frecuencia es el inverso del período."]
 ],
 "Lenguaje y Comunicación":[
 ["¿Qué palabra es esdrújula?","Brújula","Reloj","Lápiz","Papel","La sílaba tónica es la antepenúltima."],
 ["Antónimo de efímero","Duradero","Breve","Fugaz","Pasajero","Efímero expresa una duración muy corta."],
 ["Conector de oposición","Sin embargo","Por tanto","Además","Porque","Introduce un contraste con lo anterior."],
 ["Sujeto en «Llegaron los cadetes»","Los cadetes","Llegaron","Tácito","Cadetes llegaron","El grupo nominal concuerda con el verbo en plural."],
 ["¿Cuál contiene hiato?","País","Cielo","Causa","Puente","La vocal cerrada tónica í se separa de la abierta a."],
 ["¿Cuál está bien escrita?","Hubo pruebas","Hubieron pruebas","Habían pruebas","Habrán pruebas","El verbo haber existencial se usa en singular."]
 ],
 "Inglés":[
 ["She ___ every morning.","runs","run","running","to run","La tercera persona singular del presente simple añade s."],
 ["Yesterday we ___ to class.","went","go","gone","going","Went es el pasado irregular de go."],
 ["Choose the comparative of good.","better","best","gooder","more good","Better es el comparativo irregular."],
 ["You ___ wear a helmet. It is compulsory.","must","might","could","would","Must expresa una obligación."],
 ["The report was ___ yesterday.","written","wrote","write","writing","La voz pasiva usa be y participio."],
 ["I have lived here ___ 2020.","since","for","during","at","Since introduce el punto de inicio."]
 ],
 "Razonamiento":[
 ["Completa la progresión geométrica 3, 6, 12, 24…","48","27","36","42","Cada término se duplica."],
 ["Continúa el ciclo ▲ ○ □ ▲ ○ …","□","▲","○","◇","Se repite un bloque de tres símbolos."],
 ["Si todos los A son B y ningún B es C…","Ningún A es C","Todo A es C","Todo B es A","Algún A es C","A está contenido en B, conjunto disjunto de C."],
 ["Gira una flecha norte 90° en sentido horario.","Este","Oeste","Sur","Norte","Un cuarto de vuelta a la derecha apunta al este."],
 ["Libro es a leer como partitura es a…","interpretar","medir","pintar","reparar","Se relaciona cada soporte con su uso."],
 ["Tres máquinas iguales hacen 18 piezas por hora. ¿Cuántas hacen cinco?","30","24","36","90","Cada máquina hace seis piezas por hora."]
 ],
 "Química":[
 ["Número atómico del carbono","6","12","8","14","El carbono tiene seis protones."],
 ["Una solución acuosa con pH 3 a 25 °C es…","Ácida","Básica","Neutra","Siempre saturada","A esa temperatura un pH menor que 7 indica acidez."]
 ],
 "Historia y Realidad Nacional":[
 ["¿En qué año se constituyó Ecuador como república?","1830","1822","1809","1895","En 1830 se reunió la primera Constituyente en Riobamba."],
 ["¿Qué archipiélago forma la región Insular ecuatoriana?","Galápagos","Canarias","Azores","Baleares","Las islas Galápagos se encuentran en el Pacífico ecuatorial."]
 ]
}).flatMap(([subject,rows])=>rows.map(([question,a,b,c,d,explanation])=>({
 subject,question,options:[a,b,c,d],answer:0,explanation
})));
// Documentos de consulta · ver assets/documentos/manifest.json
const originales=[
  {
    "schoolId": "esmil",
    "title": "Prospecto de aspirantes a oficiales del Ejército",
    "category": "convocatoria",
    "filename": "prospecto-esmil-2025.pdf",
    "path": "assets/documentos/esmil/prospecto-esmil-2025.pdf",
    "sourceUrl": "https://www.esmil.mil.ec/wp-content/uploads/2025/09/PROSPECTO-ESMIL-2025-1.pdf",
    "edition": "2025",
    "origin": "oficial_descargado",
    "verifiedNote": "Edición histórica. El curso preparatorio determina los contenidos.",
    "extractedSummary": "P. 6: bachiller en Ciencias y valoración toxicológica. P. 16: natación de 200 m y salto de decisión. P. 18: Inglés, Matemáticas, Historia y Realidad Nacional, Lenguaje y Comunicación, Física y Trigonometría."
  },
  {
    "schoolId": "esmena",
    "title": "Formación de oficiales de la Marina Mercante Nacional",
    "category": "lineamientos",
    "filename": "resolucion-dirnea-026-18.pdf",
    "path": "assets/documentos/esmena/resolucion-dirnea-026-18.pdf",
    "sourceUrl": "https://www.dirnea.org/web/content/40043?unique=b9f17d197333726066f404d9ec64e397fcfef0c5&download=true",
    "edition": "RO 318 · 2018",
    "origin": "oficial_descargado",
    "verifiedNote": "Resolución 026/18. Verificar reformas posteriores.",
    "extractedSummary": "Arts. 3 y 4: solicitud a la Dirección de ESMENA y proceso según el Manual de Reclutamiento. Art. 12: formación de Cubierta y Máquinas conforme al STCW."
  },
  {
    "schoolId": "esmena",
    "title": "Manual de procedimientos internos de DIRNEA",
    "category": "requisitos",
    "filename": "manual-tramites-dirnea.pdf",
    "path": "assets/documentos/esmena/manual-tramites-dirnea.pdf",
    "sourceUrl": "https://www.dirnea.org/web/content/22901?unique=0682c3e3b08b479558ff5c90b316643cae44985f&download=true",
    "edition": "Cap. V · sin año confirmado",
    "origin": "oficial_descargado",
    "verifiedNote": "Trámite de embarque durante la formación. No corresponde al ingreso inicial.",
    "extractedSummary": "Sección 02.63, p. 171: permiso provisional de embarque por entrenamiento para cadetes. Solicitud, oficio ESMENA, ficha médica vigente refrendada, cursos OMI exigidos y comprobante de depósito."
  }
];
const fuentes={
  "esmil": [
    "Escuela Superior Militar Eloy Alfaro",
    "https://esmil.mil.ec/armas-y-servicios-3/",
    "El prospecto de 2025 corresponde a aspirantes a oficiales de arma y servicios del Ejército. Contrasta la nueva edición con las páginas 6, 16 y 18."
  ],
  "esforse": [
    "Escuela de Formación de Soldados Vencedores del Cenepa",
    "https://esforse.mil.ec/intranet/index.php/procesodeseleccion",
    "El Ministerio identifica a ESFORSE como escuela de formación de soldados. Su portal de selección consultado anuncia la promoción 2024–2026. No extrapoles sus fechas a otra promoción."
  ],
  "essuna": [
    "Escuela Superior Naval",
    "https://www.dirnea.org/",
    "El directorio de DIRNEA enlaza a ESSUNA. El Ministerio de Defensa deriva las consultas de ingreso a la Fuerza Naval al portal de reclutamiento de la Armada. Verifica el llamamiento para guardiamarinas."
  ],
  "esmena": [
    "Escuela de la Marina Mercante Nacional",
    "https://www.dirnea.org/resoluciones",
    "DIRNEA 026/18, arts. 4 y 12: el ingreso remite al Manual de Reclutamiento. La formación de oficiales de Cubierta y Máquinas sigue el convenio STCW y su código."
  ],
  "esgrum": [
    "Escuela de Grumetes",
    "https://www.dirnea.org/",
    "DIRNEA incluye a ESGRUM en su directorio. El Ministerio de Defensa enlaza el reclutamiento de la Fuerza Naval. Consulta allí el proceso específico de grumetes y su especialidad."
  ],
  "esdeim": [
    "Escuela de Infantería de Marina",
    "https://www.defensa.gob.ec/ingreso-a-escuelas-militares/",
    "El Ministerio de Defensa dirige el ingreso naval al portal de reclutamiento de la Armada. Falta verificar el llamamiento de Infantería de Marina y la vía de asignación a la escuela."
  ],
  "esma": [
    "Escuela Superior Militar de Aviación",
    "https://www.fae.mil.ec/esma/",
    "La FAE describe cuatro años de formación como cadete y el grado de subteniente. Distingue formación de pilotos, técnicos y especialistas. Confirma a qué perfil pertenece el llamamiento."
  ],
  "etfa": [
    "Escuela Técnica de la Fuerza Aérea",
    "https://www.fae.mil.ec/etfa/",
    "La FAE informa de dos años de formación para soldado técnico e infante. Menciona titulaciones en Ciencias Militares Aeronáuticas e Infantería Aérea. Verifica tu modalidad."
  ]
};
const guias=[
  [
    "requisitos",
    "guia-requisitos-y-lineamientos",
    "Requisitos y lineamientos",
    "Localiza el prospecto completo. Identifica la promoción y la modalidad antes de preparar el expediente. Registra los datos de la versión más reciente y confirma cambios en el canal institucional."
  ],
  [
    "fisico",
    "tablas-fisicas-referenciales",
    "Pruebas físicas · tabla de consulta",
    "No se atribuye ninguna marca a la escuela. Copia cada prueba del anexo vigente y su protocolo, incluida la unidad, la categoría aplicable y el mínimo exigido. Separa tus metas personales del baremo."
  ],
  [
    "medico",
    "ficha-medica-y-causales",
    "Ficha médica y causales",
    "No se ha verificado una lista vigente de causales de exclusión. Solicita el anexo de valoración y consulta al equipo médico autorizado. Anota solo referencias administrativas, sin información clínica."
  ],
  [
    "academico",
    "temario-referencial",
    "Temario · ficha de contraste",
    "La formación impartida después del ingreso no establece el contenido de la prueba. Transcribe las materias del instructivo vigente. Comprueba por separado si se incluye Cálculo y con qué alcance."
  ]
];
const notasGuia={
  "esmil-requisitos": "Prospecto 2025, p. 6. Se pedía título de bachiller en Ciencias refrendado por el Ministerio de Educación y mayoría de edad hasta los 21 años, 11 meses y 30 días al ingreso. Referencia histórica únicamente.",
  "esmil-fisico": "Prospecto 2025, p. 16. El mínimo de esa edición fue 17/20. Se mencionan natación de 200 m y salto de decisión. Consulta el cuadro original y confirma cambios antes de interpretar tus marcas.",
  "esmil-medico": "El prospecto 2025 incluye valoración toxicológica, laboratorio, imagen, especialidades y odontología. No deduzcas inhabilidades a partir de una lista de exámenes.",
  "esmil-academico": "Prospecto 2025, p. 18. Inglés, Matemáticas, Historia y Realidad Nacional, Lenguaje y Comunicación, Física y Trigonometría. Los contenidos correspondían al curso preparatorio virtual. No se detalla Cálculo.",
  "esmena-requisitos": "Según la Resolución 026/18, art. 3, la solicitud se presenta a la Dirección de la ESMENA. El manual de trámites de DIRNEA, sección 02.63, trata el embarque durante la formación, una etapa distinta.",
  "esmena-medico": "El manual de procedimientos internos de DIRNEA, sección 02.63, pide una ficha médica vigente y refrendada para el permiso provisional de embarque de cadetes. Verifica por separado la valoración inicial."
};
function linkedFiles(schoolId){
  const [,sourceUrl,context]=fuentes[schoolId];
  return originales.filter(r=>r.schoolId===schoolId).concat(guias.map(([category,stem,title,body])=>({
    schoolId,title,category,filename:stem+".pdf",path:"assets/documentos/"+schoolId+"/"+stem+".pdf",
    sourceUrl,edition:"2026-12-25",origin:"pdf_recopilatorio_generado",
    verifiedNote:"Guía de consulta. Sin convocatoria vigente verificada. Los campos de la tabla son para completar.",
    extractedSummary:context+" "+(notasGuia[schoolId+"-"+category]||body)
  })));
}

DATOS.quickStart=[
 "Crea tu cuenta y confirma tu correo si recibes un enlace.",
 "Elige un progreso y configura la fecha objetivo en Hoy o Cuenta.",
 "Completa el primer bloque académico y revisa el entrenamiento del día.",
 "Registra hábitos, una lección psicológica y tus documentos pendientes.",
 "Espera la confirmación de guardado y exporta una copia privada en Cuenta."
];
DATOS.faqGroups=[
 ["Cuenta y sincronización",9,
  ["¿Cómo entro o me registro?","Usa tu correo y contraseña en Iniciar sesión. Para crear una cuenta escribe nombre y apellido, correo y al menos seis caracteres de contraseña. Continúa para elegir fuerza, categoría y escuela. Confirma el correo si se solicita. El botón del ojo alterna la visibilidad de la contraseña."],
  ["¿Qué indican los estados de guardado?","Guardando indica un envío a Supabase. Guardado automático ✓ confirma la escritura. Sin conexión conserva una copia local si hay espacio. Al volver la red se reintenta. Si falla, pulsa el indicador y comprueba tu conexión. No borres datos del sitio mientras haya cambios pendientes."],
  ["¿Qué pasa si uso dos equipos?","Se comparan los cambios con la última versión común por progreso y registro. Si dos ediciones son incompatibles, se pausa el guardado. Exporta primero un respaldo. Cargar nube reemplaza todo lo local y Conservar versión local reemplaza la cuenta de la nube. Evita editar sin red en dos pestañas."]],
 ["Escuelas y progresos",0,1,
  ["¿Por qué veo tres porcentajes?", "ESMENA al 20 %, ESMIL al 0 % y otra ESMENA al 0 % son intentos independientes. Usa Renombrar etiqueta para distinguirlos. Eliminar progreso requiere confirmación y solo se permite si queda al menos otro. No se fusionan los porcentajes."]],
 ["Documentos y Día D",8,
  ["¿Cómo leo un PDF en el celular?","En Documentos y Seguimiento pulsa Ver aquí. Si tu navegador no admite el visor, pulsa Abrir PDF o Descargar. Oficial identifica un archivo institucional sin alterar. Guía recopilatoria identifica material propio de consulta. Revisa siempre la edición."],
  ["¿Cómo preparo el Día D?","Pulsa Editar en un documento y completa Vence el… La alerta aparece en amarillo si faltan hasta 15 días y en rojo si faltan 7 o menos. Comprueba los avisos al reunir cédula, certificados, ropa y demás elementos del Día D. Puedes añadir elementos."]],
 ["Horario, Cálculo y práctica",3,4,5,
  ["¿Qué pasa al completar un bloque?","El horario se conserva durante el día. Mañana aparece el siguiente tema pendiente. Repasa después de +3, +7 y +14 días desde cada sesión. Filtra Cálculo en Materia. Guarda preguntas en Añadir a dudas y márcalas resueltas después de consultar."],
  ["¿Cómo uso ChatGPT o Gemini?","Copia el prompt de quiz y pide la salida JSON. Pega solo el arreglo en Importar preguntas, sin comillas externas ni bloques Markdown. El límite es de 50 preguntas y 100 KB. Mis preguntas permite practicar tu banco personal."]],
 ["Físico, descanso y GPS",2,6,
  ["¿Cómo se calculan los objetivos?","3,100 / 3,219 m = 96.3 %. Faltan 119 m. Para tiempo en 3,000 m debes igualar o bajar la meta mm:ss. Con fecha futura se reparte lo que falta por semana. Calculadora de ritmo muestra min/km y tiempo por vuelta de 400 m."],
  ["¿Cómo importo de Strava?","Desde la web de Strava abre tu actividad, pulsa el menú de opciones y Exportar GPX. Selecciona Importar GPX en Físico. Si faltan tiempos, introduce la duración. El GPS intenta mantener la pantalla activa con Wake Lock, pero Android puede suspender la medición si se bloquea."]],
 ["Psicológico y hábitos",7,
  ["¿Cuándo cambia el día?","La plataforma usa la fecha de Ecuador continental (UTC-5). Copia el prompt, resuelve y pulsa Lección hecha una vez. En Cuenta edita los hábitos y consulta los últimos 14 días. Los días de descanso del plan protegen la racha diaria."]],
 ["PWA, respaldos y atajos",10,11,
  ["¿Cómo instalo o actualizo?","Android: abre Chrome y elige Instalar aplicación. iOS: en Safari pulsa Compartir y Añadir a pantalla de inicio. Si no aparece una actualización, cierra las pestañas y vuelve a abrir. Exporta tu respaldo antes de borrar caché. Evita borrar datos del sitio."],
  ["¿Cómo restauro mis datos?","En Cuenta exporta el JSON de toda tu cuenta. Importar respaldo valida el usuario, la versión y los registros. Confirma solo si quieres reemplazar todos los progresos. Deshacer está disponible 5 segundos para las acciones indicadas. Usa / para enfocar un buscador, ? para Ayuda y Esc para cerrar."]]
];
DATOS.tips={
 reviews:"Cada repaso completado programa el siguiente a 3, 7 o 14 días. El tercero marca el tema como dominado.",
 questions:"Pega hasta 50 preguntas. Cada una tiene cuatro opciones y una respuesta de 0 a 3. Usa Copiar plantilla JSON.",
 gpx:"Exporta tu recorrido GPX desde el menú de tu actividad en Strava. Solo se conserva el resumen, sin coordenadas.",
 progress:"Cada intento tiene su propio identificador, incluso si eliges dos veces la misma escuela. El nombre de cuenta es común.",
 rest:"Movilidad / Descanso protege la continuidad de la racha sin sumar días por sí solo.",
 expiry:"Edita Vence el… para recibir alertas 15 días antes. A partir de 7 días y después del vencimiento verás rojo.",
 backup:"El JSON incluye todos tus intentos y notas. Guárdalo en privado. Al restaurarlo se reemplazan todos los datos de esta cuenta."
};
