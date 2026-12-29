// Texts of the three languages
const translations = {
    es: {
        'nav.portfolio': 'Portfolio',
        'tech.description': 'El software y las tecnologías que utilizo a diario.',
        'tech.cat.dtp': 'Maquetación',
        'tech.cat.img': 'Edición de imagen',
        'tech.cat.sub': 'Subtitulado',
        'langs.nativeDesc': 'Dominio nativo, oral y escrito',
        'langs.c2Desc': 'Nivel de maestría (MCER)',
        'cmd.placeholder': 'Buscar sección...',
        'cmd.group': 'Navegación',
        'nav.about': 'Sobre mí',
        'nav.services': 'Servicios',
        'nav.tech': 'Tecnologías',
        'nav.languages': 'Idiomas',
        'nav.contact': 'Contacto',
        'btn.downloadCV': 'Descargar mi CV',
        'btn.contact': 'Contactar',
        'hero.welcome': 'Bienvenido',
        'hero.hello': 'Hola, soy',
        'hero.role1': 'Traductor',
        'hero.role2': 'Localizador',
        'hero.description': 'Especializado en la <strong>traducción y localización de videojuegos y software</strong>. Transformo contenido digital para conectar con audiencias globales, manteniendo la esencia y calidad del original.',
        'hero.connect': 'Conecta conmigo',
        'stats.words': 'Palabras traducidas',
        'stats.clients': 'Clientes satisfechos',
        'stats.langs': 'Idiomas',
        'stats.exp': 'Años de experiencia',
        'about.domains': 'Mis áreas de especialización',
        'about.dom1': 'Videojuegos',
        'about.dom2': 'Software y SaaS',
        'about.dom3': 'Marketing y comercio electrónico',
        'about.dom4': 'Deporte',
        'about.spec1Desc': 'Localización completa de videojuegos, incluyendo interfaces, diálogos, textos narrativos y contenido promocional.',
        'about.spec2Desc': 'Traducción y adaptación de aplicaciones, sistemas operativos, documentación técnica y manuales de usuario.',
        'about.commitment': 'Mi compromiso profesional',
        'about.c1': 'Atención meticulosa al detalle',
        'about.c2': 'Confidencialidad Asegurada',
        'about.c3': 'Respeto por el contexto cultural',
        'about.c4': 'Entregas puntuales',
        'about.c5': 'Comunicación fluida',
        'about.c6': 'Coherencia terminológica',
        'about.c7': 'Adaptación al público objetivo',
        'about.c8': 'Enfoque orientado a resultados',
        'services.description': 'Ofrezco una gama completa de servicios lingüísticos especializados en el sector tecnológico y de entretenimiento digital.',
        'services.request': 'Solicitar servicio',
        'services.s1Title': 'Traducción',
        'services.s1Desc': 'Traducción precisa y natural de textos técnicos, creativos y especializados en tecnología y entretenimiento digital.',
        'services.s1f1': 'Precisión lingüística',
        'services.s1f2': 'Terminología especializada',
        'services.s1f3': 'Contexto cultural',
        'services.s2Title': 'Localización',
        'services.s2Desc': 'Adaptación cultural completa de contenido para mercados específicos, asegurando relevancia y conexión con la audiencia local.',
        'services.s2f1': 'Adaptación cultural',
        'services.s2f2': 'UI/UX localizado',
        'services.s2f3': 'Testing lingüístico',
        'services.s3Title': 'Posedición',
        'services.s3Desc': 'Revisión y mejora de traducciones automáticas para alcanzar calidad profesional y natural en el texto final.',
        'services.s3f1': 'IA + Humano',
        'services.s3f2': 'Control de calidad',
        'services.s3f3': 'Eficiencia de costes',
        'services.s4Title': 'Subtitulaje',
        'services.s4Desc': 'Creación de subtítulos sincronizados para vídeos, tráileres de videojuegos, tutoriales y contenido audiovisual.',
        'services.s4f1': 'Sincronización',
        'services.s4f3': 'Timing profesional',
        'services.s5Title': 'Revisión',
        'services.s5Desc': 'Control de calidad exhaustivo de traducciones existentes, corrigiendo errores y mejorando la fluidez del texto.',
        'services.s5f1': 'QA lingüístico',
        'services.s5f2': 'Consistencia',
        'services.s5f3': 'Mejora continua',
        'services.s6Title': 'LQA',
        'services.s6Desc': 'Pruebas de calidad lingüística en videojuegos y software: detección de errores de traducción, problemas de formato, desbordamiento de texto y fallos de localización en contexto real.',
        'services.s6f1': 'Testing in-game',
        'services.s6f2': 'Bug reports',
        'services.s6f3': 'Control de formato',
        'langs.native': 'Lengua materna',
        'langs.spanish': 'Español',
        'langs.french': 'Francés',
        'langs.english': 'Inglés',
        'langs.pairs': 'Combinaciones de Trabajo',
        'contact.description': '¿Tienes un proyecto en mente? Contáctame y te responderé en menos de 24 horas con un presupuesto personalizado.',
        'contact.location': 'Ubicación',
        'contact.locationVal': 'Disponible para trabajo remoto',
        'footer.role': 'Traductor Profesional | Videojuegos & Software',
        'footer.rights': 'Todos los derechos reservados.',
        'nav.education': 'Formación y certificaciones',
        'title.about': 'Sobre mí',
        'eyebrow.about': 'Perfil',
        'eyebrow.services': 'Lo que ofrezco',
        'eyebrow.portfolio': 'Trabajo seleccionado',
        'eyebrow.education': 'Trayectoria',
        'eyebrow.tech': 'Herramientas',
        'eyebrow.languages': 'Comunicación',
        'eyebrow.contact': 'Hablemos',
        'about.lead': 'Soy un traductor profesional apasionado por la tecnología y los videojuegos.',
        'about.body': 'Mi objetivo es asegurar que cada proyecto mantenga su esencia original mientras se adapta perfectamente al público objetivo.',
        'portfolio.intro': 'Los juegos, proyectos y software en los que he trabajado.',
        'portfolio.games': 'Los juegos en los que he trabajado',
        'portfolio.tagGame': 'Localización de videojuegos',
        'edu.degrees': 'Títulos universitarios',
        'edu.certs': 'Certificaciones profesionales',
        'edu.master': 'Máster en Traducción Especializada Multilingüe',
        'edu.licence': 'Grado en Lenguas Extranjeras Aplicadas (Licence LEA)',
        'cmd.button': 'Buscar',
        'portfolio.software': 'El software en el que he trabajado',
        'sw.desc': 'Plataforma CRM y de marketing que permite a las empresas gestionar sus contactos, sus campañas de marketing, sus actividades comerciales y sus relaciones con los clientes.',
        'band.xbox': 'Plataforma de juegos de Microsoft: consolas, PC, nube y Game Pass.',
        'band.microsoft': 'Editor de software y servicios: Windows, Microsoft 365, Azure, Xbox.',
        'band.azure': 'Plataforma de computación en la nube de Microsoft: cálculo, almacenamiento, datos e IA.',
        'band.clipchamp': 'Editor de vídeo de Microsoft, integrado en Windows y Microsoft 365.',
        'band.appletv': 'Aplicación y servicio de streaming de Apple: películas, series y contenidos originales.',
        'sw.tag': 'Bajo NDA',
        'sw.title': 'Proyecto de software – Confidencial',
        'nda.badge': 'Confidencial',
        'nda.title': 'Proyecto AAA – Confidencial',
        'nda.tag': 'Localización · Bajo NDA',
        'nda.d1': 'Videojuego de simulación de fútbol con clubes, jugadores y competiciones internacionales. Proyecto de localización destinado a adaptar los contenidos del juego a los distintos mercados lingüísticos.',
        'nda.d2': 'Videojuego de simulación de fútbol con clubes, jugadores y competiciones internacionales. Proyecto de localización destinado a adaptar los contenidos del juego a los distintos mercados lingüísticos.',
        'nda.d3': 'Juego de baloncesto para móviles que combina competición, gestión de equipo y una experiencia deportiva accesible en cualquier lugar. Un proyecto de localización adaptado a las particularidades del juego móvil.',
        'nda.d4': 'Juego de lucha inspirado en las artes marciales mixtas (MMA), con combates entre luchadores en un universo deportivo realista. Un proyecto de localización de videojuegos destinado a un público internacional.',
        'proj.fatal': 'Juego de lucha 2D desarrollado y publicado por SNK, nueva entrega de la serie Fatal Fury.',
        'proj.sega': 'Simulador de gestión de fútbol gratuito: diriges tu club, fichas jugadores y compites en ligas y copas.',
        'proj.bonaparte': 'Estrategia por turnos en un París de 1789 de historia alternativa: maniobras políticas y batallas tácticas con colosos mecanizados.',
        'proj.site': 'Sitio oficial',
        'proj.newTab': '(se abre en una pestaña nueva)',
        'proj.lumosity': 'Aplicación de entrenamiento cerebral con más de 40 juegos cognitivos (memoria, atención, resolución de problemas), de Lumos Labs.',
        'edu.view': 'Ver el diploma',
        'tech.group.cat': 'Herramientas TAO (CAT Tools)',
        'tech.group.qa': 'Control de calidad (QA)',
        'tech.group.create': 'Maquetación, imagen y subtitulado',
        'tech.group.web': 'Web',
    },
    en: {
        'nav.portfolio': 'Portfolio',
        'tech.description': 'The software and technologies I use every day.',
        'tech.cat.dtp': 'Desktop publishing',
        'tech.cat.img': 'Image editing',
        'tech.cat.sub': 'Subtitling',
        'langs.nativeDesc': 'Native command, spoken and written',
        'langs.c2Desc': 'Mastery level (CEFR)',
        'cmd.placeholder': 'Search section...',
        'cmd.group': 'Navigation',
        'nav.about': 'About me',
        'nav.services': 'Services',
        'nav.tech': 'Technologies',
        'nav.languages': 'Languages',
        'nav.contact': 'Contact',
        'btn.downloadCV': 'Download my CV',
        'btn.contact': 'Contact me',
        'hero.welcome': 'Welcome',
        'hero.hello': 'Hi, I\'m',
        'hero.role1': 'Translator',
        'hero.role2': 'Localizer',
        'hero.description': 'Specialized in <strong>video game and software translation & localization</strong>. I transform digital content to connect with global audiences, preserving the original essence and quality.',
        'hero.connect': 'Connect with me',
        'stats.words': 'Words translated',
        'stats.clients': 'Happy clients',
        'stats.langs': 'Languages',
        'stats.exp': 'Years of experience',
        'about.domains': 'My areas of expertise',
        'about.dom1': 'Video games',
        'about.dom2': 'Software and SaaS',
        'about.dom3': 'Marketing and e-\u2060commerce',
        'about.dom4': 'Sports',
        'about.spec1Desc': 'Full video game localization, including interfaces, dialogues, narrative texts and promotional content.',
        'about.spec2Desc': 'Translation and adaptation of applications, operating systems, technical documentation and user manuals.',
        'about.commitment': 'My professional commitment',
        'about.c1': 'Meticulous attention to detail',
        'about.c2': 'Guaranteed confidentiality',
        'about.c3': 'Respect for cultural context',
        'about.c4': 'On-time delivery',
        'about.c5': 'Smooth communication',
        'about.c6': 'Terminological consistency',
        'about.c7': 'Adaptation to target audience',
        'about.c8': 'Results-oriented approach',
        'services.description': 'I offer a full range of language services specialized in the technology and digital entertainment sector.',
        'services.request': 'Request service',
        'services.s1Title': 'Translation',
        'services.s1Desc': 'Precise and natural translation of technical, creative and specialized texts in technology and digital entertainment.',
        'services.s1f1': 'Linguistic accuracy',
        'services.s1f2': 'Specialized terminology',
        'services.s1f3': 'Cultural context',
        'services.s2Title': 'Localization',
        'services.s2Desc': 'Full cultural adaptation of content for specific markets, ensuring relevance and connection with the local audience.',
        'services.s2f1': 'Cultural adaptation',
        'services.s2f2': 'Localized UI/UX',
        'services.s2f3': 'Linguistic testing',
        'services.s3Title': 'Post-editing',
        'services.s3Desc': 'Review and improvement of machine translations to achieve professional and natural quality in the final text.',
        'services.s3f1': 'AI + Human',
        'services.s3f2': 'Quality control',
        'services.s3f3': 'Cost efficiency',
        'services.s4Title': 'Subtitling',
        'services.s4Desc': 'Creation of synchronized subtitles for videos, video game trailers, tutorials and audiovisual content.',
        'services.s4f1': 'Synchronization',
        'services.s4f3': 'Professional timing',
        'services.s5Title': 'Revision',
        'services.s5Desc': 'Exhaustive quality control of existing translations, correcting errors and improving text fluency.',
        'services.s5f1': 'Linguistic QA',
        'services.s5f2': 'Consistency',
        'services.s5f3': 'Continuous improvement',
        'services.s6Title': 'LQA',
        'services.s6Desc': 'Linguistic Quality Assurance testing for video games and software: detection of translation errors, formatting issues, text overflow, and localization bugs in real context.',
        'services.s6f1': 'In-game testing',
        'services.s6f2': 'Bug reports',
        'services.s6f3': 'Format control',
        'langs.native': 'Native',
        'langs.spanish': 'Spanish',
        'langs.french': 'French',
        'langs.english': 'English',
        'langs.pairs': 'Working Combinations',
        'contact.description': 'Have a project in mind? Contact me and I will respond within 24 hours with a personalized quote.',
        'contact.location': 'Location',
        'contact.locationVal': 'Available for remote work',
        'footer.role': 'Professional Translator | Video Games & Software',
        'footer.rights': 'All rights reserved.',
        'nav.education': 'Education and certifications',
        'title.about': 'About me',
        'eyebrow.about': 'Profile',
        'eyebrow.services': 'What I offer',
        'eyebrow.portfolio': 'Selected work',
        'eyebrow.education': 'Background',
        'eyebrow.tech': 'Toolkit',
        'eyebrow.languages': 'Communication',
        'eyebrow.contact': 'Get in touch',
        'about.lead': 'I am a professional translator passionate about technology and video games.',
        'about.body': 'My goal is to ensure every project keeps its original essence while adapting perfectly to the target audience.',
        'portfolio.intro': 'The games, projects and software I have worked on.',
        'portfolio.games': 'The games I have worked on',
        'portfolio.tagGame': 'Video game localization',
        'edu.degrees': 'University degrees',
        'edu.certs': 'Professional certifications',
        'edu.master': 'Master\'s in Multilingual Specialised Translation',
        'edu.licence': 'Bachelor\'s in Applied Foreign Languages (Licence LEA)',
        'cmd.button': 'Search',
        'portfolio.software': 'The software I have worked on',
        'sw.desc': 'CRM and marketing platform that lets companies manage their contacts, marketing campaigns, sales activities and customer relationships.',
        'band.xbox': 'Microsoft’s gaming platform: consoles, PC, cloud and Game Pass.',
        'band.microsoft': 'Software and services publisher: Windows, Microsoft 365, Azure, Xbox.',
        'band.azure': 'Microsoft’s cloud computing platform: compute, storage, data and AI.',
        'band.clipchamp': 'Microsoft’s video editor, built into Windows and Microsoft 365.',
        'band.appletv': 'Apple’s streaming app and service: films, series and original content.',
        'sw.tag': 'Under NDA',
        'sw.title': 'Software Project – Confidential',
        'nda.badge': 'Confidential',
        'nda.title': 'AAA Project – Confidential',
        'nda.tag': 'Localization · Under NDA',
        'nda.d1': 'Football simulation game featuring clubs, players and international competitions. A localization project aimed at adapting the game’s content to different language markets.',
        'nda.d2': 'Football simulation game featuring clubs, players and international competitions. A localization project aimed at adapting the game’s content to different language markets.',
        'nda.d3': 'Mobile basketball game combining competition, team management and an accessible sports experience on the go. A localization project tailored to the specifics of mobile games.',
        'nda.d4': 'Fighting game inspired by mixed martial arts (MMA), featuring bouts between fighters in a realistic sports universe. A video game localization project aimed at an international audience.',
        'proj.fatal': '2D fighting game developed and published by SNK, a new entry in the Fatal Fury series.',
        'proj.sega': 'Free-to-play football manager simulation: run your club, recruit players and compete in leagues and cups.',
        'proj.bonaparte': 'Turn-based strategy set in an alternate-history 1789 Paris, mixing political maneuvering with tactical battles involving mechanized Colossi.',
        'proj.site': 'Official site',
        'proj.newTab': '(opens in a new tab)',
        'proj.lumosity': 'Brain-training app with 40+ cognitive games (memory, attention, problem solving), from Lumos Labs.',
        'edu.view': 'View diploma',
        'tech.group.cat': 'CAT tools',
        'tech.group.qa': 'Quality assurance (QA)',
        'tech.group.create': 'Layout, imaging and subtitling',
        'tech.group.web': 'Web',
    },
    fr: {
        'nav.portfolio': 'Portfolio',
        'tech.description': 'Les logiciels et les technologies que j’utilise au quotidien.',
        'tech.cat.dtp': 'Mise en page',
        'tech.cat.img': 'Retouche d’image',
        'tech.cat.sub': 'Sous-titrage',
        'langs.nativeDesc': 'Maîtrise native, à l’oral comme à l’écrit',
        'langs.c2Desc': 'Niveau de maîtrise (CECRL)',
        'cmd.placeholder': 'Rechercher une section...',
        'cmd.group': 'Navigation',
        'nav.about': 'À propos',
        'nav.services': 'Services',
        'nav.tech': 'Technologies',
        'nav.languages': 'Langues',
        'nav.contact': 'Contact',
        'btn.downloadCV': 'Télécharger mon CV',
        'btn.contact': 'Me contacter',
        'hero.welcome': 'Bienvenue',
        'hero.hello': 'Bonjour, je suis',
        'hero.role1': 'Traducteur',
        'hero.role2': 'Localisateur',
        'hero.description': 'Spécialisé dans la <strong>traduction et localisation de jeux vidéo et de logiciels</strong>. Je transforme le contenu numérique pour rejoindre des audiences mondiales, en préservant l\'essence et la qualité de l\'original.',
        'hero.connect': 'Connectons-nous',
        'stats.words': 'Mots traduits',
        'stats.clients': 'Clients satisfaits',
        'stats.langs': 'Langues',
        'stats.exp': 'Années d\'expérience',
        'about.domains': 'Mes domaines d’expertise',
        'about.dom1': 'Jeux vidéo',
        'about.dom2': 'Logiciels et SaaS',
        'about.dom3': 'Marketing et e-\u2060commerce',
        'about.dom4': 'Sport',
        'about.spec1Desc': 'Localisation complète de jeux vidéo, incluant les interfaces, les dialogues, les textes narratifs et le contenu promotionnel.',
        'about.spec2Desc': 'Traduction et adaptation d\'applications, de systèmes d\'exploitation, de documentation technique et de manuels d\'utilisation.',
        'about.commitment': 'Mon engagement professionnel',
        'about.c1': 'Attention méticuleuse aux détails',
        'about.c2': 'Confidentialité garantie',
        'about.c3': 'Respect du contexte culturel',
        'about.c4': 'Livraisons ponctuelles',
        'about.c5': 'Communication fluide',
        'about.c6': 'Cohérence terminologique',
        'about.c7': 'Adaptation au public cible',
        'about.c8': 'Approche orientée résultats',
        'services.description': 'Je propose une gamme complète de services linguistiques spécialisés dans le secteur technologique et du divertissement numérique.',
        'services.request': 'Demander le service',
        'services.s1Title': 'Traduction',
        'services.s1Desc': 'Traduction précise et naturelle de textes techniques, créatifs et spécialisés en technologie et divertissement numérique.',
        'services.s1f1': 'Précision linguistique',
        'services.s1f2': 'Terminologie spécialisée',
        'services.s1f3': 'Contexte culturel',
        'services.s2Title': 'Localisation',
        'services.s2Desc': 'Adaptation culturelle complète du contenu pour des marchés spécifiques, assurant la pertinence et la connexion avec l\'audience locale.',
        'services.s2f1': 'Adaptation culturelle',
        'services.s2f2': 'UI/UX localisé',
        'services.s2f3': 'Tests linguistiques',
        'services.s3Title': 'Post-édition',
        'services.s3Desc': 'Révision et amélioration des traductions automatiques pour atteindre une qualité professionnelle et naturelle dans le texte final.',
        'services.s3f1': 'IA + Humain',
        'services.s3f2': 'Contrôle qualité',
        'services.s3f3': 'Efficacité des coûts',
        'services.s4Title': 'Sous-titrage',
        'services.s4Desc': 'Création de sous-titres synchronisés pour les vidéos, bandes-annonces de jeux vidéo, tutoriels et contenu audiovisuel.',
        'services.s4f1': 'Synchronisation',
        'services.s4f3': 'Timing professionnel',
        'services.s5Title': 'Révision',
        'services.s5Desc': 'Contrôle qualité exhaustif des traductions existantes, correction des erreurs et amélioration de la fluidité du texte.',
        'services.s5f1': 'AQ linguistique',
        'services.s5f2': 'Cohérence',
        'services.s5f3': 'Amélioration continue',
        'services.s6Title': 'LQA',
        'services.s6Desc': 'Tests d\'assurance qualité linguistique pour les jeux vidéo et logiciels : détection des erreurs de traduction, problèmes de mise en forme, débordements de texte et bugs de localisation en contexte réel.',
        'services.s6f1': 'Tests in-game',
        'services.s6f2': 'Rapports de bugs',
        'services.s6f3': 'Contrôle de format',
        'langs.native': 'Langue maternelle',
        'langs.spanish': 'Espagnol',
        'langs.french': 'Français',
        'langs.english': 'Anglais',
        'langs.pairs': 'Combinaisons de travail',
        'contact.description': 'Vous avez un projet en tête ? Contactez-moi et je vous répondrai dans moins de 24 heures avec un devis personnalisé.',
        'contact.location': 'Localisation',
        'contact.locationVal': 'Disponible pour le travail à distance',
        'footer.role': 'Traducteur Professionnel | Jeux vidéo & Logiciels',
        'footer.rights': 'Tous droits réservés.',
        'nav.education': 'Formation et certifications',
        'title.about': 'À propos de moi',
        'eyebrow.about': 'Profil',
        'eyebrow.services': 'Ce que je propose',
        'eyebrow.portfolio': 'Sélection de projets',
        'eyebrow.education': 'Parcours',
        'eyebrow.tech': 'Mes outils',
        'eyebrow.languages': 'Communication',
        'eyebrow.contact': 'Échangeons',
        'about.lead': 'Je suis un traducteur professionnel passionné par la technologie et les jeux vidéo.',
        'about.body': 'Mon objectif est de garantir que chaque projet conserve son essence originale tout en s’adaptant parfaitement au public cible.',
        'portfolio.intro': 'Les jeux, projets et logiciels sur lesquels j’ai travaillé.',
        'portfolio.games': 'Les jeux sur lesquels j’ai travaillé',
        'portfolio.tagGame': 'Localisation de jeux vidéo',
        'edu.degrees': 'Diplômes universitaires',
        'edu.certs': 'Certifications professionnelles',
        'edu.master': 'Master en Traduction Spécialisée Multilingue',
        'edu.licence': 'Licence LEA (Langues Étrangères Appliquées)',
        'cmd.button': 'Rechercher',
        'portfolio.software': 'Les logiciels sur lesquels j’ai travaillé',
        'sw.desc': 'Plateforme CRM et marketing permettant aux entreprises de gérer leurs contacts, leurs campagnes marketing, leurs activités commerciales et leurs relations clients.',
        'band.xbox': 'Plateforme de jeux de Microsoft : consoles, PC, cloud et Game Pass.',
        'band.microsoft': 'Éditeur de logiciels et de services : Windows, Microsoft 365, Azure, Xbox.',
        'band.azure': 'Plateforme de cloud computing de Microsoft : calcul, stockage, données et IA.',
        'band.clipchamp': 'Éditeur vidéo de Microsoft, intégré à Windows et à Microsoft 365.',
        'band.appletv': 'Application et service de streaming d’Apple : films, séries et contenus originaux.',
        'sw.tag': 'Sous NDA',
        'sw.title': 'Projet logiciel – Confidentiel',
        'nda.badge': 'Confidentiel',
        'nda.title': 'Projet AAA – Confidentiel',
        'nda.tag': 'Localisation · Sous NDA',
        'nda.d1': 'Jeu de simulation de football mettant en scène des clubs, des joueurs et des compétitions internationales. Projet de localisation visant à adapter les contenus du jeu aux différents marchés linguistiques.',
        'nda.d2': 'Jeu de simulation de football mettant en scène des clubs, des joueurs et des compétitions internationales. Projet de localisation visant à adapter les contenus du jeu aux différents marchés linguistiques.',
        'nda.d3': 'Jeu de basketball sur mobile mêlant compétition, gestion d’équipe et expérience sportive accessible en déplacement. Un projet de localisation adapté aux spécificités du jeu mobile.',
        'nda.d4': 'Jeu de combat inspiré des arts martiaux mixtes (MMA), proposant des affrontements entre combattants dans un univers sportif réaliste. Un projet de localisation vidéoludique destiné à un public international.',
        'proj.fatal': 'Jeu de combat en 2D développé et édité par SNK, nouvel opus de la série Fatal Fury.',
        'proj.sega': 'Simulation de gestion de football gratuite : on dirige son club, on recrute des joueurs et on joue championnats et coupes.',
        'proj.bonaparte': 'Jeu de stratégie au tour par tour dans un Paris de 1789 en histoire alternative : manœuvres politiques et batailles tactiques avec des colosses mécanisés.',
        'proj.site': 'Site officiel',
        'proj.newTab': '(s’ouvre dans un nouvel onglet)',
        'proj.lumosity': 'Application d’entraînement cérébral proposant plus de 40 jeux cognitifs (mémoire, attention, résolution de problèmes), éditée par Lumos Labs.',
        'edu.view': 'Voir le diplôme',
        'tech.group.cat': 'Outils de TAO (CAT Tools)',
        'tech.group.qa': 'Contrôle qualité (QA)',
        'tech.group.create': 'Mise en page, image et sous-titrage',
        'tech.group.web': 'Web',
    }
};

