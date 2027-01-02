---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c85b6f99d30e2a90c3ba7a95f92cc700c3244053eb3ad59cb6a618c1c4fe5de
title: Modifier une source de données publiée
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/edit_datasources.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/edit_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ad7ef971e1e5798838ead2fae18caa7d5198fb75d3b5ccd5fb2f8f1a7d80a018
description: Edit, test, and roll back changes to a published data source without disrupting workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Modifier une source de données publiée

Imaginez que vous avez publié une source de données et que votre équipe utilise cette source de données dans plusieurs classeurs. C’est un bon début, mais vous avez en tête certaines modifications à apporter à votre source de données pour en faire une excellente source de données. Avant de mettre en œuvre ces modifications, vous souhaitez voir comment vos propositions se présentent dans Tableau. Surtout, vous devez tester vos modifications pour vous assurer qu’elles n’auront pas d’impact négatif sur les classeurs existants qui utilisent la source de données.

La modification d’une source de données publiée vous permet de tester les modifications et d’apporter des améliorations à votre source de données tout en la conservant comme une source de données unique.

**Remarque** : seuls les utilisateurs ayant un rôle Creator peut modifier les sources de données de publication dans le navigateur.

Vous pouvez également _étendre_ une source de données publiée en apportant vos modifications dans une nouvelle source de données. Une source de données publiée étendue superpose vos modifications dans une nouvelle source de données sans modifier la source de données d’origine et maintient une connexion à cette source de données d’origine. Pour plus d’informations, consultez [Étendre des sources de données publiées](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_extend_compose.htm).

## Modifier et tester les modifications

Si vous créez une nouvelle source de données publiée ou si vous modifiez une source de données publiée existante, vous pouvez créer des relations et modifier le modèle de données depuis la page « Source de données », sans quitter votre navigateur. Utilisez ensuite le bloc-notes pour tester vos modifications, créer des dossiers, organiser des hiérarchies et renommer des champs et des alias avant de publier votre source de données. Lors de la modification de votre source de données, vous disposerez des mêmes caractéristiques et fonctionnalités que lors de sa création dans Tableau Cloud. Pour plus d’informations, consultez [Comparaison des fonctionnalités de création Web et de Tableau Desktop](https://help.tableau.com/current/pro/desktop/fr-ca/server_desktop_web_edit_differences.htm).

Pour modifier une source de données publiée :

1. Depuis la page de démarrage ou d’exploration, accédez à la source de données que vous souhaitez modifier.
2. Cliquez sur Modifier la source de données.  
    ![Bouton Modifier la source de données](/tableau/current/fr-ca/public/desktop/fr-ca/Img/edit_published_data_source.png)
3. Cliquez sur la page Source de données pour effectuer des jointures ou modifier le schéma.
4. Cliquez sur la feuille Bloc-notes.
5. Dans le volet Données, créez des dossiers, organisez des hiérarchies, renommez des champs et leurs alias ou mettez à jour les métadonnées enregistrées avec la source de données publiée.
6. Faites glisser et déposez les champs sur le bloc-notes pour vous assurer que vos modifications fonctionnent comme prévu.
7. Cliquez sur Publier.

Tout comme pour les classeurs, vous pouvez également Publier en tant que si vous souhaitez faire une copie de la source de données.

**Remarque :** les espaces personnels ne prennent pas en charge les sources de données publiées.

## Annuler les modifications

Pour revenir à la dernière version de la source de données publiée :

1. Accédez à la source de données que vous souhaitez rétablir.
2. Cliquez sur Fichier.
3. Choisissez Revenir à la source de données publiée.

![Menu déroulant Fichier, option Revenir à la source de données publiée](/tableau/current/fr-ca/public/desktop/fr-ca/Img/revert_to_published.png)

Cette opération vous ramène à la dernière version publiée de cette source de données.

## Comprendre les connexions prises en charge

La modification des sources de données publiées n’est pas disponible pour les sources de données qui utilisent des mots de passe intégrés dans Tableau Cloud et Tableau Server.

De plus, la page Source de données n’est pas disponible pour les types de connexion aux sources de données publiées qui ne sont pas pris en charge, notamment les types de fichiers .hyper. Pour voir quels types de connexion sont pris en charge, consultez [Creators : se connecter à des données sur le Web](https://help.tableau.com/current/public/desktop/fr-ca/creator_connect.htm).

## En savoir plus sur les autorisations

Pour modifier une source de données publiée, vous aurez besoin d’une licence Creator disposant des autorisations Enregistrer ou Enregistrer sous pour les sources de données dans le dossier correspondant. Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/online/fr-ca/permissions.htm).

## Modifier les sources de données publiées par un flux

Si vous modifiez une source de données qui a été publiée par un flux, les modifications seront écrasées lors du prochain flux programmé. Modifiez plutôt la source de données dans le flux. Pour plus d’informations, consultez [Publier un flux sur Tableau Server ou Tableau Cloud](https://help.tableau.com/current/prep/fr-ca/prep_conductor_publish_flow.htm).