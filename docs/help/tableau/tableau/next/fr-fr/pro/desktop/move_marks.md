---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 008268c231149bc2960ae68d42d4f3f4ec15482cf17bced186a9ae3d49cac9d2
title: Déplacer les repères
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/pro/desktop/move_marks.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-fr/move_marks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06480a3fe67a75449963af2e16a5fa2aa9ec6a7604ba1d1ee8410d9aac7bbdfe
description: Move marks forward or backward in a dual-axis view to control overlap.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Déplacer les repères

Dans une vue à axe double contenant de nombreux repères, certains repères peuvent être masqués derrière d’autres, ce qui rend difficile de voir les détails dans votre vue. Tableau fournit une option **Déplacer les repères** pour déplacer les repères sélectionnés vers l’avant ou l’arrière, selon l’axe que vous sélectionnez.

Pour déplacer des repères vers l’avant ou vers l’arrière, faites un clic droit sur l’un des axes et sélectionnez l’une des options suivantes.

- Déplacer les repères vers l’avant
- Déplacer les repères vers l’arrière

### Exemple - Déplacer des repères vers l’avant

Dans cet exemple, supposons que vous avez une vue qui utilise le type de repère Cercle dans un axe double et qui affiche le service Sales et Profit pour chaque Catégorie.

La forme de chaque repère représente Sales et Profit, alors que la Catégorie est encodée en tant que Couleur. L’axe droit représente le repère Sales tandis que l’axe gauche représente le repère Profit.

Étant donné que les repères Profit sont devant, il est difficile de voir les repères Sales dans la catégorie Office Supplies.

Pour déplacer les repères Sales devant les repères Profit, procédez comme suit :

1. Cliquez avec le bouton droit de la souris sur l’axe Sales.
2. Sélectionnez Déplacer des repères vers l’avant depuis le menu contextuel.
    
    ![Menu contextuel de l’axe avec sélection de l’option Déplacer des repères vers l’avant.](/tableau/next/fr-fr/pro/desktop/fr-fr/Img/movemarks_front.png)
    
    En déplaçant le repère Sales vers l’avant, vous pouvez maintenant voir que les rubber bands are below $100,000 alors qu’elles étaient quasiment invisibles auparavant.
    
    ![Un nuage de points et un graphique à bulles affichant les données de profit et de ventes, classées par lignes de produits et de sous-produits. Un encadré attire l’attention sur les chiffres spécifiques relatifs aux fournitures de bureau.](/tableau/next/fr-fr/pro/desktop/fr-fr/Img/movemarks_front2.png)