const langMeta = {
    es: { flag: 'es', code: 'ES', label: 'Español' },
    en: { flag: 'gb', code: 'EN', label: 'English' },
    fr: { flag: 'fr', code: 'FR', label: 'Français' }
};

const store = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* private mode */ } }
};
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Language of the first visit: the visitor's own choice if there is one, else the first language
// of the browser that the site speaks, else French.
function initialLanguage() {
    const saved = store.get('lang');
    if (langMeta[saved]) return saved;
    const wanted = (navigator.languages || [navigator.language || '']).map(l => l.slice(0, 2).toLowerCase());
    return wanted.find(l => langMeta[l]) || 'fr';
}
let currentLang = initialLanguage();
let currentTheme = store.get('theme') || 'dark';

// ========================================
// DOM Ready
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    applyTheme(currentTheme);
    initStableText();
    applyLanguage(currentLang, false);
    initCmdPalette();
    initMarquee();
    initConstellation();
    initScrollEffects();
    initCustomCursor();
    initBackToTop();
    initHeader();
    initMobileMenu();
    initScrollAnimations();
    initCounters();
    initLanguageProgress();
    initSmoothScroll();
    initCurrentYear();
    initActiveNavigation();
    initNavInk();
    initSpotlight();
    initProjectCards();
    checkReducedMotion();
    initThemeToggle();
    initLangSwitcher();
});

