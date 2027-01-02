---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 397e1b3248062f2a4b872d1d882d406e21c33d05c3a88301957ad0bce7daa7e5
title: Utiliser un calcul de table dans une histoire basée sur des données Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/data_stories_table_calculation.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/data_stories_table_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 788e7798934bfd06cc27ce98c69665e3e1e41f1e713ffdd4ac0e4f9d5db88ea9
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Utiliser un calcul de table dans une histoire basée sur des données Tableau

**Changements importants pour les Récits analytiques Tableau**

La fonction Récits analytiques de Tableau sera supprimée de Tableau Desktop, Tableau Cloud et Tableau Server en janvier 2025 (version 2025.1). Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez [Comment Tableau Pulse optimisé par Tableau AI réinvente l’expérience des données.](https://www.tableau.com/fr-fr/blog/tableau-pulse-and-tableau-ai)

Vous pouvez utiliser un calcul de table comme mesure dans une histoire basée sur des données Tableau en plus de la mesure que vous avez utilisée pour créer le calcul de table.

1. Dans la fiche Repères, cliquez sur le côté droit de votre champ pour ouvrir un menu, puis cliquez sur Calcul de table rapide.  
      
    ![Le menu qui s’ouvre lorsque vous cliquez avec le bouton droit sur un champ dans la fiche Repères. Un calcul de table rapide est sélectionné.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_quick_tablecalc.png)

1. Après avoir créé votre calcul de table, faites-le glisser vers Mesures dans le volet Données et renommez-le.  
      
    ![Une animation du déplacement du calcul depuis l’étagère vers le volet Données.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_tablecalc_1.gif)

1. Faites glisser votre mesure d’origine (par exemple Sales) vers l’étagère Lignes, puis faites glisser votre nouveau calcul (par exemple Sum of Sales) dans Infobulle. Votre visualisation peut rester identique, mais vous avez maintenant accès à la nouvelle mesure.  
      
    ![Une animation du déplacement de la mesure vers l’étagère.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_tablecalc_2.gif)

1. Accédez à votre tableau de bord et faites glisser l’objet Histoire basée sur des données sur le tableau de bord. Les deux mesures apparaissent lors de la création de votre histoire.