---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d16cf8ad2c88fd4a0a4529b93f4d9f9b8009d1d4bf2aa2993160f07cb00bd997
title: Utiliser des repères de densité (carte de chaleur)
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/buildexamples_density.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/buildexamples_density.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 355ae525de0ba38341def8f8701a823a456cf5fe23e538adac0282dd2a20c226
description: Build a density mark heatmap to reveal patterns in dense, overlapping data points.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Utiliser des repères de densité (carte de chaleur)

Utilisez le graphique de densité pour visualiser des schémas ou des tendances pour les données denses où de nombreux repères se chevauchent. Tableau procède en regroupant des repères qui se chevauchent et en leur attribuant des codes de couleur basés sur le nombre de repères dans le groupe.

Les cartes de densité vous aident à identifier les lieux avec des nombres plus élevés ou plus faibles de points de données.

Dans Tableau, vous pouvez créer un graphique utilisant le repère de densité en plaçant au moins une mesure continue sur l’étagère Colonnes, et au moins une dimension ou une mesure sur l’étagère Lignes (ou vice versa), puis en ajoutant un champ à la fiche Repères.

**Remarque** : les graphiques de densité fonctionnent de manière optimale lorsqu’ils sont utilisés avec des sources de données contenant de nombreux points de données.

Les blocs de création de base pour un graphique de densité sont les suivants :

- **Type de repère** : Densité
- **Étagères Lignes et Colonnes** : au moins une mesure continue et au moins une mesure ou une dimension
- **Fiche Repères** : au moins une mesure continue

Les graphiques de densité utilisent le type de repère Densité. Par défaut, Tableau utilise le type de repère Automatique.

Pour montrer comment les graphiques de densité facilitent l’analyse pour les repères qui se chevauchent dans Tableau, nous allons commencer avec un nuage de points comportant un grand nombre de repères et le recréer sous la forme d’un graphique de densité.

Pour utiliser un graphique de densité permettant de voir des commandes par date, procédez comme suit :

1. Ouvrez la source de données **Indicateurs Mondiaux** depuis la section **Sources de données enregistrées** de l’écran de démarrage.
    
    ![Une liste de sources de données enregistrées avec « Indicateurs Mondiaux » sélectionné.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/density_world.png)
2. Depuis le dossier Health (Santé), faites glisser **Infant Mortality Rate** (Taux de mortalité infantile) vers l’étagère Colonnes. Tableau agrège la mesure sous forme de somme et crée un axe horizontal.
3. Faites glisser **Life Expectancy Female** (Espérance de vie des femmes) vers l’étagère **Lignes**. Vous disposez maintenant d’un nuage de points à un repère.
    
    ![un nuage de points avec un repère](/tableau/current/fr-fr/public/desktop/fr-fr/Img/density_onepoint.png)
4. Les valeurs de mortalité infantile et d’espérance de vie sont toutes deux agrégées en tant que **Somme**, plutôt que comme Moyenne. Faites un clic droit sur ces mesures et modifiez Mesure (Somme) en **Moyenne**.
    
    ![le menu Mesure (Somme)](/tableau/current/fr-fr/public/desktop/fr-fr/Img/density_average.png)
5. Faites glisser la dimension **Country/Region** (Pays/Région) vers **Détails** sur la fiche Repères.
    
    Votre vue comporte désormais beaucoup plus de repères. Le nombre de repères dans votre vue est maintenant égal au nombre de pays distincts dans cet ensemble de données. Si vous survolez un repère, vous pouvez voir le nom du pays, l’espérance de vie des femmes et le taux de mortalité infantile.
    
    ![un nuage de points avec une infobulle](/tableau/current/fr-fr/public/desktop/fr-fr/Img/density_circlemarks.png)
    
    Nous avons créé un nuage de points de base, mais la vue comporte un grand nombre de repères qui se chevauchent, et il est difficile de voir là où les repères sont les plus denses.
6. Sur la fiche **Repères**, sélectionnez **Densité** dans le menu pour modifier ce nuage de points en un graphique de densité.
    
    Tableau a créé un graphique de densité en superposant des repères, appelés kernels, et en attribuant des codes de couleur aux points de chevauchement de ces kernels. Plus il y a de points de données qui se chevauchent, plus la couleur est intense.
    
    ![Un diagramme de dispersion montrant la corrélation entre le taux moyen de mortalité infantile et l’espérance de vie moyenne des femmes.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/density_bluedensity.png)
    
    Tableau a sélectionné une palette de couleurs bleue par défaut, mais vous pouvez choisir parmi dix palettes de couleurs de densité ou l’une des palette de couleurs existantes.
7. Sélectionnez **Couleur** dans la fiche **Repères** et sélectionnez **Densité Multicolore Clair** dans le menu.
    
    ![les options de couleur pour le type de repère Densité](/tableau/current/fr-fr/public/desktop/fr-fr/Img/density_colorpalette.png)
    
    Les noms des palettes de couleurs indiquent si elles sont conçues pour être utilisées dans des graphiques avec des arrière-plans sombres ou clairs. Étant donné que notre graphique a un arrière-plan clair, nous avons choisi une palette « Clair ». Ceci change la palette de couleurs dans votre graphique. Les zones plus concentrées apparaîtront en rouge, tandis que les zones sans repères qui se chevauchent apparaîtront en vert.
    
    **Remarque :** les légendes des couleurs ne sont pas disponibles pour les repères de densité.
8. Dans le menu Couleur, utilisez le curseur d’intensité pour augmenter ou diminuer l’intensité des repères de densité. Par exemple, augmenter l’intensité, ou l’éclat, diminue les points de « chaleur max » dans vos données, et un plus grand nombre de repères s’affiche alors.
    
    ![Une palette de couleurs de densité appliquée à une visualisation.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/density_colors.gif)
9. Sélectionnez **Taille** dans la fiche Repères pour ajuster la taille du kernel de densité.
    
    ![Augmenter la taille du repère.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/kernel.gif)

Pour plus d’informations, consultez [Modifier le type de repères dans la vue](https://help.tableau.com/current/public/desktop/fr-fr/viewparts_marks_marktypes.htm) et [Créer des cartes de chaleur montrant les tendances ou la densité dans Tableau](https://help.tableau.com/current/public/desktop/fr-fr/maps_howto_heatmap.htm).