// ========================================
// THEME TOGGLE
// ========================================
function initThemeToggle() {
    document.querySelectorAll('.theme-toggle').forEach(btn => {
        btn.addEventListener('click', () => switchTheme(currentTheme === 'dark' ? 'light' : 'dark', btn));
    });
}

function applyTheme(theme) {
    currentTheme = theme;
    store.set('theme', theme);

    const root = document.documentElement;
    root.classList.toggle('light-mode', theme === 'light');
    root.classList.toggle('dark-mode', theme !== 'light');

    document.querySelectorAll('.theme-toggle').forEach(btn => {
        btn.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
        btn.classList.toggle('is-light', theme === 'light');
    });
}

let themeBusy = false;

// The new theme spreads as a circle from the switch that was clicked.
function switchTheme(theme, origin) {
    const root = document.documentElement;
    if (themeBusy) return;

    if (reducedMotion.matches) { applyTheme(theme); return; }

    if (!document.startViewTransition) {
        root.classList.add('theme-fading');
        applyTheme(theme);
        setTimeout(() => root.classList.remove('theme-fading'), 600);
        return;
    }

    const box = origin.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    themeBusy = true;
    const transition = document.startViewTransition(() => {
        root.classList.add('theme-switching');
        applyTheme(theme);
    });

    transition.ready.then(() => {
        root.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 750, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' }
        );
    }).catch(() => {});

    transition.finished.finally(() => {
        root.classList.remove('theme-switching');
        themeBusy = false;
    });
}

