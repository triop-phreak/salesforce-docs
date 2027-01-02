---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64caa0396b3f46274f82827851859bdfbf67ce5fcd83eecd3e001b6f449c131d
title: Permutation parfaite
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 910a6a38d75fd8b0bd3f22ab01e918a744051334d2c8f0601e7447664c2ba3c3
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

![Un graphique qui affiche le profit par région et par produit, segmentés par marché.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/pivot1.png)