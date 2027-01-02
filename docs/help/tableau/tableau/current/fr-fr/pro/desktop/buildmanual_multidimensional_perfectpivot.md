---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aec46535ac0aa80a501bbe4de324ca98e08ad05164319e02ccafc4f644e62286
title: Permutation parfaite
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a8e122d9823e8cf90abeb9808ec9909f7b3485447b49c78139acbd0b4376b8da
description: Understand perfect pivoting to work with cube hierarchy levels across worksheet shelves.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Permutation parfaite

**Remarque** : ce qui suit ne s’applique qu’à certaines sources de données de type cube.

Dans Tableau, la permutation parfaite désigne l’utilisation des hiérarchies selon les méthodes suivantes :

- L’utilisation de niveaux de détail variables incluant les niveaux ignorés (par exemple Country et City mais pas State).
- L’utilisation simultanée de niveaux de détail variables sur les étagères de différentes feuilles de calcul (par exemple Product Family sur l’étagère des colonnes et Product Department sur l’étagère Couleur).
- L’utilisation de niveaux de détail variables hors service (par exemple, Trimestre avant année).

Par exemple, dans la vue suivante, la hiérarchie du marché est détaillée pour afficher le niveau Etat sous forme de lignes et le niveau Région sous la forme de couleurs.

![Un graphique qui affiche les bénéfices par État et par produit, segmentés par marché.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/pivot1.png)