// ========================================
// LANGUAGE SWITCHER
// ========================================
function initLangSwitcher() {
    const btn = document.getElementById('lang-btn');
    const dropdown = document.getElementById('lang-dropdown');
    const switcher = document.getElementById('lang-switcher');

    if (btn && dropdown) {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = dropdown.classList.contains('open');
            dropdown.classList.toggle('open', !isOpen);
            btn.classList.toggle('active', !isOpen);
        });

        document.addEventListener('click', () => {
            dropdown.classList.remove('open');
            btn.classList.remove('active');
        });

        dropdown.addEventListener('click', e => e.stopPropagation());

        document.querySelectorAll('.lang-option').forEach(opt => {
            opt.addEventListener('click', () => {
                const lang = opt.dataset.lang;
                changeLanguage(lang);
                dropdown.classList.remove('open');
                btn.classList.remove('active');
            });
        });
    }

    // Mobile language pills
    document.querySelectorAll('.mobile-lang-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            changeLanguage(pill.dataset.lang);
        });
    });
}

// Hero and navigation texts hold all languages in the same grid cell, so the box
// always has the size of the longest one and nothing moves on a language change.
function initStableText() {
    document.querySelectorAll('[data-i18n-stack]').forEach(el => {
        const key = el.getAttribute('data-i18n-stack');
        const stack = document.createElement('span');
        stack.className = 'i18n-stack';
        Object.keys(translations).forEach(lang => {
            const variant = document.createElement('span');
            variant.dataset.v = lang;
            variant.innerHTML = translations[lang][key] || '';
            stack.appendChild(variant);
        });
        el.replaceChildren(stack);
    });
}

// Quiet language change (~200 ms): the old flag, name and texts fade slightly, the new ones fade in.
// Opacity only: nothing moves, nothing blocks clicks, the scroll position is kept.
let langTimer = null;
function changeLanguage(lang) {
    if (lang === currentLang) return;
    if (reducedMotion.matches) { applyLanguage(lang); return; }
    const root = document.documentElement;
    clearTimeout(langTimer);
    root.classList.add('lang-out');
    langTimer = setTimeout(() => {
        applyLanguage(lang);
        root.classList.remove('lang-out');
    }, 120);
}

function applyLanguage(lang, updateStorage = true) {
    if (!translations[lang]) return;
    currentLang = lang;
    if (updateStorage) store.set('lang', lang);

    const t = translations[lang];
    const meta = langMeta[lang];

    // Update all data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key] !== undefined) {
            el.innerHTML = t[key];
        }
    });

    document.querySelectorAll('.i18n-stack > span').forEach(v => {
        const current = v.dataset.v === lang;
        v.classList.toggle('is-current', current);
        v.setAttribute('aria-hidden', current ? 'false' : 'true');
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const value = t[el.getAttribute('data-i18n-placeholder')];
        if (value) el.placeholder = value;
    });

    startTypewriter([t['hero.role1'], t['hero.role2']]);

    // French visitors get the French diplomas, everyone else the English ones
    document.querySelectorAll('.diploma-link').forEach(a => { a.href = lang === 'fr' ? a.dataset.fr : a.dataset.en; });

    // CV in the language of the page
    const cvFile = 'Youssef-Merimi-CV-' + lang.toUpperCase() + '.pdf';
    document.querySelectorAll('a[data-cv]').forEach(a => { a.href = 'cv/' + cvFile; a.setAttribute('download', cvFile); });

    // Update header button display
    const flagEl = document.getElementById('lang-flag');
    const codeEl = document.getElementById('lang-code');
    if (flagEl) flagEl.className = 'flag flag-' + meta.flag;
    if (codeEl) codeEl.textContent = meta.label;

    // Update active state in dropdown
    document.querySelectorAll('.lang-option').forEach(opt => {
        opt.classList.toggle('active', opt.dataset.lang === lang);
    });

    // Update active state in mobile pills
    document.querySelectorAll('.mobile-lang-pill').forEach(pill => {
        pill.classList.toggle('active', pill.dataset.lang === lang);
    });

    // Update html lang attribute
    document.documentElement.setAttribute('lang', lang);
}

