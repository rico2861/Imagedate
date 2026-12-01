// ═══════════════════════════════════════════════════════════
//  ✏️  C’EST ICI QUE TU CHANGES LES TEXTES, LA MUSIQUE ET LES PHOTOS
// ═══════════════════════════════════════════════════════════
export const CONFIG = {
  // Écran d’accueil (le toucher lance la musique : les navigateurs l’exigent)
  splashText: "Adou, attention : Rico pense à toi 25 fois par heure.",
  splashButton: "Ouvrir",

  // Phrases qui défilent doucement au-dessus du portrait
  lines: [
    "Je ne sais pas très bien dire les choses, alors j’ai écrit du code.",
    "Chaque petit caractère ici, c’est ton visage.",
    "Je pense à toi plus souvent que je ne l’avoue.",
  ],
  lineSeconds: 5, // durée d’affichage de chaque phrase

  // Musique : jouée en boucle (elle recommence quand elle se termine)
  music: "/music.mp3", // fichier dans le dossier /public
  musicVolume: 0.8,    // de 0 (muet) à 1 (max)

  // Passage automatique à la photo suivante (en secondes)
  portraitSeconds: 10,

  // Message
  letterButton: "Lire mon message",
  letterTitle: "Un petit message",
  letter: [
    "Salut Adou,",
    "Je pense à toi constamment — limite, mon cerveau devrait demander des heures supplémentaires.",
    "Je veux te rendre heureuse, et pas juste heureuse : la femme la plus heureuse du monde.",
    "Je t’aime, je t’ai aimée, et je compte continuer à t’aimer.",
    "Rico veut partager avec toi tout cet amour… même les dernières parts de pizza.",
  ],
  signature: "— Rico",
  closeButton: "Fermer",

  // Portraits : photo en gris (pour les caractères) + photo en couleur (révélée sous le doigt)
  portraits: [
    { gray: "/portraits/p1_gray.webp", color: "/portraits/p1_face.webp" },
    { gray: "/portraits/p2_gray.webp", color: "/portraits/p2_face.webp" },
    { gray: "/portraits/p3_gray.webp", color: "/portraits/p3_face.webp" },
  ],
};
