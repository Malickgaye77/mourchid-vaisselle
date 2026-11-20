# MOURCHID VAISSELLE — Site vitrine

Site statique (HTML5, CSS3, JavaScript vanilla), sans backend ni base de données.

## Lancer le site
Double-cliquez sur `index.html` (ou lancez `python -m http.server` puis ouvrez http://localhost:8000). Les polices Google nécessitent Internet ; sans connexion, des polices de secours s'affichent.

## Modifier les coordonnées / numéros WhatsApp
Éditez `js/config.js` : `phoneMain` (WhatsApp principal), `phoneSecond`, `address`, `city`, textes, messages WhatsApp. Tout le site se met à jour.
Pour la carte : dans Google Maps, « Partager » > « Intégrer une carte », copiez l'URL du `src` dans `mapEmbedUrl`. Tant qu'il est vide, un bouton « Ouvrir dans Google Maps » est affiché.

## Ajouter / modifier / supprimer un produit
Éditez `js/products.js` (tableau `PRODUCTS`) : `id`, `name`, `category` (id d'une catégorie), `description`, `price` (nombre en FCFA ou `null` = « Prix sur demande »), `image`, `available` (`true`, `false` ou `null`).

## Remplacer les images
Les images actuelles sont des visuels illustratifs de démonstration, pas les vrais articles du magasin ; certaines images sont réutilisées et les seaux/bassines sont des illustrations SVG (`assets/images/products/seau.svg`, `bassine.svg`) à remplacer par de vraies photos. Remplacez les fichiers dans `assets/images/` (hero, categories, products, gallery) en gardant les noms, ou changez les chemins dans `js/products.js`. Préférez des JPG/WebP de moins de 200 Ko.

## Note
Le dossier `references/` est prévu pour la capture Chefsy (`chefsy-reference.png`) ; elle n'était pas présente lors du développement, le design s'inspire donc de la description de la maquette.