// ========================================
// CMD PALETTE
// ========================================
function initCmdPalette() {
    const overlay = document.getElementById('cmd-overlay');
    const input = document.getElementById('cmd-input');
    const items = document.querySelectorAll('.cmd-item[data-href]');

    if (!overlay) return;

    function open() {
        overlay.classList.add('open');
        overlay.removeAttribute('aria-hidden');
        setTimeout(() => input && input.focus(), 80);
    }

    function close() {
        overlay.classList.remove('open');
        overlay.setAttribute('aria-hidden', 'true');
        if (input) input.value = '';
        filterItems('');
    }

    function filterItems(q) {
        items.forEach(item => {
            const text = item.textContent.toLowerCase();
            item.style.display = q === '' || text.includes(q.toLowerCase()) ? '' : 'none';
        });
    }

    const trigger = document.getElementById('search-btn');
    if (trigger) trigger.addEventListener('click', open);
    items.forEach(item => item.addEventListener('keydown', e => { if (e.key === 'Enter') item.click(); }));

    document.addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            overlay.classList.contains('open') ? close() : open();
        }
        if (e.key === 'Escape') close();
    });

    overlay.addEventListener('click', e => {
        if (e.target === overlay) close();
    });

    if (input) input.addEventListener('input', () => filterItems(input.value));

    items.forEach(item => {
        item.addEventListener('click', () => {
            const href = item.dataset.href;
            close();
            const target = document.querySelector(href);
            if (target) {
                const headerH = document.getElementById('header').offsetHeight;
                window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - headerH, behavior: 'smooth' });
            }
        });
    });
}

// ========================================
// CUSTOM CURSOR
// ========================================
function initCustomCursor() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');
    if (!cursor || !follower) return;

    let mx = -100, my = -100, fx = -100, fy = -100;

    document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        cursor.style.left = mx + 'px';
        cursor.style.top = my + 'px';
        document.documentElement.classList.add('has-pointer');
    });

    function followCursor() {
        fx += (mx - fx) * 0.14;
        fy += (my - fy) * 0.14;
        follower.style.left = fx + 'px';
        follower.style.top = fy + 'px';
        requestAnimationFrame(followCursor);
    }
    followCursor();

    const hoverEls = document.querySelectorAll('a, button, .tech-pill, .nav-link, .cmd-item, .project-card, .card, .service-row');
    hoverEls.forEach(el => {
        el.addEventListener('mouseenter', () => { cursor.classList.add('hover'); follower.classList.add('hover'); });
        el.addEventListener('mouseleave', () => { cursor.classList.remove('hover'); follower.classList.remove('hover'); });
    });
}

// ========================================
// BACK TO TOP
// ========================================
function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400));
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ========================================
// Header Scroll Effect
// ========================================
function initHeader() {
    const header = document.getElementById('header');
    const handleScroll = () => header.classList.toggle('scrolled', window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    handleScroll();
}

// ========================================
// Mobile Menu
// ========================================
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMobile = document.querySelector('.nav-mobile');
    const navLinks = document.querySelectorAll('.nav-link-mobile');

    if (!menuToggle) return;

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMobile.classList.toggle('active');
        document.getElementById('header').classList.toggle('menu-open', navMobile.classList.contains('active'));
        menuToggle.setAttribute('aria-expanded', navMobile.classList.contains('active'));
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMobile.classList.remove('active');
            document.getElementById('header').classList.remove('menu-open');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// ========================================
// Scroll Animations
// ========================================
function initScrollAnimations() {
    if (reducedMotion.matches || !('IntersectionObserver' in window)) return;

    const targets = Array.from(document.querySelectorAll([
        '.section-header', '.section-intro', '.about-text > p', '.domain', '.commitment',
        '.service-row', '.group-title', '.project-card', '.marquee', '.degree-grid > li', '.cert',
        '.tech-row', '.language-card', '.pairs', '.contact-grid > div'
    ].join(',')));

    // Only what is still below the screen is hidden; what is already visible is never touched.
    const hidden = targets.filter(el => el.getBoundingClientRect().top > window.innerHeight * 0.9);
    hidden.forEach(el => el.classList.add('sr'));

    // One-way: an element is revealed once, then forgotten. No state to flip back and forth.
    const observer = new IntersectionObserver(entries => {
        entries.filter(e => e.isIntersecting).forEach((entry, i) => {
            const el = entry.target;
            observer.unobserve(el);
            el.style.setProperty('--sr-delay', Math.min(i * 80, 320) + 'ms');
            el.classList.add('sr-in');
            setTimeout(() => { el.classList.remove('sr', 'sr-in'); el.style.removeProperty('--sr-delay'); }, 1300);
        });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0 });

    hidden.forEach(el => observer.observe(el));
}

// ========================================
// Counter Animation
// ========================================
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target, parseInt(entry.target.dataset.target));
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(c => observer.observe(c));
}

function animateCounter(element, target) {
    const duration = 2000;
    const startTime = performance.now();
    function update(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        element.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(update);
        else element.textContent = target;
    }
    requestAnimationFrame(update);
}

// ========================================
// Language Progress Bars
// ========================================
function initLanguageProgress() {
    const languageCards = document.querySelectorAll('.language-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const card = entry.target;
                setTimeout(() => card.classList.add('is-filled'), 250);
                observer.unobserve(card);
            }
        });
    }, { threshold: 0.3 });
    languageCards.forEach(c => observer.observe(c));
}

