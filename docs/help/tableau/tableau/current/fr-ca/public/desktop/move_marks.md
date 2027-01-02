---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 70b67474d86a2ce1db020b3a965a5eedd055ddf3b8786a9ba4f16c845c25e9a2
title: Déplacer les repères
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/move_marks.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/move_marks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0af89d58d7ab817ebc4adc96c5cc75bd9bc56c5ea3c537f34f6eb830e9768b07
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

Dans cet exemple, supposons que vous avez une vue qui utilise le type de repère Cercle dans un axe double et qui affiche le service Ventes et Profit pour chaque Catégorie.

La forme de chaque repère représente Sales et Profit, alors que la Catégorie est encodée en tant que Couleur. L’axe droit représente le repère Sales tandis que l’axe gauche représente le repère Profit.

Étant donné que les repères Profit sont devant, il est difficile de voir les repères Sales dans la catégorie Office Supplies.

Pour déplacer les repères Sales devant les repères Profit, procédez comme suit :

1. Cliquez avec le bouton droit de la souris sur l’axe Sales.
2. Sélectionnez Déplacer des repères vers l’avant depuis le menu contextuel.
    
    ![Menu contextuel de l’axe avec l’option Déplacer les repères vers l’avant sélectionnée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/movemarks_front.png)
    
    En déplaçant le repère Sales vers l’avant, vous pouvez maintenant voir que les rubber bands are below $100,000 alors qu’elles étaient quasiment invisibles auparavant.
    
    ![Un nuage de points et un graphique à bulles affichant les données de profit et de vente, classées par lignes de produits et de sous-produits. Un encadré attire l’attention sur les chiffres spécifiques pour les fournitures de bureau.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/movemarks_front2.png)