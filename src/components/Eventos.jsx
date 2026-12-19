import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from './Header';
import Modal from './Modal';
import SeoOptimization from './SeoOptimization';
import './estilos/styles.css';

const dataEventos = {
  reconocimientos: {
    titulo: 'Reconocimientos',
    items: [
      {
        title: 'Gala de Premiación de Pichincha',
        description: 'Nuestros deportistas fueron premiados en la Asociaón de Taekwondo de Pichincha por su destacada participación en los Juegos Nacionales Pre-juveniles y los Juegos Nacionales de Menores.',
        image: './imagenes/eventos/premiacionPichincha.jpeg',
        date: '17 de diciembre, 2026',
        location: 'Quito',
        tag: 'Premiación',
        detalles: 'Nuestros deportistas Zoe Celi, Gabriel Ruíz, Julieta Grisales, Emilio Ayala y Juan Puente obtuvieron un reconocimiento por los logros que alcanzaron en los Juegos Nacionales 2026.' 
      },
      {
        title: 'Premio Medardo Salazar V.',
        description: 'Nuestro profesor Marcelo Prado ha sido distinguido con el premio Medardo Salazar V., premio de reciente creación, convirtiéndose en el primero en recibir este reconocimiento.',
        image: './imagenes/eventos/premioMarcelo.jpeg',
        date: '12 de diciembre, 2026',
        location: 'Portoviejo',
        tag: 'Premiación',
        detalles: 'Este premio se le ha otorgado para reconocer la trayectoria profesional de Marcelo Prado.'
      },
      {
        title: 'Mejores deportistas Avanzados',
        description: 'En reconocimiento de los logros que los deportistas de nivel avanzado alcanzaron durante este año, se realizó una gala de premiación para entregar los premios a cada uno de los atletas de la disiplina del Taekwondo. Además, nuestro director recibió una premiación como mejor entrenador del Ecuador.',
        image: './imagenes/eventos/mejoresDeportistasAvanzados.jpeg',
        date: '12 de diciembre, 2026',
        location: 'Portoviejo',
        tag: 'Premiación',
        detalles: 'Entre nuestros deportistas premiados, encontramos a: Iván Marcano, Zoe Celi, Emilio Ayala, Juan Puente, Charlotte Campusano y Jairo Vizuete. Deportistas que durante todo el año deportivo demostraron sus capacidades y nivel deportivo.'
      },
      {
        title: 'Mejores deportistas Novatos e Intermedios',
        description: 'Se premió a los deportistas de las categorías Novatos e Intermedios que ganaron entre dos y tres Ecuador Challenger, reconociendo su esfuerzo, constancia y dedicación durante el año 2026.',
        image: './imagenes/eventos/mejoresDeportistasNovatos.jpeg',
        date: '11 de diciembre, 2026',
        location: 'Portoviejo',
        tag: 'Premiación',
        detalles: 'Entre nuestros deportistas premiados, encontramos a: Arantxa Marcano, Emiliano Herrera, Andy Almeida, David Obando, Mariángel Madrid, Julieta Grisales, Bryan Valdez, Leonardo Obando, Milena Bonifaz y César Ortuño. Deportistas que durante todo el año deportivo demostraron sus capacidades y nivel deportivo.'
      },
      { 
        title: 'Mejor Club 2025',
        description: 'Debak TKD fue reconocido como el segundo mejor club del año 2025 como Club de Alto Rendimiento y el tercero mejor como Club Formativo, gracias al esfuerzo y dedicación que nuestros deportistas ponen en el tatami y en cada una de las competencias a las que asisten.',
        image: './imagenes/eventos/mejor2025.png',
        date:'18 de diciembre, 2025',
        location: 'Pichincha',
        tag: 'Premiación',
        detalles: 'Una vez más nos coronamos como uno de los mejores clubes de Taekwondo en Pichincha.'
      },
      { 
        title: 'Mejores de Pichincha',
        description: 'Durante nuestra trayectoria, Debak TKD ha sido reconocido como mejor club de la provincia desde el 2017 hasta el 2024, estando siempre entre el primer y segundo puesto tanto como Club Formativo como también Club de Alto Rendimiento.',
        image: './imagenes/eventos/mejoresDePic.png',
        location: 'Pichincha',
        tag: 'Premiación',
        detalles: 'Estos reconocimientos son muestra de el nivel de excelencia que mantenemos como club, demostranto siempre nuestro compromiso con formar deportistas y personas de calidad.'
      }
    ]
  },
  ascensos: {
    titulo: 'Ceremonias de Ascensos',
    items: [
      {
        title: 'Ascenso de junio 2026',
        description: 'En el Coliseo del Colegio de Liga se llevó a cabo la ceremonia de ascenso de cinturones de nuestros deportistas.',
        image: './imagenes/eventos/ascensoJunio2026.jpeg',
        date: 'Junio, 2026',
        location:'Quito',
        tag: 'Ascenso',
        detalles:'Contamos con la presencia de varias autoridades deportivas tanto del Colegio de Liga como de la Federación Ecuatoriana de Taekwondo.'
      }
    ]
  },
  deportivos: {
    titulo: 'Eventos Deportivos',
    items: [
      {
        title: 'III Ecuador Challenger 2026',
        description: 'Debak cierra con broche de oro asistiendo al último challenger del año, donde los deportistas demostraron cuánto han crecido deportivamente y cuánto han pulido sus habilidades. Todos tuvieron excelentes resultados en las modalidades de poomsae, freestyle y combate y con orgullo dejaron en alto el nombre de Debak TKD.',
        image: './imagenes/eventos/iiiEcuadorChallenger2026.jpeg',
        date: '11 de diciembre, 2026',
        location: 'Portoviejo',
        tag: 'Deportivo',
        detalles: 'Nuetros deportistas demostraron su nivel al haber participado en nuevas categorías con edades 2027, representando la excelencia que nos representa como institución deportiva.'
      },
      {
        title: 'XIX Rumiñahui Open 2026',
        description: 'El Club de Alto Rendimiento DEBAK TKD demuestra su compromiso, esfuerzo y excelencia deportiva, alcanzando el título de campeones en esta gran competencia gracias al espíritu deportivo de nuestros deportistas.',
        image: './imagenes/eventos/xixRumiñahui.jpeg',
        date: '24 de octubre, 2026',
        location: 'Rumiñahui',
        tag: 'Deportivo',
        detalles: 'Felicitamos a todos nuestros deportistas por haber impulsado a DEBAK TKD a consagrarse como el campeón de la competencia.'
      },
      {
        title: 'Ranking G8 Chuncheon 2026 World Taekwondo Poomsae Championships, Korea 2026',
        description: 'Nuestro deportista Iván Marcano y Maestro Marcelo Prado representaron al Ecuador en el mundial de Corea, donde con mucho orgullo lo dejaron en alto.',
        image: './imagenes/eventos/chuncheon2026.jpeg',
        date: '16 de Septiembre, 2026',
        location: 'Corea del sur',
        tag: 'Deportivo',
        detalles: 'Iván Marcano obtuvo el puntaje más alto de todo el Team Ecuador (8,63) y Marcelo Prado obtuvo el 5to lugar entre múltiples deportitstas de su categoría.'
      },
      {
        title: 'XVII Juegos Nacionales de Menores Guayas 2026',
        description: 'Julieta Grisales, Juan Puente y Emilio Ayala representaron a Pichincha en estos Juegos Nacionales de Menores, consiguiendo múltiples medallas y apoyando a Pichincha a convertirse en el campeón absoluto del evento.',
        image: './imagenes/eventos/xviiJuegosNacionalesMenores.jpeg',
        date: '15 de septiembre, 2026',
        location: 'Guayaquil',
        tag: 'Deportivo',
        detalles: 'Julieta Grisales consiguió el segundo y tercer puesto en Poomsae Trio Femenino y Poomsae Pareja Mixta, Emilio Ayala obtuvo bronce en Poomsae Pareja Mixta y Poomsae Trio Masculino y Juan Puente obtuvo bronce en las categorías de Poomsae Trio Masculino y Poomsae Individual.'
      },
      {
        title: 'Ranking G1 Copa de las Naciones Ecuador 2026',
        description: 'Nuestros deportistas avanzados estuvieron presentes en este gran evento de nivel internacional, dejando en alto al Ecuador y al club DebakTKD.',
        image: './imagenes/eventos/copaDeNaciones.jpg',
        date: '11 de Septiembre, 2026', 
        location: 'Quito',
        tag: 'Deportivo',
        detalles: 'Con esfuerzo y dedicación dejaron todo en el tatami y obtuvieron múltiples medallas.'
      },
      {
        title: 'Open Cintas de Colores',
        description: 'Nuestros deportistas novatos e intermedios suman una nueva experiencia y nuevos logros a su trayectoría como deportistas en este evento internacional.',
        image: './imagenes/eventos/openCintasDeColor.jpeg',
        date: '10 de Septiembre, 2026',
        location: 'Quito',
        tag: 'Deportivo',
        detalles: 'Todos nuestros deportistas participantes obtuvieron medallas y puestos altos, demostrando la pasión y el compromiso que tienen con el Taekwondo.'
      },
      {
        title: 'Campeonato Panamericano Infantil Ecuador 2026 PATU12',
        description: 'Arantxa Marcano, Bryan Valdez, Emiliano Herrera y Leonardo Obando representaron al Ecuador y al club DebakTKD en este gran campeonato panamericano.',
        image: './imagenes/eventos/campeonatoPanamericanoInfantil.jpeg',
        date: '09 de Septiembre, 2026',
        location: 'Quito',
        tag: 'Deportivo',
        detalles: 'Arantxa Marcano se consagró como campeona panamericana en Poomsae Individual y Freestyle, convirtiéndose en la mejor deportista del evento; Bryan Valdez se consagró como campeón panamericano en combate, Emiliano Herrera obvtuvo plata en freestyle y Leonardo Obando plata en combate.'
      },
      {
        title: 'XIII Juegos Nacionales Pre Juveniles Azuay 2026',
        description: 'Zoe Celi y Gabriel Ruíz representaron a la provincia de Pichincha en estos Juegos Nacionales, convirtiéndose en múltiples medallistas y apoyando a Pichincha a convertirse en el campeón absoluto del evento.',
        image: './imagenes/eventos/xiiiJuegosNacionales.jpeg',
        date: '12 de Agosto, 2026',
        location: 'Cuenca',
        tag: 'Deportivo',
        detalles: 'Zoe Celi consiguió ser campeona y subcampeona en Poomsae Trio y Poomsae individual y Gabriel Ruíz se consagró como campeón del evento en la categoría de Freestyle.'
      },
      {
        title: 'II Ecuador Challenger 2026',
        description: 'DEBAK Estuvo presente en esta competencia nacional desarrollada en Riobamba.',
        image: './imagenes/eventos/iiecuadorChallenger.jpeg',
        date: '09 de Julio, 2026',
        location: 'Riobamba',
        tag: 'Deportivo',
        detalles: 'Demostraron sus capacidades y ahora se preparan para competir por el reconocimiento a mejores deportistas del año a nivel nacional.'
      }, 
      {
        title: 'Campeonato Nacional Senior y Sub-21 - 2026',
        description: 'En la Universidad San Francisco de Quito, nuestros profesores asisitieron a representar con orgullo a DEBAK.',
        image: './imagenes/eventos/campeonatoNacionalSenior.jpeg',
        date: '26 de Junio, 2026',
        location: 'Quito, USFQ',
        tag: 'Deportivo',
        detalles: 'Adrián Lara y José Alejo dieron lo mejor de sí en sus combates y nuestro profesor Rodneey Quisnia subió al tercer lugar del podio.'
      },
      {
        title: 'XII Copa Embajador de la República de Corea',
        description: 'En Baños de Agua Santa, nuestros deportistas dieron su mayor esfuerzo y consiguieron grandes resultados.',
        image: './imagenes/eventos/xiicopaDeCorea.jpeg',
        date: '20 de Junio, 2026',
        location: 'Baños de Agua Santa',
        tag: 'Deportivo',
        detalles: 'Al haber aceptado el reto, consiguieron crecer como deportistas y conseguir nuevas experiencias.'
      },
      {
        title: 'Nacional Junior Combate',
        description: 'Nuestro deportista, Joaquín Vargas, participó en el Campeonato Nacional Junior Combate en Manabí.',
        image: './imagenes/eventos/nacionalJunior.jpg',
        date: '30 de Mayo, 2026',
        location: 'Manabí',
        tag: 'Deportivo',
        detalles: 'Sus esfuerzos lo llevaron al podio, ocupando el tercer lugar entre los participantes.'
      },
      {
        title: 'Campeonato Panamericano de Taekwondo',
        description: 'Nuestro director, Jimmy Bolaños, y maestro, Marcelo Prado, nos representaron en el Campeonato Panamericano de Taekwondo en Brasil.',
        image: './imagenes/eventos/panamericanBrasil.jpg',
        date: '7 de Mayo, 2026',
        location: 'Brasil, Arena Carioca 1',
        tag: 'Deportivo',
        detalles: 'Marcelo Prado consiguió el segundo lugar en el podio, dejando en alto a la nación y al club.'
      },
      {
        title: 'Campeonato Ranking Mundial G1 República Dominicana 2026',
        description: 'Nuestro director, Jimmy Bolaños, asistió junto con nuestro campeón Iván Marcano y Charlotte al Campeonato Ranking Mundial G1 en República Dominicana.',
        image: './imagenes/eventos/rankingRD.jpg',
        date: '10 de Abril, 2026',
        location: 'República Dominicana',
        tag: 'Deportivo',
        detalles: 'Todos consiguieron alcanzar el podio, estando Charlotte Campusano en el tercer lugar, Iván Marcano primer lugar combate y segundo poomsae y Jimmy Bolaños en el primer lugar poomsae.'
      },
      {
        title: 'II Campeonato "Sueños Olímpicos" Patu12',
        description: 'Gracias a todo el esfuerzo y dedicación de nuestros deportistas, nos consagramos como campeones del evento en las categorías de Poomsae y Combate.',
        image: './imagenes/eventos/patu12.jpg',
        date: '28 de Marzo, 2026',
        location: 'Quito',
        tag: 'Deportivo',
        detalles: 'Dejaron marca de lo mucho que se esmeran en cada uno de sus entrenamientos, dejando al club dos reconocimientos importantes.'
      },
      {
        title: 'I Campeonato Nacional Interclubes',
        description: 'Varios de nuestros deportistas nos representaron en el Campeonato Nacional Interclubes en Manabí.',
        image: './imagenes/eventos/interclubesManabi.jpg',
        date: '19 de Febrero, 2026',
        location: 'Manabí',
        tag: 'Deportivo',
        detalles: 'Cada uno de nuestros deportistas consiguió buenos resultados, llevándose nuevos aprendizajes con ellos.'
      },
    ]
  },
  sociales: {
    titulo: 'Eventos Sociales',
    items: [
      {
        title:'Debak TKD x Quitopía',
        featured: true,
        description:'Nuestro compromiso con la sociedad no se detiene, es por ello que DEBAK TKD, en conjunto con QUITOPÍA, pone a disposición de toda la ciudadanía de Quito clases de Defensa Personal y Taekwondo. Buscamos seguir creando personas íntegras para beneficiar a la sociedad de Quito, promoviendo la disciplina de Taekwondo para causar un impacto positivo en la vida de las personas de cualquier edad.',
        image:'./imagenes/eventos/quitopiaxDebak.jpeg',
        location:'Quito',
        tag:'Social',
        detalles:'Un espacio para aprender, retarte, hacer amigos y conocer nuevas artes. ¡Reserva ya en la app Mi Quito!.'
      },
      {
        title:'Entrenamiento en Pedro Vicente Maldonado',
        featured: false,
        description:'Nuestro director Jimmy Bolaños asistió a Pedro Vicente Maldonado para impartir una clase de refuerzo de la modalidad de Poomsae gracias a la apertura del profesor Jorge Rojas, encargado del Cantón Pedro Vicente Maldonado.',
        image:'./imagenes/eventos/treinoPedroVicente.jpeg',
        date:'17 de diciembre, 2026',
        location:'Pedro Vicente Maldonado',
        tag:'Social',
        detalles:'Compartió sus conocimientos acerca del Poomsae con los deportistas del Cantón, ayudándolos a seguir avanzando en el deporte.'
      },
      {
        title:'Ascenso de Danes Nacionales y Kukkiwon',
        description:'Nuestro director Jimmy Bolaños participó como examinador oficial en el Curso de Examinación de Danes realizado en la ciudad de Otavalo.',
        image:'./imagenes/eventos/examinacionDanes.jpeg',
        date:'06 de noviembre, 2026',
        location:'Otavalo',
        tag:'Social',
        detalles:'Jimmy Bolaños evaluó a múltiples deportistas de cinturón negro, contribuyendo directamente en la formación de cada uno de ellos y ayudándolos a seguir adelante en el largo y hermoso camino del taekwondo.'
      },
      {
        title:'Programa de la Academia Cultural Sejong 2026 y la Embajada de Corea',
        description:'Nuestro director Jimmy Bolaños, conjuntamente con el embajador de Corea, Jae Hyun Shim, y la Federación Ecuatoriana de Taekwondo, estuvieron a cargo de la organización y el desarrollo de esta importante promoción del taekwondo gracias a los acuerdos institucionales, beneficiando a profesores, entrenadores y deportistas de la nación ecuatoriana en las instalaciones de la UIDE.',
        image:'./imagenes/eventos/programaSejong.jpeg',
        date:'22 de agosto, 2026',
        location:'Quito, UIDE',
        tag:'Social',
        detalles:'Durante su desarrollo se impartieron conocimientos importantes sobre las modalidades de poomsae y combate y se entregó una camiseta conmemorativa a cada uno de los asistentes.'
      },
      {
        title: 'Mañana deportiva',
        description: 'Luego de las actividades institucionales de nuestros deportistas, invitamos a niños y jóvenes de la comunidad para disfrutar de actividades planificadas para todas las edades.',
        image: './imagenes/eventos/tardeDeportiva.jpg',
        date: '31 de Enero, 2026',
        location: 'Debak Matriz',
        tag: 'Social',
        detalles: 'Se llevaron a cabo jornadas de distintos deportes donde se integraron todos los niños y jóvenes presentes.'
      },
      {
        title: 'Campaña navideña',
        description: 'Jornada solidaria donde compartimos con personas de la comunidad de la Mitad del Mundo, llevando un momento de calidez y alegría en las vísperas de navidad.',
        image: './imagenes/eventos/ayudaNavidena.jpg',
        date: '23 de Diciembre, 2025',
        location: 'Mitad del Mundo',
        tag: 'Social',
        detalles: 'Se pudo vivir momentos llenos de sonrisas y alegría en comunidad.'
      }
    ]
  },
  promocion: {
    titulo: 'Promoción del Taekwondo',
    items: [
      {
        title: 'Concentrado Internacional',
        description:'Parte del equipo de DEBAK tuvo la gran oportunidad de representar a Ecuador en un Concentrado Deportivo Internacional realizado en Guatemala.',
        image: './imagenes/eventos/concentradoGuatemala.jpeg',
        date: '04 de Noviembre, 2026',
        location: 'Guatemala',
        tag: 'Promoción',
        detalles: 'Nuestros deportistas, gracias a las relaciones con la Federación Ecuatoriana de Taekwondo, tuvieron el agrado y la oportunidad de poder asistir a un concentrado deportivo en Guatemala, donde pudieron tanto compartir conocimientos con otros deportistas como fortalecer su disciplina y rendimiento deportivo.'
      },
      {
        title:'Programa PTP Muju, Taekwondowon, Corea 2026',
        description:'Nuestro director Jimmy Bolaños fue participe del programa PTP Muju, Taekwondowon, Corea 2026 donde pudo actualizar sus conocimientos de Poomsae, Freestyle y Combate con el fin de poder impartir estos nuevos conocimientos con los deportistas del Ecuador.',
        image:'./imagenes/eventos/taekwondowonCorea.jpeg',
        date:'01 de julio, 2026',
        location:'Corea del Sur',
        tag:'Promoción',
        detalles:'Desde el 29 de junio hasta el 10 de julio, se desarrolló este importante curso donde los mejores entrenadores del mundo en las diferentes modalidades impartieron sus conocimientos a todos los delegados de las diferentes Federaciones mundiales del Taekwondo. Con la participación de varios maestros de élite mundial, como Triple J, Lee Hae Hee, Kang Yujin y Kim Moosung, entre otros, se desarrollaron diferentes entrenamientos y cursos de actualización en las modalidades de Poomsae, Freestyle y Combate. Además, estuvo presente en la 6th Sports Taekwondo International Convergence Conference, dirigido por el presidente de la WT, el Dr. Chung-won Choue, donde se habló acerca de la implementación de la IA en el taekwondo.'
      },
      {
        title: 'La historia de Jimmy Bolaños',
        description: 'Nuestro director Jimmy Bolaños fue entrevistado por el programa de Teleamazonas "EsTA Mañana", donde habló acerca de su recorrido como deportista de Taekwondo.',
        image: './imagenes/eventos/entrevistaJimmy.jpeg',
        date: '11 de junio, 2026',
        location: 'Quito',
        tag: 'Entrevista',
        detalles: 'Conoce más acerca de la entrevista en TikTok.',
        enlace: 'https://www.tiktok.com/@estamananatv/video/7650284590266993927?_r=1&_t=ZS-9AHYCOwRpxt',
        textoEnlace: 'Ver entrevista en TikTok'
      },
      {
        title: 'Gabriel Ruíz al Aire',
        description: 'Gabriel Ruíz, uno de nuestros deportistas, pudo dar a conocer sus motivaciones en el deporte y compartió hermosos mensajes desde su experiencia y trayectoria.',
        image: './imagenes/eventos/entrevistaGabriel.JPG',  
        date: '29 de Julio, 2026',
        location: 'Quito',
        tag: 'Entrevista',
        detalles: 'Compartió su historia deportiva, sus logros y consejos que inspiran a seguir creciendo.'
      },
      {
        title: 'Rodneey Quisnia al Aire',
        description: 'Nuestro profesor, Rodneey Quisnia, tuvo el placer de ser invitado a una entrevista en Pública FM.',
        image: './imagenes/eventos/rodneeyEntrevista.png',
        date: '28 de Mayo, 2026',
        location: 'Quito',
        tag: 'Entrevista',
        detalles: 'Compartió aquí su historia deportiva, experiencia y consejos que inspiran a seguir creciendo.'
      },
      {
        title: 'Marcelo Prado al Aire',
        description: 'Nuestro maestro de Poomsae, Marcelo Prado, recibió una invitación para participar en una entrevista en Pública FM.',
        image: './imagenes/eventos/marceloEntrevista.png',
        date: '12 de Marzo, 2026',
        location: 'Quito',
        tag: 'Entrevista',
        detalles: 'Tuvo la oportunidad de compartir su conocimiento y pasión por el Taekwondo.'
      },
      {
        title: 'Iván Marcano al Aire',
        description: 'Nuestro campeón tuvo una entrevista con Pública FM desde la Base de Entrenamiento Nacional.',
        image: './imagenes/eventos/marcanoEntrevista.png',
        date: '12 de Marzo, 2026',
        location: 'Quito',
        tag: 'Entrevista',
        detalles: 'El esfuerzo, la dedicación y la disciplina siempre traen grandes resultados.'
      }, 
      {
        title: 'Emiliano Herrera al Aire',
        description: 'Nuestro querido deportista, Emiliano Herrera, fue invitado a asistir en una entrevista en Pública FM.',
        image: './imagenes/eventos/emilianoEntrevista.png',
        date: '2 de Marzo, 2026',
        location: 'Quito',
        tag: 'Entrevista',
        detalles: 'Compartió sus experiencias y vivencias dentro de este hermoso deporte..'
      },
      {
        title: 'Trayecto de Zoe Celi',
        description: 'Nuestra deportista Zoe Celi estuvo presente en una entrevista en Pública FM, donde tuvo la oportunidad de compartir su trayectoria deportiva y los logros que ha alcanzado.',
        image: './imagenes/eventos/zoeEntrevista.png',
        date: '8 de Enero, 2026',
        location: 'Quito',
        tag: 'Entrevista',
        detalles: 'Pudo compartir un poco de su carrera deportiva, sus logros y algunas anécdotas que han marcado su camino.'
      }
    ]
  }
};

