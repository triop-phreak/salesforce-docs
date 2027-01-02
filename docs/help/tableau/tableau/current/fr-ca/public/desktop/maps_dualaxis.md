---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4a1a2da3ff216773129315895a99571fb71b0585c46ec7364158d8a679267c1
title: Créer des cartes à axe double (superposées) dans Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/maps_dualaxis.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/maps_dualaxis.htm
source_site: help.tableau.com
content_type: documentation
content_hash: deeda185b804025fead9e5cd54f8ad369c6ad913366aa0bcc8578579bdb4b1a5
description: Create dual-axis (layered) maps that overlay two sets of geographic data.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer des cartes à axe double (superposées) dans Tableau

Cet article décrit comment créer des cartes à axe double (superposées) dans Tableau en se basant sur plusieurs exemples. Une carte à axe double est une carte comportant deux ensembles de données géographiques superposés l’un sur l’autre, par exemple, une carte pleine d’États américains avec des points de données pour chaque ville superposés au premier plan.

Vous avez le choix entre trois méthodes de création d’une carte à axe double dans Tableau :

- [En utilisant les champs Latitude (générée) et Longitude (générée) de Tableau](#generated)
- [En utilisant des champs de latitude et longitude personnalisées](#customonly)
- [En utilisant une combinaison de champs Latitude (générée) et Longitude (générée) et de champs de latitude et longitude personnalisées](#custom)

Suivez les étapes suivantes pour savoir comment créer une carte à axe double en utilisant chacune de ces méthodes.

## Créer une carte à axe double depuis les champs Latitude (générée) et Longitude (générée) de Tableau

1. Ouvrez Tableau Desktop.
2. Dans le volet Connexion, sous Sources de données enregistrées, cliquez sur la source de données **Sample-Superstore**.
3. Dans le volet **Données**, sous Dimensions, double-cliquez sur State (État).
    
    Une vue de carte est créée.
    
    ![Une carte simple à points des États-Unis.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis1.png)
4. Sur la fiche Repères, cliquez sur le menu déroulant Type de repère et sélectionnez Carte.
    
    ![Liste déroulante des types de repères avec le type de carte sélectionné.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis2.png)
5. Depuis le volet **Données**, sous Mesures, faites glisser Sales (Ventes) vers Couleur sur la fiche Repères.
    
    La carte se met à jour de manière à afficher le total des ventes par Région. Les États affichant les ventes les plus élevées sont en bleu foncé, et ceux affichant les ventes les plus faibles en bleu clair.
    
    ![Une carte simple pleine des États-Unis.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis3.png)
6. Dans l’étagère **Colonnes**, appuyez sur CTRL et faites glisser (Commande+faites glisser sur Mac) le champ Longitude (générée) pour le copier, et placez-le à droite du premier champ Longitude.
    
    ![Créez une carte à axe double.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis4.gif)
7. Sur la fiche Repères, cliquez sur l’onglet supérieur **Longitude (générée)**.
    
    ![Une carte à axe double avec deux fiches Repères.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis5.gif)
8. Depuis le volet **Données**, sous Dimensions, faites glisser Region vers Couleur sur la fiche Repères.
    
    La vue de carte à gauche se met à jour.
    
    ![Deux cartes des États-Unis côte à côte avec différentes palettes de couleurs appliquées.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis6.png)
9. Sur l’étagère Colonnes, faites un clic droit sur le champ **Longitude (générée)** sur la droite et sélectionnez Axe double.
    
    Les vues de carte sont désormais superposées. Vous ne pourrez pas nécessairement voir la carte sur la couche inférieure.
    
    ![Une carte qui affiche les ventes par zone géographique aux États-Unis.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis7.png)
10. Sur la fiche Repères, vérifiez que l’onglet inférieur Longitude (générée) est sélectionné, puis cliquez sur Couleur \> Modifier les couleurs.
11. Dans la boîte de dialogue Modifier les couleurs, cliquez sur la liste déroulante Palette, sélectionnez Gris, puis cliquez sur OK.
    
    Notez que les couleurs de la carte sont mises à jour.
    
    ![Une carte à axe double des États-Unis affichant les ventes par zone géographique.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis8.png)
12. Sur la fiche Repères, cliquez à nouveau sur Couleur.
13. Dans la boîte de dialogue contextuelle Couleur, sous Opacité, déplacez le curseur sur 75 % environ.
    
    ![Mettez en forme les couleurs sur une carte à axe double.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis9.gif)

La carte à axe double (superposée) est maintenant terminée. Pour chaque région, vous pouvez désormais voir les États affichant le plus de ventes.

**Conseil :** pour modifier la carte qui se trouve sur le dessus, réorganisez les champs Longitude (générée) dans l’étagère Colonnes.

![Une carte à axe double.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis10.gif)

## Créer des cartes à axe double à partir de champs de latitude et longitude personnalisées

Si votre source de données contient des champs de latitude et de longitude personnalisées, vous pouvez les utiliser au lieu des champs Latitude (générée) et Longitude (générée) de Tableau pour créer une carte à axe double. Suivez les étapes suivantes pour savoir comment procéder.

1. Ouvrez Tableau et connectez-vous à une source de données contenant des valeurs de latitude et longitude personnalisées.
2. Accédez à une nouvelle feuille de calcul.
3. Dans le volet **Données**, faites un clic droit sur le champ de latitude personnalisée et sélectionnez Rôle géographique > Latitude.
    
    ![Un menu contextuel du champ Mesure avec le rôle géographique Latitude appliqué.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis27.png)
    
    Notez que le rôle géographique Latitude est peut-être déjà affecté au champ.
4. Dans le volet **Donnée**s, faites un clic droit sur le champ de longitude personnalisée et sélectionnez Rôle géographique > Longitude.
    
    Notez que le rôle géographique Longitude est peut-être déjà affecté au champ.
5. Depuis le volet **Données**, faites glisser le champ de latitude personnalisée sur l’étagère Lignes.
6. Depuis le volet **Données**, faites glisser le champ de longitude personnalisée sur l’étagère Colonnes.
7. Depuis le volet **Données**, sous Dimensions, faites glisser un champ géographique vers Détails dans la fiche Repères.
    
    Dans cet exemple, le champ géographique Country (Name) est utilisé.
    
    ![Une carte du Japon avec un point bleu au milieu.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis29.png)
8. Sur la fiche Repères, cliquez sur le menu déroulant Type de repère et sélectionnez Carte.
    
    ![Liste déroulante des types de repères avec le type de carte sélectionné.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis2.png)
    
    La carte se met à jour en une carte pleine.
9. Dans l’étagère Lignes, faites un contrôle+clic (Command-Clic sur un Mac) et faites glisser le champ de latitude personnalisée vers la droite. Le champ est alors copié.
    
    Une seconde carte identique est créée et la fiche Repères se met à jour pour inclure trois onglets. L’onglet du milieu correspond à la carte en haut et l’onglet inférieur correspond à la carte en bas.
    
    ![Une carte à axe double du Japon, superposée l’une sur l’autre.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis30.png)
10. Dans la fiche Repères, cliquez sur l’onglet du bas et supprimez le champ géographique en le faisant glisser hors de la carte.
11. Depuis le volet **Données**, faites glisser un nouveau champ géographique vers Détails sur la fiche Repères.
    
    Dans cet exemple, Airport (City) est utilisé.
    
    ![Une carte à axe double du Japon, superposée l’une sur l’autre. L’une est une carte pleine et l’autre est une carte à points.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis31.png)
12. Dans la fiche Repères, cliquez sur Couleur et sélectionnez une couleur pour les repères. Dans cet exemple, la couleur orange est utilisée.
13. Dans l’étagère Lignes, faites un clic droit sur le champ de latitude personnalisée à droite et sélectionnez Axe double.
    
    Les deux cartes sont maintenant combinées.
    
    ![Une carte à axe double affichant les emplacements de 41 points de données au Japon.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis32.png)

## Créer une carte à axe double à partir d’une combinaison de champs de latitude et de longitude générées et personnalisées

Suivez les étapes de chaque scénario pour savoir comment créer une carte à axe double à partir de champs de latitude et longitude générées et personnalisées.

* * *

### Meilleures pratiques pour la création de cartes à axe double avec deux ensembles de champs de latitude et de longitude :

- Les champs Latitude (générée) et Longitude (générée) doivent être placés sur les étagères Colonnes et Lignes.
- Les champs de latitude et longitude personnalisées doivent être placés sur Détails sur la fiche Repères, puis convertis en dimensions. Pour plus d’informations, consultez [étapes 11 et 12](#dimension) dans le Scénario 1.
- Des rôles géographiques Latitude et Longitude doivent être affectés aux champs de latitude et longitude personnalisées. Pour plus d’informations, consultez [Affecter des rôles géographiques](https://help.tableau.com/current/public/desktop/fr-ca/maps_geographicroles.htm).
- Lors de la jointure de sources de données, utilisez une jointure Externe entière. Pour plus d’informations, consultez [Lier vos données](https://help.tableau.com/current/public/desktop/fr-ca/joining_tables.htm).

* * *

### Scénario 1 : Utiliser les champs de latitude et longitude générées et personnalisées depuis une seule source de données

1. Ouvrez Tableau Desktop et connectez-vous à une source de données.
    
    Dans cet exemple, une feuille de calcul Excel contenant les noms de pays et de villes ainsi que des colonnes de latitude et longitude personnalisées pour les emplacements d’aéroports à travers le monde est utilisée.
    
    ![Une table affichant les données d’aéroport, notamment le code IATA, le nom, la ville, le pays et les coordonnées géographiques.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis12.png)
2. Accédez à une nouvelle feuille de calcul.
    
    Notez que le volet Données, sous Mesures, contient deux ensembles de champs de latitude et de longitude : les champs de latitude et longitude personnalisées provenant de la source de données, et les champs de latitude et longitude générées que Tableau crée à partir de vos champs géographiques.
    
    ![Mesures sur le volet Données, affichant quatre mesures avec des champs géographiques appliqués.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis13.png)
3. Dans le volet **Données**, sous Mesures, faites glisser Longitude (générée) vers l’étagère Colonnes.
4. Depuis le volet **Données**, sous Mesures, faites glisser Latitude (générée) vers l’étagère Lignes.
5. Depuis le volet **Données**, sous Dimensions, faites glisser un emplacement géographique vers Détails dans la fiche Repères.
    
    Dans cet exemple, **Country (Name)** est utilisé. Une vue de carte comportant un point de données pour chaque pays dans la source de données est créée.
    
    ![Une carte simple à points du monde.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis11.png)
6. Dans la fiche Repères, cliquez sur le menu déroulant Type de repère et sélectionnez Carte.
    
    ![Liste déroulante des types de repères avec le type de carte sélectionné.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis14.png)
7. Dans l’étagère Lignes, faites un contrôle+clic (Command-Clic sur un Mac) et faites glisser le champ Latitude (générée) vers la droite. Le champ est alors copié.
    
    Une seconde carte identique est créée et la fiche Repères se met à jour pour inclure deux onglets étiquetés Latitude (générée). L’onglet supérieur correspond à la carte du haut et l’onglet inférieur à la carte du bas.
    
    ![Ajoutez un axe double sur une carte.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis15.gif)
8. Dans la fiche Repères, clique sur l’onglet inférieur **Latitude (générée)** et supprimez Country(name).
    
    ![Une carte à axe double.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis16.gif)
9. Depuis le volet Données, sous Mesures, faites glisser le champ **Latitude** personnalisée vers Détails sur la fiche Repères.
10. Depuis le volet Données, sous Mesures, faites glisser le champ **Longitude** personnalisée vers Détails sur la fiche Repères.
11. Dans la fiche Repères, faites un clic droit sur le champ **Latitude** personnalisée et cliquez sur Dimension.
12. Répétez l’étape 11 pour le champ **Longitude** personnalisée.
    
    ![Convertissez une mesure en dimension.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis17.gif)
13. Dans la fiche Repères, cliquez sur Couleur, puis sélectionnez une nouvelle couleur.
    
    Dans cet exemple, la couleur orange est utilisée.
14. Dans l’étagère Lignes, faites un clic droit sur le champ Latitude (générée) à droite et sélectionnez Axe double.
    
    ![Liste déroulante du champ Latitude avec l’option Axe double.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis18.png)
    
    Les deux cartes sont maintenant combinées. Vous pouvez filtrer la vue comme nécessaire ou zoomer sur une zone spécifique.
    
    ![Carte à points des États-Unis.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis19.png)

#### Vérifiez votre travail! Consultez les étapes 2 - 14 ci-dessous :

![Créez une carte à axe double.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis20.gif)

* * *

### Scénario 2 : Lier des données spatiales avec une source de données indépendante et tracer les données des deux ensembles sur la même carte

1. Ouvrez Tableau Desktop et connectez-vous aux données spatiales. Pour plus d’informations, consultez [Se connecter à des fichiers de données spatiales](https://help.tableau.com/current/public/desktop/fr-ca/maps_shapefiles.htm#Connect).
    
    Dans cet exemple, un fichier de forme contenant des données de polygone pour les États américains est utilisé.
2. Dans la page Source de données., dans le volet Connexions, cliquez sur Ajouter.
3. Connectez-vous à une autre source de données.
    
    Dans cet exemple, une feuille de calcul Excel contenant des colonnes de latitude et longitude personnalisées est utilisée.
4. Liez la nouvelle source de données aux données spatiales à l’aide d’une jointure Externe entière. Pour plus d’informations sur la jointure de données, consultez [Lier vos données](https://help.tableau.com/current/public/desktop/fr-ca/joining_tables.htm).
    
    Dans cet exemple, la feuille de calcul Excel est liée au fichier Forme utilisant des colonnes avec les noms de Région de chaque source de données.
    
    ![Une jointure externe complète de deux sources de données.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis21.png)
5. Accédez à une nouvelle feuille de calcul.
    
    Notez que le volet Données comporte deux ensembles de dimensions et deux ensembles de mesures : un pour chacune de vos sources de données.
6. Depuis le volet **Données**, sous Mesures, faites glisser Latitude (générée) vers l’étagère Lignes.
7. Dans le volet **Données**, sous Mesures, faites glisser Longitude (générée) vers l’étagère Colonnes.
    
    Une carte vide est créée.
8. Depuis le volet **Données**, faites glisser le champ Géométrie depuis votre source de données spatiales, ou un champ géographique depuis votre source de données Excel, vers Détails dans la fiche Repères.
    
    Le champ que vous choisissez concerne la couche inférieure des données. Par exemple, si votre fichier de données spatiales comporte des données de polygones, utilisez le champ Géométrie pour remplir la couche inférieure avec des polygones. Si votre fichier de données spatiales comporte des géométries linéaires, utilisez un champ géographique de votre source de données Excel et mettez en forme la carte en une carte pleine ou à points.
    
    Dans cet exemple, le champ **Géométrie** du fichier de formes est utilisé. La carte se met à jour en une carte pleine des États-Unis.
    
    ![Une carte pleine des États-Unis.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis22.png)
9. Dans l’étagère Lignes, faites un contrôle+clic (Command-Clic sur un Mac) et faites glisser le champ Latitude (générée) vers la droite. Le champ est alors copié.
    
    Une seconde carte identique est créée et la fiche Repères se met à jour pour inclure deux onglets étiquetés Latitude (générée). L’onglet supérieur correspond à la carte du haut et l’onglet inférieur à la carte du bas.
10. Dans la fiche Repères, clique sur l’onglet inférieur **Latitude (générée)** et supprimez le champ géographique.
    
    Dans cet exemple, COLLECT(Geometry) est supprimé.
    
    ![Une carte à axe double.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis23.gif)
11. Dans le volet **Données**, sous Mesures, faites un clic droit sur le champ de latitude personnalisée et sélectionnez Rôle géographique > Latitude. Pour plus d’informations, consultez [Affecter des rôles géographiques](https://help.tableau.com/current/public/desktop/fr-ca/maps_geographicroles.htm).
12. Dans le volet **Données**, sous Mesures, faites un clic droit sur le champ de latitude personnalisée et sélectionnez Rôle géographique > Longitude.
13. Depuis le volet **Données**, sous Mesures, faites glisser le champ de latitude personnalisée vers Détails dans la fiche Repères.
    
    Dans cet exemple, le champ de latitude personnalisée est appelé Y.
14. Depuis le volet **Données**, sous Mesures, faites glisser le champ longitude personnalisée vers Détails dans la fiche Repères.
    
    Dans cet exemple, le champ de longitude personnalisée est appelé X.
    
    ![Une carte Repères avec des options pour les deux axes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis25.png)
15. Dans la fiche Repères, faites un clic droit sur le champ de latitude personnalisée et sélectionnez Dimension.
16. Répétez l’étape 13 pour le champ de longitude personnalisée.
    
    ![Convertissez une mesure en dimension.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis24.gif)
17. Dans la fiche Repères, cliquez sur Couleur, puis sélectionnez une nouvelle couleur.
    
    Dans cet exemple, la couleur orange est utilisée.
18. Dans l’étagère Lignes, faites un clic droit sur le champ Latitude (générée) à droite et sélectionnez Axe double.
    
    Les deux cartes sont maintenant combinées. Vous pouvez filtrer la vue comme nécessaire ou zoomer sur une zone spécifique.
    
    ![Une carte à axe double des États-Unis. L’une avec le type de repère Carte, et l’autre avec le type de repère Automatique.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis26.png)

#### Vérifiez votre travail! Consultez les étapes 1-18 ci-dessous :

![Créez une carte à axe double.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_dualaxis27.gif)

## Voir également

[Créer une carte à axe double à partir de données spatiales](https://help.tableau.com/current/public/desktop/fr-ca/maps_shapefiles.htm#dual)

[Lier vos données](https://help.tableau.com/current/public/desktop/fr-ca/joining_tables.htm)

[Fichier de données spatiales](https://help.tableau.com/current/public/desktop/fr-ca/examples_spatial_files.htm)

[Affecter des rôles géographiques](https://help.tableau.com/current/public/desktop/fr-ca/maps_geographicroles.htm)