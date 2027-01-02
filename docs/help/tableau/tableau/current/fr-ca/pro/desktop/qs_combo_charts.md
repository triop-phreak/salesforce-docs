---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb28fc0b226d9e73b8a93f46ff1476d3566a77c2e8264ed5fe53e884896949b8
title: "Démarrage rapide : Graphiques de combinaison"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/qs_combo_charts.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/qs_combo_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aaa1c636bc633ffdf668df8769aa245ef3ad259541162c3813c0352132ef13c5
description: "Quick start: build a combination chart using multiple mark types."
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer un graphique de combinaison

Les graphiques de combinaison sont des vues qui utilisent plusieurs types de repères dans la même visualisation. Par exemple, vous pouvez afficher une somme de profits sous forme de barres traversées par une ligne indiquant la somme des ventes. Vous pouvez aussi employer des graphiques combinés pour afficher plusieurs niveaux de détail dans la même vue. Par exemple, il peut s’agir d’un graphique en courbes avec des lignes individuelles qui affichent les ventes moyennes au fil du temps pour chaque segment client, puis une autre ligne montrant la moyenne combinée pour tous les segments client.

Pour créer un graphique de combinaison, procédez comme suit :

1. Connectez-vous à la source de données Exemple - Hypermarché (si nécessaire, vous pouvez la télécharger depuis la Page d’exemple de données Tableau Public).
2. Accédez à une nouvelle feuille de calcul.
3. Dans le volet **Données**, faites glisser Date de commande vers l’étagère Colonnes.
4. Dans l’étagère Colonnes, faites un clic droit sur YEAR(Order Date) et sélectionnez Mois.
    
    ![Menu Filtrer avec l’option Mois sélectionnée et en surbrillance.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/area_charts1.2.png)
5. Dans le volet **Données**, faites glisser Sales vers l’étagère Lignes.
6. Dans le volet **Données**, faites glisser Profit vers l’étagère Lignes et placez-le à droite de SUM(Sales).
7. Dans l’étagère Lignes, faites un clic droit sur SUM(Profit) et sélectionnez Axe double.
    
    ![Un graphique en courbes avec le menu contextuel développé et l’option Axe double sélectionnée.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/combo_chart3.png)
    
    La vue est mise à jour. Les noms de mesures sont ajoutés à Couleur dans la fiche Repères pour différencier les lignes.
    
    ![Visualisation d’un graphique en courbes qui affiche le profit et les ventes par mois, montrant le profit en bleu et les ventes en orange.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/combo_chart2.png)
    
    **Remarque :** certains repères peuvent être masqués par d’autres. Pour déplacer des repères vers l’avant ou vers l’arrière, faites un clic droit sur l’un des axes de la visualisation et sélectionnez Déplacer les repères vers l’arrière ou Déplacer les repères vers l’avant.
8. Dans la fiche Repères SUM(Profit), cliquez sur la liste déroulante Type de repère et sélectionnez Barre.
    
    ![Fiche Repères avec le repère Somme du profit sélectionné et un menu déroulant développé avec l’option de graphique à barres sélectionnée.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/combo_chart4.png)
9. Dans la visualisation, faites un clic droit sur l’axe Profit et sélectionnez Synchroniser l’axe.
    
    ![Graphique à barres avec menu contextuel développé et option de synchronisation de l’axe sélectionnée.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/combo_chart5.png)
    
    La vue se met à jour comme suit :
    
    ![Une visualisation qui affiche le profit et les ventes par mois, montrant le profit en barres bleues et les ventes avec une ligne orange.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/combo_chart6.png)