---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3914508ef95a2807c52b988355be7b5203ce54bb2b131a9a204c1046ee4ff1c
title: "Démarrage rapide : Graphiques en aires"
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/qs_area_charts.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/qs_area_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7f14d982361f7a3d3c71630ecda3012b1eb694b1cf1a61465fa27f19c5d60d8
description: "Quick start: create an area chart to show accumulated totals over time."
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer un graphique par zone

Un graphique par zone est un graphique en courbes dans lequel l’espace entre la ligne et les axes contient une trame de fond colorée. Ces graphiques servent généralement à représenter des totaux cumulés au fil du temps et constituent le mode d’affichage traditionnel des lignes empilées.

Les blocs de création de base pour un graphique par zone sont les suivants :

- **Type de repère** : Zone
- **Étagère Colonnes** : Dimension
- **Étagère Lignes** : Mesure
- **Couleur** : Dimension

Vous pouvez créer un graphique en aires avec des dimensions discrètes ou continues.

- _Les dimensions continues_ permettent de visualiser les données avec un axe linéaire continu. Ces graphiques sont utiles pour afficher les tendances et les changements proportionnels, en particulier lorsque les points de données ne sont pas espacés uniformément.
- _Les dimensions discrètes_ permettent de visualiser les données avec des en-têtes discrets de catégorie. Ces graphiques sont utiles pour afficher des données incrémentielles, par exemple des exercices financiers.

Pour en savoir plus sur les types de données discrètes et continues, consultez [Dimensions et mesures, Bleu et vert.](https://help.tableau.com/current/pro/desktop/fr-fr/datafields_typesandroles.htm)

Pour créer un graphique en aires, procédez comme suit :

1. Connectez-vous à la source de données **Exemple - Hypermarché** (si nécessaire, vous pouvez la télécharger à partir de la [page d’échantillons de données Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Accédez à une nouvelle feuille de calcul.
3. Depuis le volet **Data**, faites glisser Order Date vers l’étagère Colonnes.
4. Dans l’étagère Colonnes, faites un clic droit sur YEAR(Order Date) et sélectionnez Mois.
    
    ![Menu Filtre avec l’option Mois sélectionnée et mise en surbrillance.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/area_charts1.2.png)
5. Depuis le volet **Données**, faites glisser Quantité vers l’étagère Lignes.
6. Dans le volet **Données**, faites glisser Ship Mode vers Couleur sur la fiche Repères.
7. Sur la fiche Repères, cliquez sur la liste déroulante Type de repère et sélectionnez Zone.
    
    ![Types de graphiques en aires affichés dans le menu Repères, avec le type de zone sélectionné.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/area_charts2.png)

La visualisation est mise à jour comme suit :

![Un graphique en aires empilées affiche le nombre de commandes au fil du temps, segmentées par la méthode d’expédition.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/area_charts1.png)

Il vous est possible d’ajouter une mise en forme à votre graphique par zone. Vous pouvez, par exemple, modifier la légende des couleurs et activer des étiquettes et des bordures de repères. Pour plus d’informations, consultez [Mettre en forme au niveau de la feuille de calcul](https://help.tableau.com/current/public/desktop/fr-fr/formatting_worksheet.htm).

Avec les graphiques par zone, vous pouvez aussi utiliser des actions de sélection. Par exemple, la sélection d’une couleur dans la légende ou l’activation du surligneur mettra en surbrillance toute la zone au lieu d’une seule ligne Pour plus d’informations, consultez [Actions de surlignage](https://help.tableau.com/current/public/desktop/fr-fr/actions_highlight.htm).