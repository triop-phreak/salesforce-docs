---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 974736d202db9c75caf65a81b629463018c3c73b9b3934bf5f50a46df9f01237
title: Permutation parfaite
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-ca/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: edaa5a4bde44eb83ecee67088a67f3be00f2ed00be10449d18f287f803f584d2
description: Understand perfect pivoting to work with cube hierarchy levels across worksheet shelves.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Permutation parfaite

**Remarque :** ce qui suit ne s’applique qu’à certaines sources de données multidimensionnelles.

Dans Tableau, la permutation parfaite désigne l’utilisation des hiérarchies selon les méthodes suivantes :

- L’utilisation de niveaux de détail variables incluant les niveaux ignorés (par exemple Pays et Ville mais pas Région).
- L’utilisation simultanée de niveaux de détail variables sur les étagères de différentes feuilles de calcul (par exemple Gamme de produits sur l’étagère Colonnes et Service produits sur l’étagère Couleur).
- L’utilisation de niveaux de détail variables hors service (par exemple, Trimestre avant année).

Par exemple, dans la vue suivante, la hiérarchie du marché est détaillée pour afficher le niveau Région sous forme de lignes et le niveau Région sous la forme de couleurs.

![Un graphique qui affiche le profit par région et par produit, segmentés par marché.](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/pivot1.png)