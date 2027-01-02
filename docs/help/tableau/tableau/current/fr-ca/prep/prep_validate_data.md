---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ab294213b571f281034e682ca39d835cc82cc4ba02598c0e6be6c8324fa534b
title: Utiliser les rôles de données pour valider vos données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/prep/prep_validate_data.md
canonical_url: https://help.tableau.com/current/prep/fr-ca/prep_validate_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4555fa751f06a8762013946db55a21aa983a86c6a36e9310cb3e031e793651b9
description: Use standard and custom data roles to validate data in Tableau Prep.
products:
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Utiliser les rôles de données pour valider vos données

**Remarque :** Les propriétaires de sources de données et les administrateurs Tableau peuvent ajouter des synonymes de noms et de valeurs de champs de données spécifiques pour Parlez aux données. Pour plus d’informations sur l’utilisation des rôles de données pour Parlez aux données, consultez [Ajouter des synonymes pour la fonctionnalité « Parlez aux données »](https://help.tableau.com/current/pro/desktop/fr-ca/ask_data_synonyms.htm) dans l’aide de Tableau Desktop.

> [!WARNING]
> 
> **Remarque** : La fonctionnalité Parlez aux données de Tableau a été retirée de Tableau Cloud février 2024 et de Tableau Server version 2024.2.

Utilisez les rôles de données pour identifier rapidement si les valeurs d’un champ sont valides ou non. Tableau Prep fournit un ensemble standard de rôles de données parmi lesquels vous pouvez faire votre choix. Vous pouvez autrement créer vos propres rôles à l’aide de valeurs de champ uniques dans votre ensemble de données.

Lorsque vous affectez un rôle de données, Tableau Prep compare les valeurs standard définies pour le rôle de données aux valeurs de votre champ. Toutes les valeurs qui ne correspondent pas sont marquées d’un point d’exclamation rouge. Vous pouvez filtrer votre champ de manière à ne voir que les valeurs valides ou non valides et prendre les mesures appropriées pour les corriger. Une fois que vous avez attribué un rôle de données à vos champs, vous pouvez utiliser l’option Regrouper les valeurs pour regrouper et associer des valeurs non valides à des valeurs valides en fonction de l’orthographe et de la prononciation.

**Remarque :** Depuis la version 2020.4.1, vous pouvez désormais créer et modifier des flux dans Tableau Server et Tableau Cloud. Le contenu de cette rubrique s’applique à toutes les plateformes, sauf mention spécifique. Pour plus d’informations sur la création de flux sur le Web, consultez [Tableau Prep sur le Web](https://help.tableau.com/current/server/fr-ca/prep_web_auth.htm) dans l’aide de Tableau Server.

## Attribuer des rôles de données standard à vos données

Attribuez les rôles de données fournis par Tableau Prep à votre champ de la même manière que vous affectez un type de données. Le rôle de données identifie ce que vos valeurs de données représentent si bien que Tableau Prep peut automatiquement valider les valeurs et mettre en surbrillance celles qui ne sont pas valides pour ce rôle.

![Champs sans rôle des données appliqué.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_roles3.png)

Par exemple, si vous avez des valeurs de champ pour des données géographiques, vous pouvez attribuer un rôle de données Ville. Tableau Prep compare alors les valeurs de champ à un ensemble de valeurs de domaine connues pour identifier les valeurs qui ne correspondent pas.

**Remarque :** chaque champ est analysé indépendamment si bien qu’une valeur de Ville « Portland » dans l’État « Washington » du pays « États-Unis » peut ne pas être une combinaison valide de ville et d’État, mais elle ne sera pas identifiée comme telle parce qu’il s’agit d’un nom de ville valide.

Tableau Prep Builder prend en charge les rôles de données suivants :

- Courriel
- URL
- Rôles géographiques (basés sur des données géographiques actuelles et identiques aux données utilisées par Tableau Desktop)
    
    - Aéroport
    - Indicatif régional (É.-U.)
    - CBSA/MSA
    - Ville
    - Circonscription (É.-U.)
    - Pays/région
    - Comté
    - NUTS Europe
    - État/province
    - Code postal

> [!TIP]
> 
> **Conseil :** dans Tableau Prep Builder version 2019.1.4 et sur le Web, si vous affectez un rôle géographique à un champ, vous pouvez également utiliser ce rôle de données pour associer et regrouper les valeurs avec la valeur standard définie par votre rôle de données. Pour plus d’informations sur le regroupement de valeurs à l’aide de rôles de données, consultez [Nettoyer et organiser les données](https://help.tableau.com/current/prep/fr-ca/prep_clean.htm#Group_datarole).

Pour attribuer un rôle de données à un champ, procédez comme suit :

1. Dans le volet Profil, le volet Résultats ou la grille de données, cliquez sur le type de données pour le champ.
2. Sélectionnez le rôle de données pour le champ.
    
    ![Le menu Rôle des données et le sous-menu géographique.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_datarolemenu.png)
    
    Tableau Prep compare les valeurs de données du champ aux valeurs de domaine ou modèles connus (pour le courriel ou l’URL) pour le rôle de données que vous sélectionnez et utilise un point d’exclamation rouge pour marquer toutes les valeurs qui ne correspondent pas.
3. Cliquez sur la flèche déroulante pour le champ et dans la section Afficher les valeurs, sélectionnez une option pour afficher toutes les valeurs ou uniquement les valeurs qui sont valides ou non valides pour le rôle de données.
    
    <table><tbody><tr><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_filterdataroles.png" alt="Le menu Plus d’options permet d’afficher uniquement les rôles des données valides ou non valides."></td><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_invalidroles.png" alt="Préparez les données sans aucun rôle des données valide appliqué."></td></tr></tbody></table>
4. Utilisez les options de nettoyage dans le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png)pour corriger les valeurs de champ qui ne sont pas valides. Pour plus d’informations sur le nettoyage de vos valeurs de champs, consultez [À propos des opérations de nettoyage](https://help.tableau.com/current/prep/fr-ca/prep_clean.htm#Edit).

## Créer des rôles de données personnalisés

> [!WARNING]
> 
> **Important** : Les rôles de données personnalisés seront retirés dans Tableau Cloud en février 2024 et dans la version 2024.2 de Tableau Server.

Depuis Tableau Prep Builder version 2019.3.1 et sur le Web, vous pouvez créer vos propres rôles de données personnalisés à l’aide des valeurs de champ de vos ensembles de données. Vous créez alors un ensemble standard de valeurs que vous-même ou d’autres personnes pouvez utiliser pour valider vos valeurs de champ lors du nettoyage des données. Sélectionnez le champ que vous souhaitez utiliser, appliquez des opérations de nettoyage si nécessaire, puis publiez-le sur Tableau Server ou Tableau Cloud pour l’utiliser dans votre flux ou partager vos rôles de données avec d’autres utilisateurs.

Si vous créez des rôles de données personnalisés lors de la modification de flux sur le Web, vous pouvez publier le rôle de données personnalisé directement sur le serveur auquel vous êtes connecté.

### Exigences

- Vous pouvez créer des rôles de données personnalisés à partir de champs individuels dans votre ensemble de données. La création de rôles de données personnalisés à partir d’une combinaison de champs n’est pas prise en charge.
- La publication de rôles de données dans des projets avec des autorisations verrouillées n’est pas prise en charge.
- Vous pouvez créer des rôles de données personnalisés uniquement pour les champs affectés à un type de données Chaîne et Nombre (entier).
- Lorsque vous créez un rôle de données personnalisé, Tableau Prep crée, dans votre flux, une étape de sortie spécifique à la publication du rôle de données.
- La publication de rôles de données personnalisés sur plusieurs sites dans le même flux n’est pas prise en charge. Si vous publiez le flux, vous devez publier le rôle de données personnalisé sur le même site ou serveur sur lequel le flux est publié.
- Les rôles de données personnalisés sont spécifiques au site, au serveur et au projet où vous les publiez. Tous les utilisateurs ayant des autorisations sur l’emplacement peuvent utiliser le rôle de données personnalisé, mais doivent être connectés au site ou au serveur pour le sélectionner ou l’appliquer. Les rôles de données personnalisés reçoivent l’autorisation par défaut pour le groupe Tous les utilisateurs pour les nouveaux projets au lieu de l’autorisation Aucune.
- Les rôles de données personnalisés ne sont pas spécifiques à une version. Lors de l’application d’un rôle de données personnalisé, la version la plus récente est appliquée.
- Après la publication sur Tableau Server ou Tableau Cloud, l’utilisateur ayant accès au site, au serveur et au projet peut visualiser tous les rôles de données dans cet emplacement.
    - Les utilisateurs disposant des autorisations appropriées peuvent déplacer, supprimer ou modifier les autorisations pour les rôles de données.
    - Les autorisations que vous pouvez définir et les actions que vous pouvez prendre sur un rôle de données personnalisé sont similaires à ce que vous pouvez faire avec un flux. Pour plus d’informations, consultez [Gérer un flux](https://help.tableau.com/current/server/fr-ca/prep_conductor_manage_flow.htm) et [Fonctionnalités d’autorisation](https://help.tableau.com/current/server/fr-ca/permissions.htm#permission-capabilities) dans l’aide de Tableau Server.
- Pour modifier un rôle de données, vous devez effectuer vos modifications dans ou Tableau Prep Builder dans le flux sur le Web, puis republier le rôle de données en utilisant le même nom pour le remplacer. Ce processus est similaire à la modification d’une source de données publiée.

### Créer un rôle de données personnalisé

1. Dans le volet Profil, dans la grille de données ou dans le volet Résultats, sélectionnez le champ que vous souhaitez utiliser pour créer un rôle de données personnalisé.
2. Cliquez sur Plus d’options![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) pour le champ et sélectionnez Publier en tant que rôle des données.
    
    ![Une fiche Profil dans un flux Tableau Prep affichant le menu Plus d’options avec l’option Publier en tant que rôle des données en surbrillance.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_custom_data_role.png)
3. Sélectionnez le serveur ou le projet où vous souhaitez publier le rôle de données.
    
    ![Le volet Sortie du flux Tableau Prep où vous sélectionnez le serveur et le projet sur lesquels vous souhaitez publier le rôle des données.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_custom_data_role3.png)
4. Cliquez sur Exécuter le flux pour créer le rôle de données. Une fois le processus de publication terminé avec succès, vous pouvez afficher votre rôle de données dans Tableau Server ou Tableau Cloud. Le traitement du rôle de données peut prendre un certain temps en fonction de la charge pesant sur votre site Tableau Server ou Tableau Cloud. Si votre rôle de données n’est pas disponible immédiatement, attendez quelques minutes, puis essayez de le sélectionner à nouveau.
    
    ![Un rôle des données personnalisé pour les matériaux pour la fabrication des briques affichant les valeurs incluses dans la définition du rôle des données.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_custom_data_role_server2.png)

### Appliquer un rôle de données personnalisé

1. Dans le volet Profil, le volet Résultats ou la grille de données, cliquez sur le rôle de données pour le champ auquel vous souhaitez appliquer le rôle de données personnalisé.
2. Sélectionnez Personnalisé, puis sélectionnez le rôle de données que vous souhaitez appliquer au champ.
    
    > [!IMPORTANT]
    > 
    > **Important :** dans Tableau Prep Builder, assurez-vous d’être connecté au site ou au serveur où le rôle de données a été publié, sinon vous ne verrez pas cette option.
    
    ![Un menu déroulant affichant les types de données, les rôles des données et un dictionnaire complet de matériaux pour la fabrication des briques avec 11 valeurs.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_custom_data_role2.png)
    
    Tableau Prep compare les valeurs de données du champ aux valeurs de domaine connues du rôle de données que vous sélectionnez et marque les valeurs qui ne correspondent pas à un point d’exclamation rouge.
    
    ![Une fiche Profil dans un flux Tableau Prep affichant un point d’exclamation rouge à côté des valeurs non valides pour un rôle des données attribué.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_custom_data_role_invalid.png)
3. Cliquez sur la flèche déroulante pour le champ et dans la section Afficher les valeurs, sélectionnez une option pour afficher toutes les valeurs ou uniquement les valeurs qui sont valides ou non valides pour le rôle de données.
    
    ![Une fiche Profil dans un flux Tableau Prep, avec l’option de menu Non valide sélectionnée pour afficher uniquement les valeurs qui ne sont pas valides pour le rôle des données.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_custom_data_role_invalid2.png)
4. Utilisez les options de nettoyage dans le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png)pour corriger les valeurs de champ qui ne sont pas valides. Pour plus d’informations sur le nettoyage de vos valeurs de champs, consultez [À propos des opérations de nettoyage](https://help.tableau.com/current/prep/fr-ca/prep_clean.htm#Edit).

### Afficher et gérer des rôles de données personnalisés

Vous pouvez afficher et gérer vos rôles de données personnalisés publiés sur Tableau Server et Tableau Cloud. Vous pouvez afficher tous les rôles de données personnalisés publiés sur votre site ou votre serveur. Cliquez sur Plus d’actions ![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) pour un rôle de données sélectionné afin de le déplacer vers un autre projet, modifier les autorisations ou le supprimer.

![La page Explorer avec un menu permettant d’afficher et de gérer vos rôles des données personnalisés qui sont publiés sur Tableau Server et Tableau Cloud.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_conductor_dataroles.png)

## Regrouper des valeurs similaires par rôle de données

**Remarque :** dans Tableau Prep Builder versions 2019.1.4 et 2019.2.1, cette option était étiquetée Correspondances des rôles de données.

Si vous affectez un rôle de données géographiques à une rubrique, vous pouvez utiliser les valeurs du rôle de données pour regrouper et associer les valeurs de votre champ en fonction de l’orthographe et de la prononciation afin de les normaliser. Vous pouvez utiliser Orthographe ou Orthographe et prononciation pour regrouper et associer les valeurs non valides aux valeurs valides.

Ces options utilisent la valeur standard définie par le rôle de données. Si la valeur standard ne se trouve pas dans votre exemple d’ensemble de données, Tableau Prep l’ajoute automatiquement et marque la valeur comme n’appartenant pas à l’ensemble de données d’origine. Pour plus d’informations sur l’attribution de rôles de données à des champs, consultez [Attribuer des rôles de données standard à vos données](#datarole).

Si vous souhaitez utiliser des rôles de données pour regrouper des valeurs, procédez comme suit.

1. Dans le volet Profil, le volet Résultats ou la grille de données, cliquez sur le type de données pour le champ.
2. Sélectionnez l’un des rôles de données suivants pour le champ :
    
    - Aéroport
    - Ville
    - Pays/région
    - Comté
    - État/province
    
    Depuis Tableau Prep Builder version 2019.3.2 et sur le Web, vous pouvez également choisir parmi vos rôles de données personnalisés.
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><th>Rôles de données type (version 2019.1.4 et versions ultérieures)</th><th>Rôles de données personnalisés (version 2019.3.2 et versions ultérieures)</th></tr><tr><td><p><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_datarolemenu.png" alt="Le menu Rôle des données et le sous-menu géographique."></p></td><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_custom_data_role2.png" alt="Un menu déroulant affichant les types de données, les rôles des données et un dictionnaire complet de matériaux pour la fabrication des briques avec 11&nbsp;valeurs."></td></tr></tbody></table>
    
    Tableau Prep compare les valeurs de données du champ aux valeurs de domaine connues du rôle de données que vous sélectionnez et marque les valeurs qui ne correspondent pas à un point d’exclamation rouge.
3. Cliquez sur Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png), sélectionnez Regrouper les valeurs (Regrouper et remplacer dans les versions précédentes), puis sélectionnez l’une des options suivantes :
    
    - Orthographe : fait correspondre les valeurs invalides aux valeurs valides les plus proches qui diffèrent par l’ajout, la suppression ou la substitution de caractères.
    - Prononciation et orthographe : fait correspondre les valeurs non valides à la valeur valide la plus similaire en fonction de l’orthographe et de la prononciation.
    
    ![Le sous-menu « Regrouper les valeurs par » affiche les options permettant de regrouper et associer des valeurs non valides pour le rôle des données.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_datarole_match3.png)
    
    Vous pouvez également cliquer sur l’icône ![L’icône Suggestions de Tableau Prep.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_suggestions_icon.png) Recommandationsdans le champ pour appliquer la recommandation au groupe et remplacer les valeurs non valides par des valeurs valides. Cette option utilise l’option Prononciation + Orthographe dans Regrouper les valeurs.
    
    Tableau Prep compare les valeurs par orthographe ou orthographe et prononciation, puis regroupe les valeurs similaires sous la valeur normalisée pour le rôle de données. Si la valeur standardisée ne figure pas dans votre ensemble de données, elle est ajoutée et marquée avec un point rouge.
    
    ![La boîte de dialogue Regrouper les valeurs par prononciation et orthographe permet de regrouper des valeurs similaires sous la valeur normalisée pour le rôle des données.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_datarole_match2.png)