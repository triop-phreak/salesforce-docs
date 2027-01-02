---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b257295bdff4dcc6d7cd9c6928cb970acb3147a4452e1ef491447dedfb6a7cdd
title: Utiliser les plages d’axes dynamiques
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/dynamic_axis_ranges.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/dynamic_axis_ranges.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54220f9627e30934c992ac794e9bdbc264e3be4c13f9400f59edd96cc88633a7
description: Use dynamic axis ranges to update a view's axis based on a parameter or user selection.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Utiliser les plages d’axes dynamiques

Il est essentiel que vos utilisateurs comprennent la plage représentée dans une visualisation pour pouvoir analyser correctement les données. Tout particulièrement lors de l’analyse simultanée de plusieurs visualisations dans un tableau de bord ou de plusieurs feuilles de calcul, les utilisateurs risquent de mal interpréter les données lorsque la plage des axes varie entre les visualisations. Par exemple, lorsque deux graphiques à barres apparaissent l’un à côté de l’autre, les barres des deux graphiques peuvent sembler de taille équivalente. Les axes peuvent toutefois présenter des plages très différentes, ce qui risque d’induire en erreur.

Pour aider les utilisateurs à comprendre la plage de l’axe, dans les versions 2023.3 et ultérieures, les auteurs peuvent utiliser les plages d’axe dynamique pour définir les valeurs minimum et maximum d’une plage d’axe à l’aide de paramètres de nombre ou de date. Ensuite, à mesure que les utilisateurs naviguent dans les visualisations, les axes se mettent à jour de manière synchrone. Vos utilisateurs peuvent ainsi analyser les données des visualisations plus facilement et avec précision. En limitant la plage des données, vous pouvez afficher un sous-ensemble de données sans filtrer les données sous-jacentes et sans incidence sur la moyenne mobile de vos données.

Vous pouvez également utiliser les plages d’axes dynamiques pour augmenter ou diminuer la plage d’un axe sans filtrer les données sous-jacentes. Cette option est utile pour montrer les progrès par rapport à un objectif ou afficher une moyenne mobile.

## Types de champ pris en charge

Les plages d’axes dynamiques prennent en charge tous les paramètres compatibles avec l’axe continu sélectionné, par exemple :

- Paramètres numériques
- Paramètres temporels (date ou date/heure)

## Configurer une plage d’axe dynamique basée sur une sélection

Depuis Tableau 25.3, vous pouvez mettre à jour automatiquement la plage des axes en fonction de la sélection de zone, éliminant ainsi le besoin de workflows séparés pour les paramètres et les actions de paramètres.

1. Depuis une feuille de calcul, faites un clic droit sur l’axe et choisissez Modifier l’axe…
2. Pour la plage, choisissez Personnalisé.
3. Développez les menus déroulants, choisissez Mise à jour sur interaction pour les points de départ et de fin de la plage.
4. Fermez la boîte de dialogue.
5. Revenez à votre visualisation et sélectionnez une zone de la visualisation pour définir la valeur correspondante pour le point de plage choisi.  
      
    ![Boîte de dialogue Modifier l’axe avec la possibilité de définir une plage personnalisée de début et de fin en fonction de l’interaction.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/dynamic_axis_selection.png)

## Configurer une plage d’axe dynamique avec un paramètre existant

Vous pouvez également configurer votre plage d’axe dynamique en la liant à un paramètre existant.

1. Depuis une feuille de calcul, [créez un paramètre](https://help.tableau.com/current/pro/desktop/fr-fr/parameters_create.htm) pour votre axe.
2. Faites un clic droit sur l’axe et choisissez Modifier l’axe.
3. Pour la plage, choisissez Personnalisé. Ensuite, sélectionnez le paramètre que vous avez créé pour l’étendue de l’axe de début ou de fin.
4. Fermez la boîte de dialogue.
5. Si vous utilisez plusieurs feuilles dans un tableau de bord, répétez ces étapes pour les axes des différentes feuilles.

![Animation montrant un paramètre utilisé pour créer une plage d’axe dynamique, puis montrant comment le filtrage est affecté par les plages dynamiques.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/dynamic_axis_ranges.gif)

## Comprendre les limitations et les cas extrêmes

Les plages d’axes dynamiques ne sont pas mises à jour au sein des [Histoires](https://help.tableau.com/current/pro/desktop/fr-fr/stories.htm). Si le paramètre utilisé pour l’axe est supprimé, la valeur du paramètre la plus récente reste utilisée comme étendue de l’axe. La prochaine fois que vous modifierez l’axe, un message d’erreur vous demandera de choisir un nouveau paramètre.