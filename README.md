# 🎸 Guitar Tetrachords - Application d'Apprentissage des Gammes

Une application React Native interactive pour aider les guitaristes à comprendre et visualiser les gammes musicales à travers le concept des tétracordes.

## Concept

L'application utilise une métaphore visuelle innovante : les **tétracordes sont représentés comme des wagons de train** avec quatre roues. L'espacement entre les roues correspond aux intervalles musicaux :
- Grande distance = Ton (2 demi-tons)
- Petite distance = Demi-ton (1 demi-ton)

Les utilisateurs peuvent glisser-déposer ces "wagons" sur les cordes d'un manche de guitare virtuel pour :
- Entendre les notes du tétracorde
- Visualiser les intervalles sur le manche
- Combiner deux tétracordes pour former des gammes complètes
- Comprendre la structure interne des gammes

## Fonctionnalités

### 🎵 Tétracordes Disponibles
- **Majeur** (T-T-½T) : Sonorité joyeuse et lumineuse
- **Mineur** (T-½T-T) : Sonorité mélancolique et douce
- **Harmonique** (½T-T½-½T) : Sonorité orientale et exotique
- **Phrygien** (½T-T-T) : Sonorité espagnole et flamenco

### 🎸 Interface Interactive
- Manche de guitare virtuel avec 6 cordes (accordage standard E-A-D-G-B-E)
- Drag & drop intuitif des tétracordes
- Animations des roues lors de la lecture des notes
- Détection automatique des gammes formées

### 📚 Pédagogie
- Guide complet sur les tétracordes et leur utilisation
- Explication de 5 gammes principales formées par combinaison
- Visualisation claire des intervalles sur le manche

## Installation

1. Cloner le projet et naviguer dans le dossier :
```bash
cd guitar-tetrachords
```

2. Installer les dépendances :
```bash
npm install
```

3. Lancer l'application :

Pour iOS :
```bash
npm run ios
```

Pour Android :
```bash
npm run android
```

Pour le web :
```bash
npm run web
```

## Structure du Projet

```
guitar-tetrachords/
├── App.js                          # Composant principal
├── components/
│   ├── TetrachordWagon.js          # Wagon visuel avec roues
│   ├── DraggableTetrachord.js      # Wrapper drag & drop
│   └── GuitarFretboard.js          # Manche de guitare
├── constants/
│   └── tetrachords.js              # Données des tétracordes et gammes
├── utils/
│   └── audioHelper.js              # Gestion audio et lecture des notes
└── docs/
    └── guide-tetracordes.md        # Documentation pédagogique
```

## Gammes Supportées

L'application reconnaît automatiquement ces gammes :

1. **Gamme Majeure** : Majeur + Majeur
2. **Mineure Naturelle** : Mineur + Mineur
3. **Mineure Harmonique** : Mineur + Harmonique
4. **Phrygienne** : Phrygien + Phrygien
5. **Mixolydienne** : Majeur + Mineur

## Technologies Utilisées

- **React Native** : Framework mobile multiplateforme
- **Expo** : Toolchain pour React Native
- **react-native-reanimated** : Animations fluides
- **react-native-gesture-handler** : Gestion du drag & drop
- **expo-av** : Lecture audio

## Comment Utiliser l'Application

1. **Choisissez un tétracorde** dans la palette en bas de l'écran
2. **Glissez-le** sur une des 6 cordes du manche
3. **Écoutez** les 4 notes se jouer automatiquement
4. **Ajoutez un deuxième tétracorde** pour former une gamme
5. **L'application détecte** si vous avez formé une gamme connue
6. **Jouez la gamme complète** en appuyant sur le bouton

## Prochaines Améliorations

- [ ] Intégration de vrais samples audio de guitare
- [ ] Mode d'entraînement avec quiz
- [ ] Positionnement libre des tétracordes sur le manche (différentes cases)
- [ ] Support de différents accordages (Drop D, DADGAD, etc.)
- [ ] Enregistrement de progressions personnalisées
- [ ] Métronome intégré pour la pratique

## Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou proposer une pull request.

## Licence

MIT

## Auteur

Application créée pour aider les guitaristes à mieux comprendre la théorie musicale à travers une approche visuelle et interactive.

---

Bon apprentissage et amusez-vous bien ! 🎶
