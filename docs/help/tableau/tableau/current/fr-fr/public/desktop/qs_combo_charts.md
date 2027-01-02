---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38dc424c7721b285b321b72694c92b16042e846bd191483205fadc782f625805
title: "Démarrage rapide : Graphiques de combinaison"
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/qs_combo_charts.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/qs_combo_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1077e36c8993607d94e9bad5a99bb9087c4b776dd10f05812826a65f68d4c42
description: "Quick start: build a combination chart using multiple mark types."
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer un graphique de combinaison

Les graphiques de combinaison sont des vues qui utilisent plusieurs types de repères dans la même visualisation. Par exemple, vous pouvez afficher une somme de profits sous forme de barres traversées par une ligne indiquant la somme des ventes. Vous pouvez aussi employer des graphiques combinés pour afficher plusieurs niveaux de détail dans la même vue. Par exemple, il peut s’agir d’un graphique en courbes avec des lignes individuelles qui affichent les ventes moyennes au fil du temps pour chaque segment client, puis une autre ligne montrant la moyenne combinée pour tous les segments client.

Pour créer un graphique de combinaison, procédez comme suit :

1. Connectez-vous à la source de données Exemple - Hypermarché (si nécessaire, vous pouvez la télécharger à partir de la page d’échantillons de données Tableau Public).
2. Accédez à une nouvelle feuille de calcul.
3. Depuis le volet **Data**, faites glisser Order Date vers l’étagère Colonnes.
4. Dans l’étagère Colonnes, faites un clic droit sur YEAR(Order Date) et sélectionnez Mois.
    
    ![Menu Filtre avec l’option Mois sélectionnée et mise en surbrillance.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/area_charts1.2.png)
5. Depuis le volet **Données**, faites glisser Sales vers l’étagère Lignes.
6. Depuis le volet **Données**, faites glisser Profit vers l’étagère Lignes et placez-le à droite de SUM(Sales).
7. Dans l’étagère Lignes, faites un clic droit sur SUM(Profit) et sélectionnez Axe double.
    
    ![Un graphique en courbes avec le menu contextuel développé et sélection de l’option Axe double.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/combo_chart3.png)
    
    La vue est mise à jour. Les noms de mesures sont ajoutés à Couleur dans la fiche Repères pour différencier les lignes.
    
    ![Visualisation d’un graphique en courbes qui affiche le profit et les ventes par mois, avec le profit affiché en bleu et les ventes en orange.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/combo_chart2.png)
    
    **Remarque** : certains repères peuvent être masqués par d’autres. Pour déplacer des repères vers l’avant ou vers l’arrière, faites un clic droit sur l’un des axes de la visualisation et sélectionnez Déplacer les repères vers l’arrière ou Déplacer les repères vers l’avant.
8. Dans la fiche Repères SUM(Profit), cliquez sur la liste déroulante Type de repère et sélectionnez Barre.
    
    ![Fiche Repères avec sélection du repère de somme de profit et un menu déroulant développé avec sélection de l’option de graphique à barres.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/combo_chart4.png)
9. Dans la visualisation, faites un clic droit sur l’axe Profit et sélectionnez Synchroniser l’axe.
    
    ![Graphique à barres avec menu contextuel développé et sélection de l’option de synchronisation des axes.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/combo_chart5.png)
    
    La vue se met à jour comme suit :
    
    ![Une visualisation qui affiche le profit et les ventes par mois, avec le profit affiché en bleu et les ventes en orange.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/combo_chart6.png)