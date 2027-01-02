---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 758bf05dcd017d6419538f32401177eff8d9a56dbebb8625abf50ca1371eb792
title: Créer un diagramme de Gantt
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/buildexamples_gantt.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/buildexamples_gantt.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e11e22878a77649204ee7f738a267a55cf0154ebf16e23d80420fd007b74ded4
description: Build a Gantt chart to show the duration of events or activities over time.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer un diagramme de Gantt

Les diagrammes de Gantt permettent d’afficher la durée des événements ou des activités.

Dans un diagramme de Gantt, chaque repère distinct (en général une barre) affiche une durée. Par exemple, vous pourriez utiliser un diagramme de Gantt pour afficher la durée moyenne de livraison d’une gamme de produits.

Les blocs de création de base pour un graphique de Gantt sont les suivants :

- **Type de repère** : Barre de Gantt ou automatique. Pour plus d’informations sur le type de repère de barres de Gantt, consultez [Repère Barre de Gantt](https://help.tableau.com/current/pro/desktop/fr-fr/viewparts_marks_marktypes.htm#GanttBarMark).
- **Étagère Colonnes** : Champ d’heure ou de date (mesure continue)
- **Étagère Lignes** : Dimension(s)
- **Taille** : Mesure continue

Pour créer un diagramme de Gantt qui affiche le nombre de jours, en moyenne, écoulés entre la date de commande et la date d’expédition, procédez comme suit :

1. Connectez-vous à la source de données **Exemple - Hypermarché** (si nécessaire, vous pouvez la télécharger à partir de la [page d’échantillons de données Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Faites glisser la dimension Date de commande vers Colonnes. Tableau agrège les dates par année et crée des en-têtes de colonne avec des étiquettes pour les années.
3. Sur l’étagère Colonnes, cliquez sur la flèche du menu déroulant Année (Date de commande) et sélectionnez Numéro de semaine.
    
    ![Menu contextuel Dimension.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/gantt_5.png)
    
    Les en-têtes de colonne sont modifiés. Chaque semaine est signalée par une coche, car le nombre de semaines dans une période de quatre ans est trop élevé (208) pour pouvoir s’afficher sous forme d’étiquettes dans la vue.
    
    ![Un diagramme de Gantt qui montre la semaine de la date de la commande.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/gantt_6.png)
4. Faites glisser les dimensions Sous-catégorie et Mode d’expédition vers l’étagère Lignes. Déposez Mode d’expédition à droite de Sous-catégorie. Une hiérarchie de dimensions à deux niveaux imbriquée est alors créée le long de l’axe gauche.
    
    ![Un diagramme de Gantt qui affiche la distribution du mode d’expédition par sous-catégorie au fil du temps.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/gantt_7_762x466.png)

Ensuite, nous allons dimensionner les repères en fonction de la longueur de l’intervalle entre la date de commande et la date d’expédition. Pour ce faire, créez un champ calculé afin de capturer cet intervalle.

1. Dans le menu de la barre d’outils, cliquez sur Analyse > Créer un champ calculé. Vous pouvez également cliquer avec le bouton droit (Contrôle-clic sur Mac) sur un champ dans le volet Données et sélectionner Créer \> Champ calculé.
2. Dans la boîte de dialogue de calclul, nommez le champ calculé OrderUntilShip.
3. Dans la zone Formule, entrez la formule suivante et cliquez sur OK :
    
    `DATEDIFF('day',[Order Date],[Ship Date])`
    
    La formule crée une mesure personnalisée qui capture la différence, en jours, entre les valeurs Date de commande et Date d’expédition.
4. Faites glisser la mesure OrderUntilShip vers Taille sur la fiche Repères.

L’agrégation pour OrderUntilShip est Sum, mais dans ce cas, il est plus judicieux d’effectuer une moyenne des valeurs.

1. Cliquez avec le bouton droit (Contrôle-clic sur Mac) sur le champ SUM(OrderUntilShip) de la fiche Remères et sélectionnez Mesure (Somme) \> Moyenne.
    
    ![Un menu contextuel de champ modifiant la mesure de Somme en Moyenne.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/gantt_9.png)

La vue s’améliore. Toutefois, les repères présents dans la vue sont trop nombreux.

![Un diagramme de Gantt qui affiche les dates de commande par sous-catégorie et mode d’expédition.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/gantt_10.png)

Pour rendre les données plus lisibles, il est possible de filtrer sur une période plus courte.

1. Maintenez la touche Ctrl enfoncée (touche Option sur un Mac) et faites glisser le champ Week(Order Date) de l’étagère Colonnes vers l’étagère Filtres.
    
    En maintenant la touche Ctrl (ou la touche Option) enfoncée, vous indiquez à Tableau que vous souhaitez copier le champ vers le nouvel emplacement, en conservant les personnalisations ajoutées et sans le supprimer de son ancien emplacement.
2. Dans la boîte de dialogue Filtrer le champ, sélectionnez Plage de dates, puis cliquez sur Suivant.
3. Définissez la plage sur un intervalle de trois mois, par exemple 1/1/2021 à 31/3/2021, puis cliquez sur OK.
    
    Il peut être difficile de choisir une date exacte à l’aide des curseurs : il est plus facile de saisir les dates exactes dans les zones de date ou d’utiliser le calendrier pour sélectionner les dates.
    
    ![Une boîte de dialogue Filtre de dates qui vous permet de filtrer par plage de dates, date de début, date de fin ou filtres de date spéciaux.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/gantt_1.png)
4. Faites glisser la dimension Mode d’expédition vers Couleur sur la fiche Repères. Votre vue affiche à présent différentes informations sur l’intervalle entre les commandes et les expéditions.
    
    ![Un diagramme de Gantt illustrant le volume des expéditions par mode d’expédition et sous-catégorie.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/gantt_13.png)
    
    Par exemple, vous pouvez voir quels modes d’expédition entraînent les délais les plus élevés, si ceux-ci varient selon la catégorie ou s’ils sont cohérents dans le temps.

**Remarque :** si vous publiez cette vue sur Tableau Server, vous pouvez intégrer des filtres qui permettent aux utilisateurs d’interagir avec la vue : ils peuvent faire varier la période ou filtrer par sous-catégorie ou mode d’expédition. Pour plus d’informations, se reporter à [Publier des sources de données et des classeurs](https://help.tableau.com/current/pro/desktop/fr-fr/publish_overview.htm).