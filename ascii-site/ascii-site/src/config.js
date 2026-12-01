// ═══════════════════════════════════════════════════════════
//  ✏️  C’EST ICI QUE TU CHANGES LES TEXTES, LA MUSIQUE ET LES PHOTOS
// ═══════════════════════════════════════════════════════════
export const CONFIG = {
  // Écran d’accueil (le toucher lance la musique : les navigateurs l’exigent)
  splashText: "Adou, je fais quelque chose pour toi, sois drôle et attirant.",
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
    "Salut,",
    "Je sais, c’est un peu inattendu. J’avais envie de te dire quelque chose de sincère, et je suis plus à l’aise avec du code qu’avec des mots.",
    "Tu me fais sourire, plus que tu ne le penses.",
    "Tu n’as rien à répondre si tu ne veux pas. Je voulais juste que tu le saches.",
  ],
  signature: "— Ton prénom",
  closeButton: "Fermer",

  // Portraits : photo en gris (pour les caractères) + photo en couleur (révélée sous le doigt)
  portraits: [
    { gray: "/portraits/p1_gray.webp", color: "/portraits/p1_face.webp" },
    { gray: "/portraits/p2_gray.webp", color: "/portraits/p2_face.webp" },
    { gray: "/portraits/p3_gray.webp", color: "/portraits/p3_face.webp" },
  ],
};
