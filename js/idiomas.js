/* Interfaz y traducciones locales. El contenido original no se modifica. */
(() => {
const dictionary = {
  "Preparar correo":{en:"Compose email",de:"E-Mail vorbereiten",fr:"Préparer le courriel"},
  "Enviar consulta":{en:"Send enquiry",de:"Anfrage senden",fr:"Envoyer la demande"},
  "La web no almacena los datos de los formularios. Si se configura el correo del artista, la consulta se prepara en tu aplicación de correo para que puedas revisarla y enviarla.":{en:"The website does not store form data. If the artist’s email is configured, the enquiry is composed in your email application so you can review and send it.",de:"Die Website speichert keine Formulardaten. Wenn die E-Mail-Adresse des Künstlers eingerichtet ist, wird die Anfrage in Ihrem E-Mail-Programm zum Prüfen und Senden vorbereitet.",fr:"Le site ne conserve pas les données des formulaires. Si l’adresse de l’artiste est configurée, la demande est préparée dans votre messagerie pour que vous puissiez la vérifier et l’envoyer."},
  "Privacidad":{"en": "Privacy", "de": "Datenschutz", "fr": "Confidentialité"},
  "Cookies y almacenamiento":{"en": "Cookies and storage", "de": "Cookies und Speicher", "fr": "Cookies et stockage"},
  "Esta demostración no incorpora cookies de análisis ni publicidad.":{"en": "This demonstration includes no analytics or advertising cookies.", "de": "Diese Demo enthält keine Analyse- oder Werbe-Cookies.", "fr": "Cette démonstration ne contient pas de cookies d’analyse ni de publicité."},
  "La elección de idioma se guarda en el almacenamiento local de tu navegador.":{"en": "Your language choice is saved in your browser’s local storage.", "de": "Die Sprachauswahl wird im lokalen Speicher Ihres Browsers gespeichert.", "fr": "Votre choix de langue est enregistré dans le stockage local de votre navigateur."},
  "Catálogo de demostración":{"en": "Demo catalogue", "de": "Demo-Katalog", "fr": "Catalogue de démonstration"},
  "En el mismo navegador, el administrador de prueba conserva sus cambios localmente.":{"en": "The demo admin saves its changes locally in the same browser.", "de": "Die Demo-Verwaltung speichert Änderungen lokal im selben Browser.", "fr": "L’administration de démonstration conserve ses modifications localement dans le même navigateur."},
  "Las tipografías se solicitan desde Google Fonts; este servicio externo puede recibir datos técnicos de conexión.":{"en": "Fonts are requested from Google Fonts; this external service may receive technical connection data.", "de": "Schriftarten werden von Google Fonts geladen; dieser externe Dienst kann technische Verbindungsdaten erhalten.", "fr": "Les polices sont chargées depuis Google Fonts ; ce service externe peut recevoir des données techniques de connexion."},
  "Borrar idioma guardado":{"en": "Clear saved language", "de": "Gespeicherte Sprache löschen", "fr": "Effacer la langue enregistrée"},
  "Idioma guardado eliminado. El idioma de esta página no cambia.":{"en": "Saved language cleared. The language of this page stays the same.", "de": "Gespeicherte Sprache gelöscht. Die Sprache dieser Seite bleibt unverändert.", "fr": "Langue enregistrée effacée. La langue de cette page reste inchangée."},
  "No se pudo acceder al almacenamiento local.":{"en": "Local storage could not be accessed.", "de": "Auf den lokalen Speicher konnte nicht zugegriffen werden.", "fr": "Impossible d’accéder au stockage local."},
  "Esta web es una demostración de la galería ANVINEZ.":{"en": "This website is a demonstration of the ANVINEZ gallery.", "de": "Diese Website ist eine Demo der ANVINEZ-Galerie.", "fr": "Ce site est une démonstration de la galerie ANVINEZ."},
  "Los formularios de contacto y newsletter no envían ni guardan los datos introducidos en esta versión.":{"en": "Contact and newsletter forms do not send or save the data entered in this version.", "de": "Kontakt- und Newsletterformulare senden oder speichern die eingegebenen Daten in dieser Version nicht.", "fr": "Les formulaires de contact et de newsletter n’envoient ni ne conservent les données saisies dans cette version."},
  "Los enlaces de correo, teléfono y redes sociales abren servicios externos que gestionan sus propios datos.":{"en": "Email, phone and social media links open external services that manage their own data.", "de": "E-Mail-, Telefon- und Social-Media-Links öffnen externe Dienste, die ihre eigenen Daten verwalten.", "fr": "Les liens e-mail, téléphone et réseaux sociaux ouvrent des services externes qui gèrent leurs propres données."},
  "Antes del lanzamiento se incorporará la información definitiva de privacidad y del titular de la web.":{"en": "The final privacy and website owner information will be added before launch.", "de": "Die endgültigen Datenschutz- und Betreiberinformationen werden vor dem Start ergänzt.", "fr": "Les informations définitives sur la confidentialité et le propriétaire du site seront ajoutées avant le lancement."},
  "Pendiente de configurar":{en:"Not configured yet",de:"Noch nicht eingerichtet",fr:"Pas encore configuré"},
  "Teléfono":{en:"Phone",de:"Telefon",fr:"Téléphone"},
  "Disponible cuando la galería esté publicada.":{en:"Available when the gallery is published.",de:"Verfügbar, sobald die Galerie veröffentlicht ist.",fr:"Disponible dès la publication de la galerie."},
  "¿Te interesa alguna obra?": {en:"Interested in an artwork?",de:"Interessieren Sie sich für ein Werk?",fr:"Une œuvre vous intéresse ?"},
  "Ponte en contacto": {en:"Get in touch",de:"Kontakt aufnehmen",fr:"Nous contacter"},
  "Redes sociales": {en:"Social media",de:"Soziale Medien",fr:"Réseaux sociaux"},
  "Compartir galería": {en:"Share the gallery",de:"Galerie teilen",fr:"Partager la galerie"},
  "Compartir galería en Facebook": {en:"Share the gallery on Facebook",de:"Galerie auf Facebook teilen",fr:"Partager la galerie sur Facebook"},
  "Compartir galería por WhatsApp": {en:"Share the gallery via WhatsApp",de:"Galerie über WhatsApp teilen",fr:"Partager la galerie via WhatsApp"},
  "Todos los derechos reservados.": {en:"All rights reserved.",de:"Alle Rechte vorbehalten.",fr:"Tous droits réservés."},
  "Volver arriba": {en:"Back to top",de:"Nach oben",fr:"Haut de page"},
  "Si te interesa adquirir una obra o conocer su disponibilidad, puedes escribirnos desde aquí.": {en:"If you would like to acquire a work or ask about its availability, you can get in touch here.",de:"Wenn Sie ein Werk erwerben oder sich nach seiner Verfügbarkeit erkundigen möchten, können Sie uns hier schreiben.",fr:"Si vous souhaitez acquérir une œuvre ou connaître sa disponibilité, vous pouvez nous écrire ici."},

"ANVINEZ · más allá de lo visible. Galería digital de pintura.": {en:"ANVINEZ · beyond the visible. Digital painting gallery.",de:"ANVINEZ · jenseits des Sichtbaren. Digitale Gemäldegalerie.",fr:"ANVINEZ · au-delà du visible. Galerie numérique de peinture."},
"El arte empieza con una conversación.": {"en": "Art begins with a conversation.", "de": "Kunst beginnt mit einem Gespräch.", "fr": "L’art commence par une conversation."}, "Obras visibles:": {"en": "Visible artworks:", "de": "Sichtbare Werke:", "fr": "Œuvres visibles :"},
"Filtrar obras": {"en": "Filter artworks", "de": "Werke filtern", "fr": "Filtrer les œuvres"},
"Buscar obras": {"en": "Search artworks", "de": "Werke suchen", "fr": "Rechercher des œuvres"},
"Título o descripción": {"en": "Title or description", "de": "Titel oder Beschreibung", "fr": "Titre ou description"},
"Todas": {"en": "All", "de": "Alle", "fr": "Toutes"},
"Todos": {"en": "All", "de": "Alle", "fr": "Tous"},
"Limpiar filtros": {"en": "Clear filters", "de": "Filter zurücksetzen", "fr": "Effacer les filtres"},

  "Inicio": {
    "en": "Home",
    "de": "Startseite",
    "fr": "Accueil"
  },
  "Menú": {
    "en": "Menu",
    "de": "Menü",
    "fr": "Menu"
  },
  "Explorar": {
    "en": "Explore",
    "de": "Entdecken",
    "fr": "Explorer"
  },
  "Abrir menú de ANVINEZ": {
    "en": "Open ANVINEZ menu",
    "de": "ANVINEZ-Menü öffnen",
    "fr": "Ouvrir le menu ANVINEZ"
  },
  "Abrir menú": {
    "en": "Open menu",
    "de": "Menü öffnen",
    "fr": "Ouvrir le menu"
  },
  "Cerrar menú": {
    "en": "Close menu",
    "de": "Menü schließen",
    "fr": "Fermer le menu"
  },
  "ANVINEZ, inicio": {
    "en": "ANVINEZ, home",
    "de": "ANVINEZ, Startseite",
    "fr": "ANVINEZ, accueil"
  },
  "Navegación principal": {
    "en": "Main navigation",
    "de": "Hauptnavigation",
    "fr": "Navigation principale"
  },
  "Fragmentos del artista": {
    "en": "Artist fragments",
    "de": "Fragmente des Künstlers",
    "fr": "Fragments de l’artiste"
  },
  "Galería": {
    "en": "Gallery",
    "de": "Galerie",
    "fr": "Galerie"
  },
  "Contacto": {
    "en": "Contact",
    "de": "Kontakt",
    "fr": "Contact"
  },
  "más allá de lo visible": {
    "en": "beyond the visible",
    "de": "jenseits des Sichtbaren",
    "fr": "au-delà du visible"
  },
  "Más allá de lo visible": {
    "en": "Beyond the visible",
    "de": "Jenseits des Sichtbaren",
    "fr": "Au-delà du visible"
  },
  "Galería de obras": {
    "en": "Art gallery",
    "de": "Kunstgalerie",
    "fr": "Galerie d’œuvres"
  },
  "Distintas formas de mirar, distintas formas de expresar.": {
    "en": "Different ways of seeing, different ways of expressing.",
    "de": "Unterschiedliche Sichtweisen, unterschiedliche Ausdrucksformen.",
    "fr": "Différentes façons de voir, différentes façons de s’exprimer."
  },
  "Explorar por técnica": {
    "en": "Explore by technique",
    "de": "Nach Technik entdecken",
    "fr": "Explorer par technique"
  },
  "Ver todas": {
    "en": "See all",
    "de": "Alle anzeigen",
    "fr": "Tout voir"
  },
  "Selección de obras": {
    "en": "Selected works",
    "de": "Ausgewählte Werke",
    "fr": "Sélection d’œuvres"
  },
  "Ver apartado": {
    "en": "View section",
    "de": "Bereich ansehen",
    "fr": "Voir la section"
  },
  "Una pintura puede decir mucho sin necesidad de palabras.": {
    "en": "A painting can say a great deal without words.",
    "de": "Ein Gemälde kann viel sagen, ohne Worte zu benötigen.",
    "fr": "Une peinture peut dire beaucoup sans mots."
  },
  "Descubrir ↗": {
    "en": "Discover ↗",
    "de": "Entdecken ↗",
    "fr": "Découvrir ↗"
  },
  "Nuevas obras": {
    "en": "New works",
    "de": "Neue Werke",
    "fr": "Nouvelles œuvres"
  },
  "Recibe las novedades de la galería en tu correo.": {
    "en": "Receive gallery updates by email.",
    "de": "Erhalte Neuigkeiten der Galerie per E-Mail.",
    "fr": "Recevez les nouveautés de la galerie par e-mail."
  },
  "Correo electrónico": {
    "en": "Email",
    "de": "E-Mail",
    "fr": "Adresse e-mail"
  },
  "Tu correo electrónico": {
    "en": "Your email",
    "de": "Deine E-Mail-Adresse",
    "fr": "Votre adresse e-mail"
  },
  "Suscribirme": {
    "en": "Subscribe",
    "de": "Abonnieren",
    "fr": "S’abonner"
  },
  "Las suscripciones estarán disponibles próximamente.": {
    "en": "Subscriptions will be available soon.",
    "de": "Abonnements sind demnächst verfügbar.",
    "fr": "Les abonnements seront bientôt disponibles."
  },
  "Apartado no encontrado": {
    "en": "Section not found",
    "de": "Bereich nicht gefunden",
    "fr": "Section introuvable"
  },
  "Volver al inicio": {
    "en": "Back to home",
    "de": "Zur Startseite",
    "fr": "Retour à l’accueil"
  },
  "Índice de colecciones": {
    "en": "Collection index",
    "de": "Sammlungsübersicht",
    "fr": "Index des collections"
  },
  "Colecciones": {
    "en": "Collections",
    "de": "Sammlungen",
    "fr": "Collections"
  },
  "Obras sueltas": {
    "en": "Individual works",
    "de": "Einzelwerke",
    "fr": "Œuvres individuelles"
  },
  "Sin obras en esta selección.": {
    "en": "No works in this selection.",
    "de": "Keine Werke in dieser Auswahl.",
    "fr": "Aucune œuvre dans cette sélection."
  },
  "Anterior": {
    "en": "Previous",
    "de": "Zurück",
    "fr": "Précédente"
  },
  "Siguiente": {
    "en": "Next",
    "de": "Weiter",
    "fr": "Suivante"
  },
  "Otras obras de la misma técnica": {
    "en": "Other works in this technique",
    "de": "Weitere Werke dieser Technik",
    "fr": "Autres œuvres de cette technique"
  },
  "Colección": {
    "en": "Collection",
    "de": "Sammlung",
    "fr": "Collection"
  },
  "Técnica": {
    "en": "Technique",
    "de": "Technik",
    "fr": "Technique"
  },
  "Dimensiones": {
    "en": "Dimensions",
    "de": "Maße",
    "fr": "Dimensions"
  },
  "Soporte": {
    "en": "Support",
    "de": "Malgrund",
    "fr": "Support"
  },
  "Año": {
    "en": "Year",
    "de": "Jahr",
    "fr": "Année"
  },
  "Estado": {
    "en": "Status",
    "de": "Status",
    "fr": "Statut"
  },
  "Precio": {
    "en": "Price",
    "de": "Preis",
    "fr": "Prix"
  },
  "Disponible": {
    "en": "Available",
    "de": "Verfügbar",
    "fr": "Disponible"
  },
  "Reservada": {
    "en": "Reserved",
    "de": "Reserviert",
    "fr": "Réservée"
  },
  "Vendida": {
    "en": "Sold",
    "de": "Verkauft",
    "fr": "Vendue"
  },
  "Precio a consultar": {
    "en": "Price on request",
    "de": "Preis auf Anfrage",
    "fr": "Prix sur demande"
  },
  "Cerrar ficha": {
    "en": "Close artwork details",
    "de": "Werkdetails schließen",
    "fr": "Fermer la fiche"
  },
  "Volver a la galería": {
    "en": "Back to gallery",
    "de": "Zur Galerie",
    "fr": "Retour à la galerie"
  },
  "Ampliar": {
    "en": "Zoom in",
    "de": "Vergrößern",
    "fr": "Agrandir"
  },
  "Ampliar imagen": {
    "en": "Enlarge image",
    "de": "Bild vergrößern",
    "fr": "Agrandir l’image"
  },
  "Ficha técnica": {
    "en": "Artwork details",
    "de": "Werkdaten",
    "fr": "Fiche technique"
  },
  "Me interesa esta obra": {
    "en": "I’m interested in this work",
    "de": "Ich interessiere mich für dieses Werk",
    "fr": "Cette œuvre m’intéresse"
  },
  "Compartir": {
    "en": "Share",
    "de": "Teilen",
    "fr": "Partager"
  },
  "Copiar enlace": {
    "en": "Copy link",
    "de": "Link kopieren",
    "fr": "Copier le lien"
  },
  "Abrir página": {
    "en": "Open page",
    "de": "Seite öffnen",
    "fr": "Ouvrir la page"
  },
  "Detalle": {
    "en": "Detail",
    "de": "Detail",
    "fr": "Détail"
  },
  "Obra no encontrada": {
    "en": "Artwork not found",
    "de": "Werk nicht gefunden",
    "fr": "Œuvre introuvable"
  },
  "Explorar la galería": {
    "en": "Explore the gallery",
    "de": "Galerie entdecken",
    "fr": "Explorer la galerie"
  },
  "Hablemos de arte.": {
    "en": "Let’s talk about art.",
    "de": "Sprechen wir über Kunst.",
    "fr": "Parlons d’art."
  },
  "Para consultar una obra o realizar una consulta general.": {
    "en": "For artwork enquiries or general questions.",
    "de": "Für Fragen zu einem Werk oder allgemeine Anfragen.",
    "fr": "Pour toute question sur une œuvre ou demande générale."
  },
  "Abrir formulario ↗": {
    "en": "Open form ↗",
    "de": "Formular öffnen ↗",
    "fr": "Ouvrir le formulaire ↗"
  },
  "Correo e Instagram pendientes de confirmar.": {
    "en": "Email and Instagram details to be confirmed.",
    "de": "E-Mail und Instagram werden noch bestätigt.",
    "fr": "E-mail et Instagram à confirmer."
  },
  "Cerrar": {
    "en": "Close",
    "de": "Schließen",
    "fr": "Fermer"
  },
  "Cerrar consulta": {
    "en": "Close enquiry",
    "de": "Anfrage schließen",
    "fr": "Fermer la demande"
  },
  "Consulta por": {
    "en": "Enquiry about",
    "de": "Anfrage zu",
    "fr": "Demande concernant"
  },
  "Consulta general": {
    "en": "General enquiry",
    "de": "Allgemeine Anfrage",
    "fr": "Demande générale"
  },
  "Nombre": {
    "en": "First name",
    "de": "Vorname",
    "fr": "Prénom"
  },
  "Apellidos": {
    "en": "Last name",
    "de": "Nachname",
    "fr": "Nom"
  },
  "Teléfono (opcional)": {
    "en": "Phone (optional)",
    "de": "Telefon (optional)",
    "fr": "Téléphone (facultatif)"
  },
  "Mensaje": {
    "en": "Message",
    "de": "Nachricht",
    "fr": "Message"
  },
  "Me gustaría conocer más detalles…": {
    "en": "I would like to know more…",
    "de": "Ich würde gerne mehr erfahren…",
    "fr": "J’aimerais en savoir plus…"
  },
  "Formulario de prueba. En esta fase no se envían ni guardan datos.": {
    "en": "Demo form. No data is sent or saved at this stage.",
    "de": "Testformular. Es werden derzeit keine Daten gesendet oder gespeichert.",
    "fr": "Formulaire de démonstration. Aucune donnée n’est envoyée ni enregistrée."
  },
  "Probar formulario ↗": {
    "en": "Test form ↗",
    "de": "Formular testen ↗",
    "fr": "Tester le formulaire ↗"
  },
  "Validación correcta. No se ha enviado ningún mensaje.": {
    "en": "Validation successful. No message was sent.",
    "de": "Validierung erfolgreich. Es wurde keine Nachricht gesendet.",
    "fr": "Validation réussie. Aucun message n’a été envoyé."
  },
  "Cambiar fondo": {
    "en": "Change background",
    "de": "Hintergrund wechseln",
    "fr": "Changer le fond"
  },
  "Ocultar controles": {
    "en": "Hide controls",
    "de": "Bedienelemente ausblenden",
    "fr": "Masquer les commandes"
  },
  "Cerrar ampliación": {
    "en": "Close viewer",
    "de": "Bildansicht schließen",
    "fr": "Fermer la visionneuse"
  },
  "Imagen ampliable. Usa los botones, la rueda o dos dedos": {
    "en": "Zoomable image. Use buttons, wheel or two fingers",
    "de": "Zoombares Bild. Tasten, Mausrad oder zwei Finger verwenden",
    "fr": "Image agrandissable. Utilisez les boutons, la molette ou deux doigts"
  },
  "Mostrar controles": {
    "en": "Show controls",
    "de": "Bedienelemente anzeigen",
    "fr": "Afficher les commandes"
  },
  "Foto anterior": {
    "en": "Previous photo",
    "de": "Vorheriges Foto",
    "fr": "Photo précédente"
  },
  "Reducir": {
    "en": "Zoom out",
    "de": "Verkleinern",
    "fr": "Réduire"
  },
  "Ajustar imagen": {
    "en": "Fit image",
    "de": "Bild einpassen",
    "fr": "Ajuster l’image"
  },
  "Ajustar": {
    "en": "Fit",
    "de": "Einpassen",
    "fr": "Ajuster"
  },
  "Foto siguiente": {
    "en": "Next photo",
    "de": "Nächstes Foto",
    "fr": "Photo suivante"
  },
  "Enlace copiado.": {
    "en": "Link copied.",
    "de": "Link kopiert.",
    "fr": "Lien copié."
  },
  "Enlace de la obra": {
    "en": "Artwork link",
    "de": "Werklink",
    "fr": "Lien de l’œuvre"
  },
  "Cerrar compartir": {
    "en": "Close sharing",
    "de": "Teilen schließen",
    "fr": "Fermer le partage"
  },
  "Compartir obra": {
    "en": "Share artwork",
    "de": "Werk teilen",
    "fr": "Partager l’œuvre"
  },
  "Compartir desde el dispositivo ↗": {
    "en": "Share from your device ↗",
    "de": "Über das Gerät teilen ↗",
    "fr": "Partager depuis l’appareil ↗"
  },
  "Correo electrónico ↗": {
    "en": "Email ↗",
    "de": "E-Mail ↗",
    "fr": "E-mail ↗"
  },
  "Para Instagram, copia el enlace o utiliza el menú del dispositivo si está disponible.": {
    "en": "For Instagram, copy the link or use your device’s share menu if available.",
    "de": "Für Instagram den Link kopieren oder das Teilen-Menü des Geräts verwenden.",
    "fr": "Pour Instagram, copiez le lien ou utilisez le menu de partage de l’appareil."
  },
  "No se ha podido abrir el menú. Puedes copiar el enlace.": {
    "en": "Could not open the share menu. You can copy the link.",
    "de": "Das Menü konnte nicht geöffnet werden. Du kannst den Link kopieren.",
    "fr": "Impossible d’ouvrir le menu. Vous pouvez copier le lien."
  },
  "Ver obra:": {
    "en": "View artwork:",
    "de": "Werk ansehen:",
    "fr": "Voir l’œuvre :"
  },
  "Saltar al contenido": {
    "en": "Skip to content",
    "de": "Zum Inhalt springen",
    "fr": "Aller au contenu"
  },
  "Idioma": {
    "en": "Language",
    "de": "Sprache",
    "fr": "Langue"
  },
  "Óleo": {
    "en": "Oil painting",
    "de": "Ölmalerei",
    "fr": "Huile"
  },
  "Acuarela": {
    "en": "Watercolour",
    "de": "Aquarell",
    "fr": "Aquarelle"
  },
  "Técnica Mixta": {
    "en": "Mixed media",
    "de": "Mischtechnik",
    "fr": "Technique mixte"
  },
  "Bolígrafo": {
    "en": "Ballpoint pen",
    "de": "Kugelschreiber",
    "fr": "Stylo bille"
  },
  "Colección de ejemplo": {
    "en": "Example collection",
    "de": "Beispielsammlung",
    "fr": "Collection d’exemple"
  },
  "Una pintura puede decir mucho sin necesidad de palabras. El color, la materia y el trazo son otras formas de mirar lo que nos rodea.": {
    "en": "A painting can say a great deal without words. Colour, material and stroke are other ways of looking at the world around us.",
    "de": "Ein Gemälde kann viel sagen, ohne Worte zu benötigen. Farbe, Material und Strich sind andere Möglichkeiten, unsere Umgebung zu betrachten.",
    "fr": "Une peinture peut dire beaucoup sans mots. La couleur, la matière et le trait sont d’autres façons de regarder ce qui nous entoure."
  },
  "ANVINEZ es un espacio dedicado a la pintura, en el que conviven diferentes técnicas y maneras de representar lo visible. Cada obra invita a detenerse, acercarse y descubrir aquello que una primera mirada puede pasar por alto.": {
    "en": "ANVINEZ is a space dedicated to painting, where different techniques and ways of representing the visible coexist. Each work invites us to pause, come closer and discover what a first glance might miss.",
    "de": "ANVINEZ ist ein der Malerei gewidmeter Raum, in dem verschiedene Techniken und Darstellungsweisen des Sichtbaren zusammenkommen. Jedes Werk lädt dazu ein, innezuhalten, näher zu treten und zu entdecken, was ein erster Blick übersehen könnte.",
    "fr": "ANVINEZ est un espace dédié à la peinture, où coexistent différentes techniques et façons de représenter le visible. Chaque œuvre invite à s’arrêter, à s’approcher et à découvrir ce qu’un premier regard pourrait manquer."
  }
};
const languages={es:'Español',en:'English',de:'Deutsch',fr:'Français'};
const key='anvinez.idioma.v1';
const valid=l=>Object.prototype.hasOwnProperty.call(languages,l);
let lang='es';try{const q=new URLSearchParams(location.search).get('lang');if(valid(q))lang=q;else {const saved=localStorage.getItem(key);if(valid(saved))lang=saved;}if(valid(q))localStorage.setItem(key,q);}catch{}
const tr=s=>dictionary[s]?.[lang]??s;
const builtIn=(item,type,field)=>{
 if(type==='tecnicas' && field==='nombre' && ({oleo:'Óleo',acuarela:'Acuarela',mixta:'Técnica Mixta',boligrafo:'Bolígrafo'})[item.id]===item.nombre)return tr(item.nombre);
 if(type==='colecciones' && field==='nombre' && item.id==='muestra' && item.nombre==='Colección de ejemplo')return tr(item.nombre);
 if(field==='estado'||(type==='ajustes'&&field==='subtitulo'))return tr(item[field]);if(type==='ajustes'&&field==='fragmentos'&&typeof item[field]==='string')return item[field].split(/\n\s*\n/).map(tr).join('\n\n');return item[field];
};
function content(item,type,fields){const out={...item};if(lang==='es')return out;for(const f of fields){const v=item.traducciones?.[lang]?.[f];out[f]=typeof v==='string'&&v.trim()?v:builtIn(item,type,f);}return out;}
function localized(db){return {...db,tecnicas:db.tecnicas.map(t=>content(t,'tecnicas',['nombre'])),colecciones:db.colecciones.map(c=>content(c,'colecciones',['nombre','descripcion'])),obras:db.obras.map(w=>({...content(w,'obras',['titulo','descripcion','soporte','alt','pieImagen','precio','estado']),detalles:(w.detalles||[]).map(d=>typeof d==='string'?d:content(d,'detalle',['titulo','alt','texto']))})),ajustes:content(db.ajustes||{},'ajustes',['subtitulo','fragmentos'])};}
function selector(){
  const urlFor=code=>{const url=new URL(location.href);url.searchParams.set('lang',code);return url.href.replace(/&/g,'&amp;').replace(/"/g,'&quot;');};
  return `<div class="language-switch"><button type="button" class="language-toggle" data-language-toggle aria-expanded="false" aria-controls="language-options" aria-label="${tr('Idioma')}: ${languages[lang]}"><svg class="language-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><span class="language-full" lang="${lang}">${languages[lang]}</span><span class="language-short" aria-hidden="true">${lang.toUpperCase()}</span></button><div class="language-options" id="language-options" hidden><p>${tr('Idioma')}</p>${Object.entries(languages).map(([code,name])=>`<a href="${urlFor(code)}" data-language-choice="${code}" lang="${code}" hreflang="${code}" ${lang===code?'aria-current="true"':''}><span>${name}</span><span class="language-option-code" aria-hidden="true">${code.toUpperCase()}${lang===code?' ✓':''}</span></a>`).join('')}</div></div>`;
}
function closeSelector(focus=false){const toggle=document.querySelector('[data-language-toggle]'),panel=document.querySelector('#language-options');if(!toggle||!panel)return;panel.hidden=true;toggle.setAttribute('aria-expanded','false');if(focus)toggle.focus();}
function install(){
 document.documentElement.lang=lang;
 const skip=document.querySelector('.skip');if(skip)skip.textContent=tr('Saltar al contenido');
 document.addEventListener('click',e=>{
   const toggle=e.target.closest('[data-language-toggle]');
   if(toggle){const panel=document.getElementById('language-options');if(!panel)return;if(!panel.hidden){closeSelector();return;}panel.hidden=false;toggle.setAttribute('aria-expanded','true');return;}
   if(!e.target.closest('.language-switch'))closeSelector();
 });
 document.addEventListener('keydown',e=>{const panel=document.getElementById('language-options');if(!panel||panel.hidden)return;if(e.key==='Escape'){e.preventDefault();closeSelector(true);}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!e.target.closest('.language-switch'))return;e.preventDefault();const links=[...panel.querySelectorAll('a')],index=links.indexOf(document.activeElement);links[index<0?(e.key==='ArrowDown'?0:links.length-1):(index+(e.key==='ArrowDown'?1:-1)+links.length)%links.length].focus();}});
 document.addEventListener('focusin',e=>{if(!e.target.closest('.language-switch'))closeSelector();});
}
window.AnvinezI18n={lang,languages,tr,localized,selector,install,closeSelector};
})();