// ========================================
// Portfolio marquee (seamless loop)
// ========================================
// Cards of the "Software" band: description on hover (mouse) or tap (touch / pen), keyboard too.
// With a controller (motion allowed) the band pauses while the pointer is on it and slides just
// enough to show a partly hidden card in full.
function bindBandCards(marquee, ctl) {
    // `active` is the key (data-idx) of a card: the band holds identical copies for the endless loop,
    // and all copies share the state so the selection survives the loop wrapping around.
    let active = null, hovering = false, sticky = false, stickyPt = null, mousePt = null, downLi = null, down = null, moved = false;
    const hold = () => { if (ctl) ctl.hold(hovering || active !== null); };
    const cardOf = t => (t && t.closest) ? t.closest('.client-logo') : null;
    const keyOf = li => li ? li.dataset.idx : null;
    const copies = key => marquee.querySelectorAll('.client-logo[data-idx="' + key + '"]');
    const isMouse = e => e.pointerType === 'mouse';
    // The enlarged face is as tall as its text needs: measure the description at the face width, set --extra.
    function fitToText(key) {
        const list = copies(key); const li = list[0];
        const face = li.querySelector('.logo-face'), main = li.querySelector('.logo-main'), desc = li.querySelector('.logo-desc');
        if (!face || !desc) return;
        const cs = getComputedStyle(li);
        const grow = parseFloat(cs.getPropertyValue('--grow')) || 0;
        const probe = desc.cloneNode(true);
        probe.removeAttribute('data-i18n');
        probe.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;opacity:1;flex:none;width:' + (li.offsetWidth + 2 * grow) + 'px;';
        face.appendChild(probe);
        const descH = Math.max(probe.offsetHeight, 46);
        probe.remove();
        const extra = Math.round(main.offsetHeight + descH - li.offsetHeight);
        list.forEach(n => n.style.setProperty('--extra', extra + 'px'));
    }
    function setActive(li) {
        const key = keyOf(li);
        if (key === active) return;
        if (active !== null) copies(active).forEach(n => { n.classList.remove('is-active'); n.setAttribute('aria-expanded', 'false'); });
        active = key;
        sticky = false;
        if (li) {
            fitToText(key);
            copies(key).forEach(n => { n.classList.add('is-active'); n.setAttribute('aria-expanded', 'true'); });
            if (ctl && ctl.reveal(li)) { sticky = true; stickyPt = mousePt; }   // the card slides under a still pointer: do not close it for that
        }
        if (ctl) ctl.open(key, li);
        hold();
    }

    // enter / leave are listened to on the track: the padded frame around the band ignores the pointer
    const zone = marquee.querySelector('.marquee-track') || marquee;
    zone.addEventListener('pointerenter', e => { if (isMouse(e)) { hovering = true; hold(); } });
    zone.addEventListener('pointerleave', e => { if (isMouse(e)) { hovering = false; setActive(null); hold(); } });
    marquee.addEventListener('pointerover', e => {
        if (!isMouse(e) || marquee.classList.contains('dragging')) return;
        mousePt = { x: e.clientX, y: e.clientY };
        const li = cardOf(e.target);
        // Over the gap between two cards the current one stays open, so going from card to card is one movement.
        if (li ? (keyOf(li) !== active && !sticky) : (!ctl && active !== null)) setActive(li);
    });
    marquee.addEventListener('pointermove', e => {
        if (!isMouse(e) || !sticky) return;
        if (!stickyPt) stickyPt = { x: e.clientX, y: e.clientY };
        if (Math.hypot(e.clientX - stickyPt.x, e.clientY - stickyPt.y) > 6) {   // a real mouse move ends the grace period
            sticky = false; stickyPt = null;
            const li = cardOf(document.elementFromPoint(e.clientX, e.clientY));
            if (li) setActive(li);
        }
    });
    // Touch / pen: a tap selects, a second tap or a tap elsewhere releases; a drag is not a tap.
    marquee.addEventListener('pointerdown', e => {
        down = { x: e.clientX, y: e.clientY, t: e.timeStamp }; moved = false; downLi = cardOf(e.target);
        if (isMouse(e)) stickyPt = null;
    });
    marquee.addEventListener('pointermove', e => {
        if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) { moved = true; if (active !== null && (!isMouse(e) || marquee.classList.contains('dragging'))) setActive(null); }
    });
    marquee.addEventListener('pointerup', e => {
        if (!down) return;
        const tap = !moved && e.timeStamp - down.t < 600;
        down = null;
        if (tap && !isMouse(e)) setActive(downLi && keyOf(downLi) !== active ? downLi : null);
    });
    marquee.addEventListener('pointercancel', () => { down = null; });
    document.addEventListener('pointerdown', e => { if (!isMouse(e) && !marquee.contains(e.target)) setActive(null); });
    // Keyboard
    marquee.addEventListener('keydown', e => {
        const li = cardOf(e.target);
        if (!li) return;
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(keyOf(li) === active ? null : li); }
        else if (e.key === 'Escape') setActive(null);
    });
    marquee.addEventListener('focusout', e => { if (active !== null && !marquee.contains(e.relatedTarget) && !hovering) setActive(null); });
    // Static layout (reduced motion): the same toggling works through a click
    if (!ctl) marquee.addEventListener('click', e => { const li = cardOf(e.target); setActive(li && keyOf(li) !== active ? li : null); });
    return { close: () => setActive(null) };
}

function initMarquee() {
    const track = document.getElementById('marquee-track');
    if (!track) return;
    const marquee = track.parentElement;
    const group = track.querySelector('.marquee-group');
    const originals = Array.from(group.children);
    originals.forEach((li, i) => { li.dataset.idx = String(i); });
    let copies = 0, period = 0;

    function build() {
        const setWidth = originals.reduce((w, li) => w + li.offsetWidth + parseFloat(getComputedStyle(li).marginRight || 0), 0);
        const needed = Math.max(1, Math.ceil(window.innerWidth / setWidth));
        if (needed !== copies) {
            copies = needed;
            track.querySelectorAll('.marquee-group[aria-hidden]').forEach(g => g.remove());
            group.replaceChildren(...originals);
            for (let i = 1; i < copies; i++) {
                originals.forEach(li => {
                    const clone = li.cloneNode(true);
                    clone.setAttribute('aria-hidden', 'true');
                    group.appendChild(clone);
                });
            }
            const twin = group.cloneNode(true);
            twin.setAttribute('aria-hidden', 'true');
            track.appendChild(twin);
            track.querySelectorAll('[aria-hidden="true"] .client-logo, .client-logo[aria-hidden="true"]').forEach(li => li.setAttribute('tabindex', '-1'));
        }
        period = group.getBoundingClientRect().width;
    }

    build();
    if (reducedMotion.matches) { bindBandCards(marquee, null); return; }   // logos stay still and wrap (see CSS)

    // The page, not CSS, moves the band: automatic drift and manual dragging share one position.
    marquee.classList.add('js');
    const AUTO = 42;                      // px per second, slow enough to read the logos
    let offset = 0, drift = AUTO, inertia = 0;
    let dragging = false, visible = true, frame = null, last = 0;
    let startX = 0, startOffset = 0, lastX = 0, lastT = 0, velocity = 0;
    let holding = false, hf = 1;          // hf: 1 = drifting, 0 = paused (eased both ways, never a jump)
    let shift = null;                     // damped, wrap-safe nudge that brings a card fully into view

    // Enlarging a card. Each card has one number, open.x (0 = normal, 1 = enlarged), and every position in the band
    // is computed from those numbers in the same frame: the gap between two neighbours is therefore always the same,
    // even when the pointer jumps to another card halfway through a movement.
    const count = originals.length;
    const open = originals.map(() => ({ x: 0, v: 0, to: 0 }));
    let slots = [], grow = 0, basePeriod = 0, anchor = 0, moving = false;
    // How far slot i is pushed from its resting place (i may lie outside the band: the pattern repeats).
    function push(i) {
        const r = ((i % count) + count) % count;
        let sum = 0, before = 0;
        open.forEach((o, k) => { sum += o.x; if (k < r) before += o.x; });
        return grow * (2 * ((i - r) / count * sum + before) + open[r].x);
    }
    // Critically damped spring: smooth, and can change target at any time without a jump.
    function spring(o, to, w, dt) {
        const d = o.x - to, k = o.v + w * d, e = Math.exp(-w * dt);
        o.x = to + (d + k * dt) * e;
        o.v = (o.v - w * k * dt) * e;
        if (Math.abs(o.x - to) < 0.001 && Math.abs(o.v) < 0.01) { o.x = to; o.v = 0; return false; }
        return true;
    }
    function place() {
        slots.forEach((li, i) => {
            li.style.setProperty('--open', Math.max(0, Math.min(1, open[i % count].x)).toFixed(4));
            li.style.setProperty('--push', push(i).toFixed(3) + 'px');
        });
        period = basePeriod + 2 * grow * copies * open.reduce((s, o) => s + o.x, 0);
    }
    function animateCards(dt) {
        const from = push(anchor);
        moving = false;
        open.forEach(o => { if (spring(o, o.to, 15, dt)) moving = true; });
        place();
        const d = push(anchor) - from;        // the card under the pointer keeps its centre; the others move around it
        offset += d; startOffset += d;
    }
    function measure() {
        slots = Array.from(track.querySelectorAll('.client-logo'));
        grow = parseFloat(getComputedStyle(slots[0]).getPropertyValue('--grow')) || 0;
        basePeriod = period;
        open.forEach(o => { o.x = o.v = o.to = 0; });
        anchor = 0; moving = false;
        place();
    }
    measure();

    function draw() {
        const turns = period ? Math.floor(offset / period) : 0;
        if (turns) {                          // the loop wraps: same picture, one full turn earlier in the band
            offset -= turns * period; startOffset -= turns * period;
            anchor -= turns * copies * count;
        }
        const dpr = window.devicePixelRatio || 1;
        // a paused band sits on a whole device pixel: a fractional position makes text look soft
        const o = (holding && hf < 0.02 && !moving && !shift) ? Math.round(offset * dpr) / dpr : offset;
        track.style.transform = 'translate3d(' + (-o) + 'px, 0, 0)';
    }

    function tick(now) {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        if (moving) animateCards(dt);
        if (!dragging) {
            drift += (AUTO - drift) * Math.min(1, dt * 3);   // eases in and out, never jumps
            inertia *= Math.exp(-dt * 3.2);
            hf += ((holding ? 0 : 1) - hf) * Math.min(1, dt * (holding ? 9 : 2.2));   // quick to pause, gentle to resume
            offset += (drift + inertia) * hf * dt;
            if (shift) {
                const was = shift.x, busy = spring(shift, 0, 9, dt);
                offset += was - shift.x;
                if (!busy) shift = null;
            }
        }
        if (!dragging || moving) draw();
        frame = requestAnimationFrame(tick);
    }
    function run() {
        cancelAnimationFrame(frame);
        if (visible && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(tick); }
    }

    marquee.addEventListener('pointerdown', e => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        dragging = true; shift = null;
        startX = lastX = e.clientX; startOffset = offset; lastT = e.timeStamp; velocity = 0; inertia = 0;
        marquee.classList.add('dragging');
        marquee.setPointerCapture(e.pointerId);
    });
    marquee.addEventListener('pointermove', e => {
        if (!dragging) return;
        offset = startOffset - (e.clientX - startX);
        const dt = (e.timeStamp - lastT) / 1000;
        if (dt > 0) velocity = velocity * 0.6 + ((lastX - e.clientX) / dt) * 0.4;
        lastX = e.clientX; lastT = e.timeStamp;
        draw();
    });
    function release(e) {
        if (!dragging) return;
        dragging = false;
        marquee.classList.remove('dragging');
        if (marquee.hasPointerCapture(e.pointerId)) marquee.releasePointerCapture(e.pointerId);
        const stale = e.timeStamp - lastT > 80;               // stopped before letting go: no throw
        inertia = stale ? 0 : Math.max(-1500, Math.min(1500, velocity));
        drift = 0;                                            // drift restarts gently
    }
    marquee.addEventListener('pointerup', release);
    marquee.addEventListener('pointercancel', release);
    marquee.addEventListener('dragstart', e => e.preventDefault());

    // Used by the card interactions (hover / tap)
    const ctl = {
        hold(on) { holding = on; },
        // Enlarges the cards of this key (null: none) and brings the others back to their normal size.
        open(key, li) {
            open.forEach((o, i) => { o.to = String(i) === key ? 1 : 0; });
            if (li) anchor = slots.indexOf(li);
            moving = true;
        },
        // Moves the band just enough for the enlarged card to be entirely visible.
        reveal(li) {
            const m = marquee.getBoundingClientRect(), r = li.getBoundingClientRect();
            const mid = r.left + r.width / 2, half = r.width / 2 + grow;   // the card grows around its centre
            const fade = m.width * 0.07 + 22;                       // the edges are masked: stay clear of them
            const min = m.left + fade + half, max = m.right - fade - half;
            const goal = min > max ? (min + max) / 2 : Math.max(min, Math.min(max, mid));
            const need = mid - goal;                                // negative: band must move right
            if (Math.abs(need) < 1) {
                if (shift) shift.x = -shift.v / 9;                  // a nudge for the previous card just dies out
                return false;
            }
            inertia = 0; shift = { x: need, v: shift ? shift.v : 0 };
            return true;
        }
    };
    const cards = bindBandCards(marquee, ctl);

    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); }).observe(marquee);
    document.addEventListener('visibilitychange', run);
    let lastWidth = window.innerWidth;
    window.addEventListener('resize', () => { if (window.innerWidth !== lastWidth) { lastWidth = window.innerWidth; cards.close(); shift = null; build(); measure(); draw(); } });
    draw();
    run();
}

