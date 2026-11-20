/* Catalogue de démonstration — à remplacer par les vrais articles.
   Ajouter / modifier / supprimer un produit : éditez uniquement ce fichier.
   price: nombre en FCFA, ou null => « Prix sur demande ».
   available: true | false | null (null => « Disponibilité à confirmer »). */
window.CATEGORIES = [
  { id: "vaisselle", name: "Vaisselle", image: "assets/images/categories/vaisselle.jpg", alt: "Assiettes, tasses et bols" },
  { id: "ustensiles", name: "Ustensiles de cuisine", image: "assets/images/categories/ustensiles.jpg", alt: "Cuillères, louches et spatules" },
  { id: "marmites", name: "Marmites et casseroles", image: "assets/images/categories/marmites.jpg", alt: "Marmites et casseroles en inox" },
  { id: "electromenager", name: "Petit électroménager", image: "assets/images/categories/electromenager.jpg", alt: "Bouilloire et appareils de cuisine" },
  { id: "seaux", name: "Seaux et bassines", image: "assets/images/products/bassine.svg", alt: "Seaux et bassines" },
  { id: "accessoires", name: "Accessoires ménagers", image: "assets/images/categories/accessoires.jpg", alt: "Accessoires pour la maison" }
];

window.PRODUCTS = [
  { id: 1, name: "Service de tasses", category: "vaisselle", description: "Ensemble de tasses avec soucoupes pour le thé et le café.", price: null, image: "assets/images/products/service-tasses.jpg", available: null },
  { id: 2, name: "Ensemble d'assiettes", category: "vaisselle", description: "Assiettes plates et creuses pour le quotidien et les repas en famille.", price: null, image: "assets/images/products/assiettes.jpg", available: null },
  { id: 3, name: "Verres", category: "vaisselle", description: "Lot de verres pour l'eau, les jus et les boissons.", price: null, image: "assets/images/products/verres.jpg", available: null },
  { id: 4, name: "Vaisselle assortie", category: "vaisselle", description: "Assiettes, bols et plats pour dresser la table au quotidien.", price: null, image: "assets/images/products/vaisselle-assortie.jpg", available: null },
  { id: 6, name: "Lot de cuillères", category: "ustensiles", description: "Cuillères en inox pour la table au quotidien.", price: null, image: "assets/images/products/lot-cuilleres.jpg", available: null },
  { id: 7, name: "Ustensiles de cuisine", category: "ustensiles", description: "Louche, spatule, fouet et autres ustensiles utiles en cuisine.", price: null, image: "assets/images/products/ustensiles.jpg", available: null },
  { id: 8, name: "Marmite", category: "marmites", description: "Marmite pour la cuisson de grandes quantités.", price: null, image: "assets/images/products/marmite.jpg", available: null },
  { id: 9, name: "Casserole", category: "marmites", description: "Casserole avec couvercle pour la cuisson de tous les jours.", price: null, image: "assets/images/products/casserole.jpg", available: null },
  { id: 10, name: "Bouilloire électrique", category: "electromenager", description: "Bouilloire électrique pour chauffer l'eau rapidement.", price: null, image: "assets/images/products/bouilloire.jpg", available: null },
  { id: 11, name: "Bassine", category: "seaux", description: "Bassine robuste pour le ménage, le linge et le rangement.", price: null, image: "assets/images/products/bassine.svg", available: null },
  { id: 12, name: "Seau", category: "seaux", description: "Seau pratique pour l'entretien de la maison.", price: null, image: "assets/images/products/seau.svg", available: null }
];

/* Galerie : modifiez les images ici */
window.GALLERY = [
  { image: "assets/images/gallery/g1.jpg", alt: "Ustensiles de cuisine suspendus", size: "tall" },
  { image: "assets/images/gallery/g2.jpg", alt: "Table dressée avec un service de table", size: "wide" },
  { image: "assets/images/gallery/g3.jpg", alt: "Articles ménagers rangés sur des étagères", size: "" },
  { image: "assets/images/gallery/g4.jpg", alt: "Équipements de cuisine sur un plan de travail", size: "wide" },
  { image: "assets/images/gallery/g5.jpg", alt: "Paniers et objets de rangement", size: "tall" }
];

