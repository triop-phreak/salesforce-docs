---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 14c6c513a5ec2195993a8410f8d17fa345155e90d562afb3dad69945266e7744
title: Modifier une source de données publiée
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/edit_datasources.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/edit_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19486ae4bcc4b0165949b733af3db065c7a78f36ffd75f29b51e4d5953c867ac
description: Edit, test, and roll back changes to a published data source without disrupting workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Modifier une source de données publiée

Imaginez que vous avez publié une source de données et que votre équipe utilise la source de données dans plusieurs classeurs.C’est un bon début, mais vous avez en tête quelques modifications qui amélioreront considérablement votre source de données.Avant de mettre en œuvre ces modifications, vous souhaitez voir à quoi ressemblent vos modifications proposées dans Tableau.Et surtout, vous devez tester vos modifications pour vous assurer qu’elles n’auront pas d’impact négatif sur les classeurs existants qui utilisent la source de données.

La modification d’une source de données publiée vous permet de tester les modifications et d’apporter des améliorations à votre source de données tout en la conservant comme source de données unique.

**Remarque** : seuls les utilisateurs ayant un rôle sur le site de Creator peuvent modifier les sources de données publiées dans le navigateur.

Vous pouvez également _étendre_ une source de données publiée en apportant vos modifications dans une nouvelle source de données.Une source de données publiée étendue superpose vos remplacements dans une nouvelle source de données sans modifier la source de données d’origine et conserve une connexion à cette source de données d’origine.Pour plus d’informations, consultez [Développer les sources de données publiées](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_extend_compose.htm).

## Apporter des modifications et les tester

Que vous créiez une nouvelle source de données publiée ou que vous modifiiez une source de données publiée existante, vous pouvez créer des relations et modifier le modèle de données à partir du volet Source de données sans quitter votre navigateur.Utilisez ensuite le Calepin pour tester vos modifications, créer des dossiers, organiser des hiérarchies et renommer des champs et des alias avant de publier votre source de données.Lors de la modification de votre source de données, vous disposerez des mêmes fonctions et fonctionnalités que pour la création dans Tableau Cloud.Pour plus d’informations, consultez [Comparatif des fonctionnalités de création Web et de Tableau Desktop](https://help.tableau.com/current/pro/desktop/fr-fr/server_desktop_web_edit_differences.htm).

Pour modifier une source de données publiée :

1. À partir de la page Démarrer ou Explorer, accédez à la source de données que vous souhaitez modifier.
2. Cliquez sur Modifier la source de données.  
    ![Bouton Modifier les sources de données](/tableau/current/fr-fr/public/desktop/fr-fr/Img/edit_published_data_source.png)
3. Cliquez sur le volet Source de données pour effectuer des jointures ou modifier le schéma.
4. Cliquez sur la feuille Calepin.
5. Dans le volet Données, créez des dossiers, organisez des hiérarchies, renommez des champs et leurs alias ou mettez à jour les métadonnées enregistrées avec la source de données publiée.
6. Faites glisser et déposez les champs sur le Calepin pour vous assurer que vos modifications fonctionnent comme prévu.
7. Cliquez sur Publier.

Comme avec les classeurs, vous pouvez également Publier en tant que si vous souhaitez effectuer une copie de la source de données.

**Remarque :** les espaces personnels ne prennent pas en charge les sources de données publiées.

## Annuler les modifications

Pour revenir à la dernière version de la source de données publiée :

1. Accédez à la source de données que vous souhaitez rétablir.
2. Cliquez sur Fichier.
3. Choisissez Revenir au contenu publié.

![Menu déroulant Fichier, option Revenir au contenu publié](/tableau/current/fr-fr/public/desktop/fr-fr/Img/revert_to_published.png)

La dernière version publiée de cette source de données est restaurée.

## Comprendre les connexions prises en charge

La modification des sources de données publiées ne prend pas en charge les sources de données qui utilisent des mots de passe intégrés dans Tableau Cloud et Tableau Server.

De plus, le volet Source de données n’est pas disponible pour les types de connexion de sources de données publiées non compatibles, y compris, mais sans s’y limiter, les types de fichiers .hyper.Pour voir quels types de connexion sont pris en charge, voir [Creators : se connecter à des données sur le Web](https://help.tableau.com/current/public/desktop/fr-fr/creator_connect.htm).

## En savoir plus sur les autorisations

Pour modifier une source de données publiée, vous aurez besoin d’une licence Creator disposant des autorisations Enregistrer ou Enregistrer sous pour les sources de données dans le dossier respectif.Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/online/fr-fr/permissions.htm).

## Modifier les sources de données publiées par un flux

Si vous apportez des modifications à une source de données qui a été publiée par un flux, les modifications seront écrasées lors du prochain flux planifié.Au lieu de cela, modifiez la source de données dans le flux.Pour plus d’informations, consultez [Publier un flux sur Tableau Server ou Tableau Cloud](https://help.tableau.com/current/prep/fr-fr/prep_conductor_publish_flow.htm).