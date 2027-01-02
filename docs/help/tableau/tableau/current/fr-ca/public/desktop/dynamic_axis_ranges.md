---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8c1b4c62191cc7a76a289596426d427d8bfbcc0a754c8e3756364699845a97c
title: Utiliser les plages d’axes dynamiques
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/dynamic_axis_ranges.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/dynamic_axis_ranges.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a9d998e1bca375fc61a75fb78e38765e3b5fdb5bfc831da27aa0d50282540e7
description: Use dynamic axis ranges to update a view's axis based on a parameter or user selection.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Utiliser les plages d’axes dynamiques

Il est essentiel que vos utilisateurs comprennent la plage représentée dans une visualisation afin de pouvoir analyser correctement les données. Surtout lors de l’analyse simultanée de plusieurs visualisations dans un tableau de bord ou de plusieurs feuilles de calcul, les utilisateurs peuvent facilement mal interpréter les données lorsque la plage des axes diffère entre les visualisations. Par exemple, lorsque deux graphiques à barres apparaissent l’un à côté de l’autre, les barres des deux graphiques peuvent sembler être de tailles équivalentes. Cependant, les axes peuvent avoir des plages très différentes, ce qui risque de fausser les comparaisons.

Pour aider les utilisateurs à comprendre la plage de l’axe, dans les versions 2023.3 et les versions ultérieures, les auteurs peuvent utiliser les plages d’axes dynamiques pour définir les valeurs minimales et maximales d’une plage d’axe à l’aide de paramètres numériques ou de paramètres de date. Ensuite, lorsque les utilisateurs parcourent les visualisations, les axes se mettent à jour de manière synchrone. Cela permet à vos utilisateurs d’analyser plus facilement et précisément les données figurant dans les visualisations. De plus, en limitant la plage des données, vous pouvez afficher un sous-ensemble de données sans filtrer les données sous-jacentes ni affecter la moyenne mobile de vos données.

Les plages d’axes dynamiques peuvent également être utilisées pour étendre ou réduire la plage d’un axe sans filtrer les données sous-jacentes. Cette fonction est idéale pour montrer les progrès accomplis par rapport à un objectif ou pour afficher une moyenne mobile.

## Types de champs pris en charge

Les plages d’axes dynamiques prennent en charge tout paramètre compatible avec l’axe continu sélectionné, par exemple :

- Paramètres numériques
- Paramètres temporels (date ou dateTime)

## Configurer une plage d’axe dynamique basée sur une sélection

À partir de Tableau 25.3, vous pouvez mettre à jour automatiquement la plage d’un axe en fonction de la sélection d’une zone, éliminant ainsi le besoin de flux de travail séparés pour les paramètres et les actions de paramètres.

1. Dans une feuille de calcul, faites un clic droit sur l’axe et sélectionnez Modifier l’axe…
2. Pour la plage, choisissez Personnalisé.
3. Développez les menus déroulants, choisissez Mis à jour en fonction de l’interaction pour définir les points de départ et de fin de la plage.
4. Fermez la boîte de dialogue.
5. Revenez à votre visualisation et sélectionnez une zone de la visualisation pour définir la valeur correspondant au point de plage choisi.  
      
    ![Boîte de dialogue Modifier l’axe avec l’option permettant de définir une plage personnalisée dont le début et la fin sont basés sur l’interaction.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dynamic_axis_selection.png)

## Configurer une plage d’axe dynamique avec un paramètre existant

Vous pouvez également configurer votre plage d’axe dynamique en la liant à un paramètre existant.

1. Dans une feuille de calcul, [créez un paramètre](https://help.tableau.com/current/pro/desktop/fr-ca/parameters_create.htm) pour votre axe.
2. Faites un clic droit sur l’axe et sélectionnez Modifier l’axe.
3. Pour la plage, choisissez Personnalisé. Sélectionnez ensuite le paramètre que vous avez créé pour l’étendue de l’axe de début ou de fin.
4. Fermez la boîte de dialogue.
5. Si vous utilisez plusieurs feuilles sur un tableau de bord, répétez ces étapes pour les axes des différentes feuilles.

![Une animation affiche un paramètre utilisé pour créer une plage d’axe dynamique, puis elle montre comment le filtrage est affecté par les plages dynamiques.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dynamic_axis_ranges.gif)

## Comprendre les limites et les cas extrêmes

Les plages d’axes dynamiques ne sont pas mises à jour dans [Histoires](https://help.tableau.com/current/pro/desktop/fr-ca/stories.htm). Si le paramètre utilisé pour l’axe est supprimé, la valeur du paramètre la plus récente est conservée comme étendue de l’axe. La prochaine fois que vous modifierez l’axe, un message d’erreur vous invitera à choisir un nouveau paramètre à utiliser.