export default function Eventos() {
  const location = useLocation();
  const navigate = useNavigate();
  const categoriaActiva = location.state?.categoria || 'reconocimientos';
  const [selected, setSelected] = useState(null);

  const seleccionarCategoria = (categoria) => {
    navigate(location.pathname, {
      replace: true,
      state: { ...location.state, categoria }
    });
  };

  const seccionActual = dataEventos[categoriaActiva] || dataEventos.deportivos;

  return (
    <>
      <SeoOptimization title="Eventos" description="Descubre los ascensos, reconocimientos, eventos deportivos, sociales y de promoción del club DEBAK TKD." />
      <Header />
      <main style={{ paddingBottom: '5rem' }}>
        
        <section className="catalogoTitles">
          <h1>{seccionActual.titulo}</h1>
          <span></span>
          <p>{seccionActual.descripcion}</p>
        </section>

        <nav className="event-navigation">
          <button 
            className={`nav-tag-btn ${categoriaActiva === 'reconocimientos' ? 'active' : ''}`}
            onClick={() => seleccionarCategoria('reconocimientos')}
          >
            Reconocimientos
          </button>
          <button 
            className={`nav-tag-btn ${categoriaActiva === 'ascensos' ? 'active' : ''}`}
            onClick={() => seleccionarCategoria('ascensos')}
          >
            Ascensos
          </button>
          <button 
            className={`nav-tag-btn ${categoriaActiva === 'deportivos' ? 'active' : ''}`}
            onClick={() => seleccionarCategoria('deportivos')}
          >
            Deportivos
          </button>
          <button 
            className={`nav-tag-btn ${categoriaActiva === 'sociales' ? 'active' : ''}`}
            onClick={() => seleccionarCategoria('sociales')}
          >
            Sociales
          </button>
          <button 
            className={`nav-tag-btn ${categoriaActiva === 'promocion' ? 'active' : ''}`}
            onClick={() => seleccionarCategoria('promocion')}
          >
            Promoción
          </button>
        </nav>

        <div className="event-cards-grid">
          {seccionActual.items.map((event, index) => (
            <article 
              key={`${event.title}-${index}`} 
              className={`event-card-horizontal${event.featured ? ' event-card-featured' : ''}`} 
              onClick={() => setSelected(event)}
              style={{ cursor: 'pointer' }}
            >
              {event.image && (
                <img src={event.image} alt={event.title} className="event-card-img-left" />
              )}
              <div className="event-card-body">
                <div className="event-card-meta">
                  {[
                    event.date && { value: event.date },
                    event.location && { value: event.location },
                    event.tag && { value: event.tag, isTag: true }
                  ].filter(Boolean).map(({ value, isTag }, detailIndex) => (
                    <span key={`${value}-${detailIndex}`}>
                      {detailIndex > 0 && ' • '}
                      {isTag ? <span className="event-card-tag-box">{value}</span> : value}
                    </span>
                  ))}
                </div>
                <h2>{event.title}</h2>
                <p>{event.description}</p>
              </div>
            </article>
          ))}
        </div>

        {categoriaActiva === 'sociales' && (
          <div className="social-events-image-wrap">
            <img
              src="/imagenes/eventos/eventosSociales.png"
              alt="Deportistas de DEBAK compartiendo en un evento social"
              className="social-events-image"
            />
          </div>
        )}

        {selected && (
          <Modal onClose={() => setSelected(null)}>
            <h2>{selected.title}</h2>
            <p style={{ fontWeight: '600', color: '#1e293b', marginTop: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="event-card-tag-box">{selected.tag}</span>
              {(selected.date || selected.location) && (
                <span>— {[selected.date, selected.location].filter(Boolean).join(' en ')}</span>
              )}
            </p>
            <hr style={{ margin: '1rem 0', border: 'none', borderTop: '1px solid #e2e8f0' }} />
            <p style={{ color: '#1e293b', lineHeight: '1.6' }}>{selected.description}</p>
            {selected.detalles && (
              <p style={{ marginTop: '1rem', color: '#475569', fontSize: '0.95rem', background: '#f8fafc', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #f5c400' }}>
                {selected.detalles}
                {selected.enlace && (
                  <>
                    {' '}
                    <a
                      className="event-detail-link"
                      href={selected.enlace}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {selected.textoEnlace || 'Abrir enlace'}
                    </a>
                  </>
                )}
              </p>
            )}
          </Modal>
        )}
      </main>
    </>
  );
}