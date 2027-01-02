---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b06b5230409ea913106d29e33cee08203092b8a6ba154d6bcf0c084cfd398ac
title: "Creators : préparer les données sur le Web"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/creator_data_prep.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/creator_data_prep.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2791951c014322fb890c8b0606c25ddde9e45a7f9db32f65c9746efe8b94fee4
description: As a Creator, prepare data on the web using the Data Source page in Tableau Cloud or Server.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Préparer les données sur le Web

Après vous être connecté à des données dans Tableau Cloud ou Tableau Server, vous pouvez utiliser la page Source de données pour configurer la source de données et préparer vos données à des fins d’analyse. Il est crucial que les données soient mises en forme conformément aux règles de Tableau pour créer une vue ou effectuer une analyse dans Tableau, et pour communiquer des informations correctes aux bonnes personnes.

Cet article décrit comment préparer vos données dans le navigateur avec Tableau Cloud ou Tableau Server. La préparation de vos données à des fins d’analyse dans le navigateur offre plusieurs des fonctionnalités de Tableau Desktop. Pour connaître les différences spécifiques entre les deux, consultez le [Comparatif des fonctionnalités de création Web et de Tableau Desktop](https://help.tableau.com/current/pro/desktop/fr-ca/server_desktop_web_edit_differences.htm).

**Remarque sur l’actualisation des données :** si vous vous connectez à un **fichier plat** (Excel ou texte) publié, ces données ne seront pas actualisées même si elles sont modifiées. Si vos données se trouvent sur un **serveur local** et sont publiées sur le Web via Tableau Desktop, leur rendu s’effectuera en tant qu’extrait et les données ne seront pas actualisées. Si vous avez besoin que les données publiées via Tableau Desktop restent actuelles sur le Web, vous pouvez utiliser Tableau Bridge. Pour en savoir plus sur ces exigences, consultez [Mettre les données à jour](https://help.tableau.com/current/online/fr-ca/to_keep_data_fresh.htm) et [Utiliser Tableau Bridge pour garder les données à jour](https://help.tableau.com/current/pro/desktop/fr-ca/qs_refresh_local_data.htm).

## Présentation de la page Source de données

![Le volet source de données dans Tableau Cloud.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/online_datasource.png)

La page Source de données comporte quatre parties : 

### A : Volet gauche

Affiche des détails sur votre connexion de données. Par exemple, pour les données basées sur Excel, le volet gauche affiche le nom de votre classeur Excel, ainsi que les feuilles contenues dans ce classeur. Pour les bases de données, le volet gauche affiche le serveur, la base de données ou le schéma, et les tables de la base de données.

### B : Espace de travail

Lorsque vous êtes connecté à des données relationnelles et basées sur des fichiers, vous pouvez faire glisser une ou plusieurs tables vers la zone de l’espace de travail pour joindre des tables en vue d’une analyse.

Dans l’espace de travail, vous pouvez également joindre des tables issues de la même source de données ou de plusieurs sources de données.

### C : Grille de données

Vous pouvez utiliser la grille des données pour vérifier ou renommer des champs, créer des calculs, prévisualiser vos modifications, etc.

### D : Grille de métadonnées

Sélectionnez le bouton de grille des métadonnées pour afficher les champs de votre source de données sous forme de lignes. Cette vue est utile pour comprendre la structure de votre source de données.

## Configurer des sources de données

Après vous être connecté à vos données, utilisez la page Source de données pour configurer la source de données et préparer vos données à des fins d’analyse. Vous pouvez effectuer de nombreuses configurations optionnelles avant de commencer votre analyse. Les configurations que vous effectuez dans la page Source de données créent la source de données que Tableau utilise pour interpréter vos données et interagir avec elles.

[Planifier la source de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_plan.htm)

[Relier vos données](https://help.tableau.com/current/pro/desktop/fr-ca/relate_tables.htm)

[Se connecter à une requête SQL personnalisée](https://help.tableau.com/current/pro/desktop/fr-ca/customsql.htm)

[Lier vos données](https://help.tableau.com/current/pro/desktop/fr-ca/joining_tables.htm)

[Réunir vos données](https://help.tableau.com/current/pro/desktop/fr-ca/union.htm)

[Convertir un champ en un champ de date](https://help.tableau.com/current/pro/desktop/fr-ca/data_dateparse.htm)

[Permuter les données de colonnes en lignes](https://help.tableau.com/current/pro/desktop/fr-ca/pivot.htm)

[Nettoyer les données de fichiers Excel, CSV, PDF et Google Sheets à l’aide de l’Interpréteur de données](https://help.tableau.com/current/pro/desktop/fr-ca/data_interpreter.htm)

### Modifier et trier les champs de la grille de données

Vous pouvez apporter des modifications à vos champs dans la grille de données . Vous pouvez renommer vos champs, les regrouper, créer des alias, créer des champs calculés, modifier le type de données et convertir en une mesure.

[Comprendre les améliorations de la détection de type et de la désignation des champs](https://help.tableau.com/current/pro/desktop/fr-ca/data_clean_adm.htm)

[Démarrer avec les calculs dans Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/calculations_calculatedfields_create.htm)

[Convertir un champ en un champ de date](https://help.tableau.com/current/pro/desktop/fr-ca/data_dateparse.htm)

[Types de données](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_typesandroles_datatypes.htm)

[Types de champs : Dimensions et mesures, Bleu et vert](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_typesandroles.htm)

## Gérer les sources de données

[Modifier les sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/howto_connect.htm)

[Actualiser des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/refreshing_data.htm)

[Remplacer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_replace.htm)

[Fermer les sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/close_connection.htm)

[Enregistrer les sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/export_connection.htm)

[Exécuter SQL initial](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_initialsql.htm)