// ========================================
// Hero typewriter (timing measured on the reference video)
// ========================================
const TYPE_MS = 90, DELETE_MS = 50, HOLD_MS = 1800, EMPTY_MS = 350;
let typeTimer = null;

function startTypewriter(words) {
    const out = document.getElementById('typed');
    const label = document.getElementById('typed-label');
    if (!out) return;
    clearTimeout(typeTimer);
    label.textContent = words.join(' & ');

    if (reducedMotion.matches) { out.textContent = words.join(' & '); return; }

    let word = 0, length = 0, deleting = false;
    out.textContent = '';

    function tick() {
        const current = words[word];
        length += deleting ? -1 : 1;
        out.textContent = current.slice(0, length);

        let wait = deleting ? DELETE_MS : TYPE_MS;
        if (!deleting && length === current.length) { deleting = true; wait = HOLD_MS; }
        else if (deleting && length === 0) { deleting = false; word = (word + 1) % words.length; wait = EMPTY_MS; }
        typeTimer = setTimeout(tick, wait);
    }
    typeTimer = setTimeout(tick, EMPTY_MS);
}

// ========================================
// Hero background: a network of dots and letters that reacts to the pointer
// ========================================
function initConstellation() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const hero = canvas.parentElement;
    const letters = ['ñ', 'é', 'ç', '¿', '«', '»', '文', 'ß', 'œ', 'A'];
    let width = 0, height = 0, nodes = [], frame = null, visible = true;
    const pointer = { x: -999, y: -999 };

    function setup() {
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        width = hero.clientWidth; height = hero.clientHeight;
        canvas.width = width * ratio; canvas.height = height * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        const count = Math.min(90, Math.round(width * height / 17000));
        nodes = Array.from({ length: count }, (_, i) => ({
            x: Math.random() * width, y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
            letter: i % 7 === 0 ? letters[(i / 7) % letters.length] : null
        }));
        draw();
    }

    function draw() {
        const rgb = getComputedStyle(document.documentElement).getPropertyValue('--node').trim();
        ctx.clearRect(0, 0, width, height);
        const near = nodes.concat(pointer);
        for (let i = 0; i < nodes.length; i++) {
            const a = nodes[i];
            for (let j = i + 1; j < near.length; j++) {
                const d = Math.hypot(a.x - near[j].x, a.y - near[j].y);
                if (d < 120) {
                    ctx.strokeStyle = `rgba(${rgb}, ${(1 - d / 120) * 0.3})`;
                    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(near[j].x, near[j].y); ctx.stroke();
                }
            }
            if (a.letter) {
                ctx.font = '18px Georgia, serif';
                ctx.fillStyle = `rgba(${rgb}, 0.55)`;
                ctx.fillText(a.letter, a.x - 5, a.y + 5);
            } else {
                ctx.fillStyle = `rgba(${rgb}, 0.6)`;
                ctx.beginPath(); ctx.arc(a.x, a.y, 1.8, 0, Math.PI * 2); ctx.fill();
            }
        }
    }

    function loop() {
        nodes.forEach(n => {
            n.x += n.vx; n.y += n.vy;
            if (n.x < 0 || n.x > width) n.vx *= -1;
            if (n.y < 0 || n.y > height) n.vy *= -1;
        });
        draw();
        frame = requestAnimationFrame(loop);
    }

    function run() {
        cancelAnimationFrame(frame);
        if (visible && !reducedMotion.matches) loop();
    }

    setup();
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); }).observe(hero);
    let lastWidth = window.innerWidth;
    window.addEventListener('resize', () => {
        if (window.innerWidth === lastWidth) return;   // ignore the mobile address bar
        lastWidth = window.innerWidth; setup();
    });
    hero.addEventListener('pointermove', e => {
        const box = hero.getBoundingClientRect();
        pointer.x = e.clientX - box.left; pointer.y = e.clientY - box.top;
    });
    hero.addEventListener('pointerleave', () => { pointer.x = pointer.y = -999; });
    new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
}

// ========================================
// Reading progress, row spotlight, image fallback
// ========================================
function initScrollEffects() {
    const bar = document.getElementById('scroll-progress');
    const update = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    window.addEventListener('scroll', update, { passive: true });
    update();

    document.querySelectorAll('.service-row').forEach(row => {
        row.addEventListener('pointermove', e => {
            const box = row.getBoundingClientRect();
            row.style.setProperty('--mx', (e.clientX - box.left) + 'px');
            row.style.setProperty('--my', (e.clientY - box.top) + 'px');
        });
        row.addEventListener('pointerleave', () => row.style.setProperty('--mx', '-500px'));
    });

    // if a visual cannot be loaded, the project name stays in its place
    document.querySelectorAll('.project-media img').forEach(img => {
        img.addEventListener('error', () => img.remove());
        img.addEventListener('load', () => img.classList.add('loaded'));
        if (img.complete && img.naturalWidth) img.classList.add('loaded');
        if (img.complete && !img.naturalWidth && img.loading !== 'lazy') img.remove();
    });
}

