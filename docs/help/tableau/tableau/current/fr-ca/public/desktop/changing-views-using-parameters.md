---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61dacd829bd02cf6d79251940b55fbc81aa53e90639e9e04fa1f0c7832a6d10c
title: Utiliser des paramètres pour améliorer l’interactivité des vues
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/changing-views-using-parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/changing-views-using-parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c85b19ce4c199eb05b0de072f7562db1a5d5badc6edf2efde5316a9cdeff0289
description: Use parameters and calculated fields to let viewers interactively change what a view displays.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Utiliser des paramètres pour améliorer l’interactivité des vues

Les paramètres sont utiles lorsque vous souhaitez ajouter de l’interactivité et de la flexibilité à un rapport, ou pour expérimenter des scénarios de simulation. Supposons que vous hésitiez sur les champs à inclure dans votre vue ou la disposition la plus adaptée pour vos utilisateurs de type Viewer. Vous pouvez intégrer des paramètres dans votre vue pour que les utilisateurs de type Viewer puissent choisir leur mode préféré de visualisation des données.

Lorsque vous utilisez des paramètres, vous devez les lier à la vue d’une manière ou d’une autre :

- Vous pouvez utiliser des paramètres dans les calculs et les champs calculés qui sont utilisés dans la vue.
- Vous pouvez afficher la commande de paramètre dans la vue pour que les utilisateurs puissent sélectionner les paramètres.
- Vous pouvez référencer des paramètres dans les [actions de paramètres](https://help.tableau.com/current/public/desktop/fr-ca/actions_parameters.htm).

Avant de commencer, choisissez les champs qui doivent être interactifs. Par exemple, vous pouvez permettre aux utilisateurs de visualiser les catégories dans une dimension par couleur ou de visualiser les données de vente sur une période qu’ils choisissent, et ainsi de suite. L’exemple décrit ici met en place une table dans laquelle les utilisateurs peuvent sélectionner les dimensions à afficher dans les colonnes et les lignes.

**Visionnez une vidéo :** Pour une présentation détaillée, visionnez [Parameters | Oh, the places you’ll go!](https://youtu.be/Xk9HnpmWtsU) (45 minutes).  
  
**En savoir plus :** consultez [Utiliser des paramètres pour ajouter plusieurs vues à votre visualisation](http://www.tableau.com/fr-ca/about/blog/2015/7/lrtt-parameters-alter-your-viz-40767) sur le blogue[](https://www.tableau.com/fr-ca/about/blog) de Tableau, ainsi que plusieurs rubriques pratiques sur l’utilisation des paramètres sur le site Web [Data School](https://www.thedataschool.co.uk/).

## Créer les paramètres

Ces étapes utilisent l’exemple de classeur « Hypermarché » pour créer de nouveaux paramètres.

1. Ouvrez Tableau Desktop et ouvrez l’exemple de classeur appelé « Hypermarché ».
2. Dans le volet Données, cliquez sur la flèche déroulante en haut à droite et sélectionnez Créer un paramètre.
3. Dans la boîte de dialogue Créer un paramètre, suivez la procédure ci-dessous :

1. Attribuez un nom approprié au paramètre, de sorte que les utilisateurs de type Viewer puissent voir l’effet de la modification. Cet exemple utilise **Select Column 1 Heading** (sélectionner l’en-tête de la colonne 1).
2. Pour **Type de données**, sélectionnez **Chaîne**.
3. Pour les **Valeurs autorisées**, sélectionnez **Liste**, saisissez **Aucun** comme première valeur de la liste, puis appuyez sur **Entrée**.
4. Complétez la liste en saisissant les noms des champs de dimension supplémentaires que vous souhaitez exposer en utilisant le paramètre.
    
    **Remarque :** Cet exemple utilise les champs de nom du client, segment du client, région, service et catégorie. Il s’agit de dimensions de même type de données (chaîne). Si vous souhaitez inclure une mesure, tel qu’un profit, dans cette liste, vous avez la possibilité de convertir la mesure en valeur de chaîne. Cette opération est possible lorsque vous générez le champ calculé à l’aide de la fonction `STR()`. Cet article concerne uniquement le scénario mettant en œuvre le même type de données.
    
    Les alias **Afficher en tant que** pointent vers le nom du champ. Pour cet exercice, vous pouvez les laisser en l’état.
    
    ![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/change-view-parameters-DPV.png)
5. Cliquez sur **OK** pour retourner à la boîte de dialogue Champ calculé.

5. Répétez l’étape précédente pour créer les paramètres supplémentaires suivants :
    
    - Sélectionnez l’en-tête de la colonne 2
    - Sélectionner l’en-tête de la ligne 1
    - Sélectionner l’en-tête de la ligne 2
    
    **Conseil :** au lieu de saisir chaque valeur dans la liste, cliquez sur **Ajouter à partir de > Paramètres** pour les ajouter à partir de **Select Column 1 Heading**.

## Créer les champs calculés

La procédure utilise l’exemple Hypermarché pour créer les champs calculés qui tireront profit de vos paramètres.

1. Dans le volet Données, cliquez sur la flèche déroulante en haut à droite et sélectionnez Créer un champ calculé.
2. Dans la boîte de dialogue Champ calculé, dans Nom, saisissez Catégorie de la colonne 1.
3. Dans la boîte de dialogue Champ calculé pour **Formule**, générez le calcul suivant :
    
    `CASE [Select Column 1 Heading]   WHEN 'Customer Name' THEN [Customer Name]   WHEN 'Customer Segment' THEN [Customer Segment]   WHEN 'Region' THEN [Region]   WHEN 'Department' THEN [Department]   WHEN 'Category' THEN [Category]   ELSE ''   END`
    
    ![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/change-views-parameters2.png)
    
    Vérifiez que le message d’état indique que la formule est valide, puis cliquez sur **OK**.
    
    **Remarque :** ELSE tient compte de la valeur **Aucun** que vous avez fournie dans le paramètre, puis renvoie une chaîne vide.
4. Créez trois champs calculés supplémentaires, un pour chacun des paramètres supplémentaires que vous avez créés :
    
    | Nom de paramètre | Nom de champ calculé |
    | --- | --- |
    | Sélectionnez l’en-tête de la colonne 2 | Catégorie de la colonne 2 |
    | Sélectionner l’en-tête de la ligne 1 | Catégorie de la ligne 1 |
    | Sélectionner l’en-tête de la ligne 2 | Catégorie de la ligne 2 |
    
    La formule de base pour chaque champ calculé est la même que dans l’étape précédente, si ce n’est que vous référencez un paramètre différent dans chaque `CASE``statement.`

## Donner aux utilisateurs de type Viewer un moyen d’interagir avec les vues

À présent, exposez le contrôle des paramètres afin que les utilisateurs puissent sélectionner les catégories qu’ils souhaitent afficher.

1. Pour chaque paramètre que vous avez créé, suivez la procédure suivante :
    
    Sous Paramètres, faites un clic droit sur le paramètre et sélectionnez **Afficher la commande de paramètre**.
    
    ![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/change-views-parameters4.png)
2. Dans le volet Données, faites glisser les champs calculés que vous avez créés vers les étagères Colonnes et Lignes.
3. Dans le volet Données, faites glisser une mesure vers la vue. Dans cet exemple, **Ventes** est placé sur **Étiquette** dans la fiche Repères.
4. Testez vos paramètres en sélectionnant les champs dans les contrôles de paramètres.
    
    **Conseils :**
    
    - Triez les champs de dimension dynamique par ordre alphabétique.
    - Masquez les étiquettes de champ pour les lignes et les colonnes.
    
    ![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/change-views-parameters5.png)
5. Réinitialisez tous les paramètres sur **Aucun** et publiez le classeur sur Tableau Server.
    
    ![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/change-views-parameters6.png)
    
    Les utilisateurs de type Viewer peuvent configurer leurs propres rapports, enregistrer leurs réglages de paramétrage et partager les vues avec d’autres utilisateurs.

## Information supplémentaire

Pour en savoir plus sur la création dynamique de vues, consultez [Échanger des mesures à l’aide de paramètres](https://help.tableau.com/current/pro/desktop/fr-ca/parameters_swap.htm).

Pour plus d’informations sur les différentes zones de l’interface Tableau où vous pouvez créer et incorporer des paramètres, consultez la section [Créer des paramètres](https://help.tableau.com/current/public/desktop/fr-ca/parameters_create.htm) et les rubriques associées dans l’aide de Tableau Desktop.

**Avis de non-responsabilité :** Cette rubrique inclut l’information sur les paramètres provenant d’un blogue tiers, [The Information Lab : Data School](http://www.thedataschool.co.uk/blog/). Notez que, bien que nous fassions tous les efforts possibles pour que les références au contenu tiers soient précises et à jour, l’information fournie ici peut changer sans préavis en cas de modifications apportées aux sites.