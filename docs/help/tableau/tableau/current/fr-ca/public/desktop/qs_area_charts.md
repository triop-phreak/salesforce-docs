---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 785d1035564891f7ce609de90d12141b76f4d381281c22fc2b270b8c35f99364
title: "Démarrage rapide : Graphiques en aires"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/qs_area_charts.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/qs_area_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 92b5fa9471681618f338a945e7a358dcf15eb440e170eb09e53c3b95e9363d42
description: "Quick start: create an area chart to show accumulated totals over time."
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer un graphique par zone

Un graphique par zone est un graphique en courbes dans lequel l’espace entre la ligne et les axes contient une trame de fond colorée. Ces graphiques servent généralement à représenter des totaux cumulés au fil du temps et constituent le mode d’affichage traditionnel des lignes empilées.

Les blocs de création de base pour un graphique par zone sont les suivants :

- **Type de repère** : Zone
- **Étagère Colonnes** : Dimension
- **Étagère Lignes** : Mesure
- **Couleur** : Dimension

Vous pouvez créer un graphique par zone avec des dimensions discrètes ou continues.

- _Les dimensions continues_ permettent de visualiser les données avec un axe linéaire continu. Ces graphiques sont utiles pour afficher les tendances et les changements proportionnels, en particulier lorsque les points de données ne sont pas espacés uniformément.
- _Les dimensions discrètes_ permettent de visualiser les données avec des en-têtes discrets de catégorie. Ces graphiques sont utiles pour afficher des données incrémentielles, telles que des exercices financiers.

Pour en savoir plus sur les types de données discrets et continus, consultez [Dimensions et mesures, Bleu et vert.](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_typesandroles.htm)

Pour créer un graphique par zone, procédez comme suit :

1. Connectez-vous à la source de données **Exemple - Hypermarché** (si nécessaire, vous pouvez la télécharger depuis la [Page d’exemple de données Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Accédez à une nouvelle feuille de calcul.
3. Dans le volet **Données**, faites glisser Date de commande vers l’étagère Colonnes.
4. Dans l’étagère Colonnes, faites un clic droit sur YEAR(Order Date) et sélectionnez Mois.
    
    ![Menu Filtrer avec l’option Mois sélectionnée et en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/area_charts1.2.png)
5. Dans le volet **Données**, faites glisser Quantité vers l’étagère Lignes.
6. Dans le volet **Données**, faites glisser Mode d’expédition vers Couleur sur la fiche Repères.
7. Sur la fiche Repères, cliquez sur la liste déroulante Type de repère et sélectionnez Zone.
    
    ![Types de graphiques par zone affichés dans le menu Repères, avec le type de zone sélectionné.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/area_charts2.png)

La visualisation est mise à jour comme suit :

![Un graphique par zone empilée affiche le nombre de commandes au fil du temps, segmenté par méthode d’expédition.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/area_charts1.png)

Il vous est possible d’ajouter une mise en forme à votre graphique par zone. Vous pouvez, par exemple, modifier la légende des couleurs et activer des étiquettes et des bordures de repères. Pour plus d’informations, consultez [Mettre en forme au niveau de la feuille de calcul](https://help.tableau.com/current/public/desktop/fr-ca/formatting_worksheet.htm).

Avec les graphiques par zone, vous pouvez aussi utiliser des actions de mise en surbrillance. Par exemple, la sélection d’une couleur dans la légende ou l’activation du surligneur mettra en surbrillance toute la zone au lieu d’une seule ligne Pour plus d’informations, consultez [Actions de mise en surbrillance](https://help.tableau.com/current/public/desktop/fr-ca/actions_highlight.htm).