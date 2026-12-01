# Portrait ASCII (React + Vite)

Un écran d’accueil « Ouvrir » (qui lance la musique), puis son visage qui se forme en caractères et se révèle en couleur sous le doigt.

## 1. Lancer
```bash
npm install
npm run dev        # test en local
```

## 2. Déployer sur Vercel
1. Mets le dossier sur GitHub (nouveau dépôt, `git push`).
2. vercel.com → **Add New Project** → importe le dépôt.
3. Vercel détecte Vite tout seul (Build : `npm run build`, Output : `dist`) → **Deploy**.
4. Pour modifier plus tard : change un fichier, `git push`, Vercel redéploie.

## 3. Où changer quoi
| Je veux changer…                       | Fichier          | Quoi modifier                              |
|----------------------------------------|------------------|--------------------------------------------|
| Le texte et le bouton d’accueil        | `src/config.js`  | `splashText`, `splashButton`               |
| Les phrases qui défilent               | `src/config.js`  | `lines`, `lineSeconds`                     |
| La musique (fichier, volume)           | `src/config.js`  | `music`, `musicVolume` (+ `public/music.mp3`) |
| Le délai avant la photo suivante       | `src/config.js`  | `portraitSeconds`                          |
| Le message                             | `src/config.js`  | `letterButton`, `letter`, `signature`      |
| Les photos                             | `src/config.js`  | `portraits` (+ dossier `public/portraits`) |
| Les couleurs                           | `src/style.css`  | bloc `:root` tout en haut                  |
| La police                              | `index.html` + `src/style.css` | lien Google Fonts / `font-family` |
| La finesse des caractères              | `src/ascii.js`   | `CELL` (plus petit = plus fin)             |
| La zone repoussée par le doigt         | `src/ascii.js`   | `PUSH_RADIUS`                              |
| La taille de la lentille de couleur    | `src/ascii.js`   | `const R = ...`                            |

> **Changer un texte :** ouvre `src/config.js`, remplace ce qui est entre guillemets `"..."`, enregistre.

## 4. Pourquoi un écran « Ouvrir » ?
Les navigateurs (surtout sur téléphone) **interdisent de lancer du son sans un toucher**. Le code essaie quand même de lancer la musique à l’ouverture ; si c’est refusé, l’écran « Ouvrir » attend un toucher, puis lance la musique **et** la page en même temps. C’est la seule méthode fiable.

## 5. Le code, fichier par fichier
- **`src/config.js`** : un seul objet `CONFIG` avec tous les textes, la musique et les photos.
- **`src/main.jsx`** : monte `App` dans la page. Rien à modifier.
- **`src/App.jsx`** : la page (React). Quatre effets :
  1. *Musique* : crée un lecteur `Audio` avec `loop = true` (recommence à la fin) et tente de jouer.
  2. *Phrases* : change de phrase toutes les `lineSeconds` secondes.
  3. *Portrait* : après l’accueil, charge les deux images et lance `startAscii` (relancé à chaque changement de photo).
  4. *Photo suivante* : après `portraitSeconds`, passe à la photo suivante (en pause pendant le message).
  Le `return` dessine : l’accueil, le bouton ♪, la phrase, le portrait, les miniatures, le bouton du message.
- **`src/ascii.js`** : l’effet. Photo réduite en grille → un caractère par pixel (clair = `@`, sombre = espace) → particules avec ressort et frottement → le doigt repousse les caractères → une lentille découpe le visage en couleur → fonction de nettoyage.
- **`src/style.css`** : couleurs en variables (`--bg`, `--text`, `--accent`…), police Nunito, animations douces.
- **`public/`** : `music.mp3` et `portraits/` (`pX_gray.webp` = caractères, `pX_face.webp` = couleur à fond transparent).