// ========================================
// Smooth Scroll
// ========================================
function initSmoothScroll() {
    const headerH = () => document.getElementById('header').offsetHeight;
    const jump = (target, behavior) => window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - headerH(), behavior });
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            const target = document.querySelector(href);
            if (!target) return;
            // links of the top bar: curtain transition instead of a long scroll
            if (this.closest('#header')) pageTransition(target, href);
            else jump(target, 'smooth');
        });
    });

    let running = false;
    function pageTransition(target, href) {
        const instant = () => { const h = document.documentElement; h.style.scrollBehavior = 'auto'; jump(target, 'auto'); h.style.scrollBehavior = ''; if (history.replaceState) history.replaceState(null, '', href); };
        if (running) return;
        if (reducedMotion.matches || !document.documentElement.animate) { instant(); return; }
        running = true;
        const ov = document.createElement('div');
        ov.className = 'page-transition'; ov.setAttribute('aria-hidden', 'true');
        ov.innerHTML = '<div class="pt-veil"></div><div class="pt-panel pt-panel-2"></div><div class="pt-panel pt-panel-1"></div><div class="pt-mark"></div>';
        const wm = document.querySelector('#header .wordmark');
        if (wm) ov.querySelector('.pt-mark').appendChild(wm.cloneNode(true));
        document.body.appendChild(ov);
        const q = c => ov.querySelector(c);
        const ease = 'cubic-bezier(0.7, 0, 0.2, 1)';
        const opt = (d, delay = 0) => ({ duration: d, delay, easing: ease, fill: 'both' });
        const veil = q('.pt-veil'), p1 = q('.pt-panel-1'), p2 = q('.pt-panel-2'), mark = q('.pt-mark');
        veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, fill: 'both' });
        p2.animate([{ transform: 'translateY(101%)' }, { transform: 'translateY(0)' }], opt(480));
        const cover = p1.animate([{ transform: 'translateY(101%)' }, { transform: 'translateY(0)' }], opt(480, 90));
        mark.animate([{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 360, delay: 330, easing: 'ease-out', fill: 'both' });
        cover.finished.then(() => {
            // everything is hidden: close the mobile menu and jump without any visible scroll
            const mt = document.querySelector('.menu-toggle');
            if (mt && mt.classList.contains('active')) mt.click();
            instant();
            return new Promise(r => setTimeout(r, 140));
        }).then(() => {
            mark.animate([{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-22px)' }], { duration: 260, easing: 'ease-in', fill: 'both' });
            veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 480, delay: 120, fill: 'both' });
            p1.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-101%)' }], opt(500));
            return p2.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-101%)' }], opt(500, 90)).finished;
        }).catch(() => { instant(); }).finally(() => { ov.remove(); running = false; });
    }
}

// ========================================
// 3D tilt on project cards (mouse only, off with reduced motion)
// ========================================
// Description of a project card: shown on hover (mouse) and toggled by a tap or Enter/Space
// (touch, keyboard). A scroll gesture never counts as a tap, so scrolling is not affected.
function initProjectCards() {
    const cards = Array.from(document.querySelectorAll('.project-card'));
    const set = (card, open) => {
        card.classList.toggle('is-open', open);
        const t = card.querySelector('.tilt');
        if (t && t.hasAttribute('aria-expanded')) t.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    cards.forEach(card => {
        const t = card.querySelector('.tilt');
        if (!t) return;
        // Card with a public page (Steam, official site): a click opens it in a new tab.
        // On a touch screen the first tap shows the description, the second one follows the link.
        const link = card.querySelector('.project-link');
        if (link) {
            let touch = false;
            link.addEventListener('pointerdown', e => { touch = e.pointerType !== 'mouse'; });
            link.addEventListener('click', e => {
                const first = touch && !card.classList.contains('is-open');
                touch = false;
                cards.forEach(c => { if (c !== card) set(c, false); });
                if (first) { e.preventDefault(); set(card, true); }
            });
            return;
        }
        t.addEventListener('click', () => {
            const open = !card.classList.contains('is-open');
            cards.forEach(c => { if (c !== card) set(c, false); });
            set(card, open);
        });
        t.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t.click(); }
            else if (e.key === 'Escape') set(card, false);
        });
    });
    document.addEventListener('click', e => {
        if (!e.target.closest('.project-card')) cards.forEach(c => set(c, false));
    });
}

// ========================================
// Current Year
// ========================================
function initCurrentYear() {
    const el = document.getElementById('year');
    if (el) el.textContent = String(new Date().getFullYear());
}

// ========================================
// Active Navigation
// ========================================
function initActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const navLinksMobile = document.querySelectorAll('.nav-link-mobile');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const parent = { formacion: 'portfolio', idiomas: 'tecnologias' };
                const id = parent[entry.target.id] || entry.target.id;
                [...navLinks, ...navLinksMobile].forEach(link => {
                    link.classList.toggle('active', link.dataset.section === id);
                });
            }
        });
    }, { rootMargin: '-20% 0px -80% 0px', threshold: 0 });

    sections.forEach(s => observer.observe(s));
}

// ========================================
// Menu underline that glides between links
// ========================================
function initNavInk() {
    const nav = document.querySelector('.nav-desktop');
    if (!nav) return;
    const ink = document.createElement('span');
    ink.className = 'nav-ink'; ink.setAttribute('aria-hidden', 'true');
    nav.appendChild(ink);
    const links = () => Array.from(nav.querySelectorAll('.nav-link'));
    let hovered = null;
    function place(link, animate) {
        if (!link) { if (nav.classList.contains('has-ink')) nav.classList.remove('has-ink'); return; }
        const x = link.offsetLeft + 12, w = Math.max(0, link.offsetWidth - 24);
        if (!animate) ink.style.transition = 'none';
        ink.style.width = w + 'px';
        ink.style.transform = 'translateX(' + x + 'px)';
        if (!animate) { void ink.offsetWidth; ink.style.transition = ''; }
        if (!nav.classList.contains('has-ink')) nav.classList.add('has-ink');
    }
    const rest = animate => place(hovered || links().find(l => l.classList.contains('active')), animate);
    links().forEach(l => {
        l.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hovered = l; rest(true); } });
        l.addEventListener('focus', () => { hovered = l; rest(true); });
        l.addEventListener('blur', () => { hovered = null; rest(true); });
    });
    nav.addEventListener('pointerleave', () => { hovered = null; rest(true); });
    // the current section changes the "active" class: follow it
    const mo = new MutationObserver(() => { if (!hovered) rest(true); });
    links().forEach(l => mo.observe(l, { attributes: true, attributeFilter: ['class'] }));
    // text width changes with the language / viewport
    if ('ResizeObserver' in window) { const ro = new ResizeObserver(() => rest(false)); ro.observe(nav); links().forEach(l => ro.observe(l)); }
    window.addEventListener('resize', () => rest(false));
    rest(false);
}

// ========================================
// Spotlight following the mouse on cards
// ========================================
function initSpotlight() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || reducedMotion.matches) return;
    document.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        const el = e.target.closest && e.target.closest('.card, .tilt');
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
}

// ========================================
// Accessibility: Reduced Motion
// ========================================
function checkReducedMotion() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.style.setProperty('--animation-duration', '0.01ms');
        document.querySelectorAll('.animate-slide-up').forEach(el => {
            el.style.animation = 'none';
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
    }
}

// ========================================
// Console Easter Egg
// ========================================
console.log(
    '%c Youssef Merimi — Traductor Profesional \n%c Especializacion: Videojuegos & Software\n\n Contacto: youssef.merimi82@gmail.com\n ',
    'color: #8d86f7; font-size: 16px; font-weight: bold;',
    'color: #8d86f7; font-size: 12px;'
);