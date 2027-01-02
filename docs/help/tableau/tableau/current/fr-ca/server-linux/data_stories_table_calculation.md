---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05c82207d9c26f1fe21ce4ef48c2719de033fd1e01f4cd2492ab302d2a553f19
title: Utiliser un calcul de table dans une histoire basée sur des données Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/data_stories_table_calculation.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/data_stories_table_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 878d42076dbab2ac2f89e65a5542dc11933933b56dda7f6d6cabe27212711a96
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Utiliser un calcul de table dans une histoire basée sur des données Tableau

**Changements importants pour Tableau Histoires de données**

Les histoires de données Tableau ont été retirées dans Tableau Desktop, Tableau Cloud et Tableau Server en janvier 2025 (2025.1). Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez l’article [Comment Tableau Pulse alimenté en énergie Tableau AI les expériences liées aux données.](https://www.tableau.com/fr-ca/blog/tableau-pulse-and-tableau-ai)

Vous pouvez utiliser un calcul de table comme mesure dans une histoire basée sur des données Tableau en plus de la mesure que vous avez utilisée pour créer le calcul de table.

1. Dans la fiche Repères, cliquez sur le côté droit de votre champ pour ouvrir un menu, puis cliquez sur Calcul de table rapide.  
      
    ![Le menu qui s’ouvre lorsque vous cliquez avec le bouton droit sur un champ dans la fiche Repères. « Calcul de table rapide » est sélectionné.](/tableau/current/fr-ca/server-linux/fr-ca/Img/data_stories_quick_tablecalc.png)

1. Après avoir créé votre calcul de table, faites-le glisser vers Mesures dans le volet Données et renommez-le.  
      
    ![Une animation de déplacement du calcul de l’étagère vers le volet Données.](/tableau/current/fr-ca/server-linux/fr-ca/Img/data_stories_tablecalc_1.gif)

1. Faites glisser votre mesure d’origine (par exemple, Ventes) vers l’étagère Lignes, puis faites glisser votre nouveau calcul (par exemple, Somme des ventes) dans l’info-bulle. Votre visualisation peut rester la même, mais vous avez maintenant accès à la nouvelle mesure.  
      
    ![Une animation de déplacement de la mesure vers l’étagère.](/tableau/current/fr-ca/server-linux/fr-ca/Img/data_stories_tablecalc_2.gif)

1. Accédez à votre tableau de bord et faites glisser l’objet Histoire basée sur des données sur le tableau de bord. Les deux mesures apparaissent lors de la création de votre histoire.