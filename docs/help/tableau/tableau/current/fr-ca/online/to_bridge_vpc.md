---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b551829a5e787767d59e4e60cf7b8b54284cc72e4aecdcc6f62d9e904f1be4f
title: Se connecter aux données d’un nuage privé
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/to_bridge_vpc.md
canonical_url: https://help.tableau.com/current/online/fr-ca/to_bridge_vpc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee43e8ec67046e2962a8f76d3cc23e508db43d8454face3fb2674f33d60bd2a6
description: Connect to private cloud data such as Amazon Redshift and Snowflake using Bridge.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Se connecter aux données d’un nuage privé

Cette rubrique décrit comment un propriétaire de source de données peut publier une source de données qui se connecte aux données dans le nuage, par exemple Amazon Redshift et Snowflake, uniquement accessibles depuis un réseau privé.

Les sources de données qui se connectent aux données dans le nuage privé s’appuient sur Tableau Bridge pour garder les données à jour. Dans la plupart des cas, Tableau Cloud détecte automatiquement que Bridge est nécessaire dans le cadre du processus de publication. Dans certains cas toutefois, vous devrez peut-être configurer manuellement votre connexion afin d’utiliser Bridge.

Aucune étape supplémentaire n’est requise pour utiliser Bridge lors de la publication de [connexions virtuelles](https://help.tableau.com/current/online/fr-ca/dm_vconn_create_conn.htm) qui se connectent aux données du cloud.

Les tâches décrites dans cette rubrique supposent que Bridge a déjà été installé et est géré par votre administrateur de site.

Bridge prend en charge l’actualisation des données dans les sources de données intégrées à des classeurs. Consultez [Utiliser des sources de données intégrées](https://help.tableau.com/current/online/fr-ca/to_bridge_eds.htm).

## Limites

Bridge ne prend pas en charge les connexions en direct pour certaines sources de données basées sur des nuages privés. Ceux-ci incluent Google Drive, Box, OneDrive, Dropbox et Azure Data Lake Storage Gen2. Utilisez des connexions d’extraits pour garder les données à jour. Utilisez la version 20224.23.0209.1653 ou supérieure du client Bridge lors de la connexion à ces sources de données privées basées sur le nuage. Après la mise à niveau du client, republiez vos sources de données.

## Configurer des programmations pour les sources de données dans le nuage privé

Utilisez la procédure suivante pour vous assurer que les planifications Bridge sont utilisées pour maintenir à jour les extraits de vos sources de données basées sur le nuage privé.

1. Suivez les étapes 1 à 7 de la rubrique [Publier une source de données](https://help.tableau.com/current/pro/desktop/fr-ca/publish_datasources.htm) dans l’aide utilisateur de Tableau.
2. Si vous n’êtes pas déjà connecté à Tableau Cloud, connectez-vous et accédez à votre source de données.
3. Dans la page Source de données, cliquez sur l’onglet Connexions et cochez la case en regard de la connexion.
4. Dans le menu déroulant Actions en regard de la connexion, sélectionnez Modifier la connexion.
5. Dans la boîte de dialogue en regard du type de réseau, sélectionnez la case d’option Réseau privé et cliquez sur Enregistrer.
    
    ![La boîte de dialogue Modifier la connexion avec les sélections de type de réseau en surbrillance, y compris deux options : Tableau Online ou Réseau privé.](/tableau/current/fr-ca/online/fr-ca/Img/bridge_site_editconnection_private.png)
    
    **Remarque sur la modification de type de réseau**
    
    La modification du type de réseau ne modifie pas le type de réseau utilisé par les programmations existantes pour la source de données.
    
    Si vous modifiez le type de réseau d’une source de données à laquelle une programmation existante est associée, vous devez créer une nouvelle programmation. Cela signifie aussi que, si vous avez créé une programmation d’actualisation avant de modifier le type de réseau, vous devez la supprimer avant d’utiliser l’option Exécuter maintenant . Pour plus d’informations sur la suppression d’une programmation d’actualisation, consultez [Supprimer une programmation d’actualisation](https://help.tableau.com/current/online/fr-ca/to_sync_schedule.htm#schedule_delete).
    
    Vous pouvez passer à l’étape suivante de manière à ce qu’une programmation d’actualisation Bridge précédente soit automatiquement supprimée lorsque vous créez une nouvelle programmation d’actualisation dépendant de Bridge.
6. Suivez l’une des étapes ci-dessous en fonction de la programmation que vous devez configurer :
    
    - Pour une programmation d’actualisation Bridge, suivez les étapes décrites ici : [Ajouter ou mettre à jour une programmation existante](https://help.tableau.com/current/online/fr-ca/to_sync_schedule.htm#new_change_after_publish).
    - Pour une programmation Bridge héritée, suivez les étapes décrites ici : [Ajouter une nouvelle programmation ou mettre à jour une ancienne programmation Bridge existante](https://help.tableau.com/current/online/fr-ca/to_sync_schedule.htm#Add).
    
    **Remarque :** si vous aviez déjà configuré une programmation d’actualisation Tableau Cloud, elle sera automatiquement supprimée lorsque vous enregistrerez la programmation dépendant de Bridge.
7. Cliquez sur le bouton Programmer l’actualisation.

## Publier des sources de données dans le nuage privé qui utilisent des connexions en direct

Utilisez la procédure suivante pour vous assurer que les requêtes en direct Bridge sont utilisées pour maintenir les sources de données privées basées sur le nuage à jour.

Bridge ne prend pas en charge l’actualisation des connexions en direct avec des pools pour certaines sources de données privées basées sur le nuage. Pour plus d’informations, consultez [Limites](#limitations)

1. Dans Tableau Desktop, créez votre source de données.
2. Sélectionnez Serveur > Publier la source de données pour commencer le processus de publication. Si vous n’êtes pas déjà connecté à Tableau Cloud, vous serez invité à le faire.
3. Dans la boîte de dialogue Publier la source de données sur Tableau Cloud, configurez les diverses options de votre source de données, et veillez à effectuer les opérations suivantes :
    
    - Sous Authentification, cliquez sur Modifier et sélectionnez Mot de passe intégré.
    - Selon les données auxquelles la source de données est connectée ou la façon dont vous avez configuré la source de données, la boîte de dialogue de publication de connexion en direct peut s’afficher par défaut ou vous donner la possibilité de publier une connexion en direct ou un extrait. Si vous avez le choix entre plusieurs options, sélectionnez Conserver une connexion en direct.
4. Cliquez sur le bouton Publier. Une boîte de dialogue s’ouvre.
5. Dans la boîte de dialogue, cliquez sur le bouton Publier avec Bridge. Une fenêtre de navigateur s’ouvre alors dans Tableau Cloud.
    
    ![Un message d’erreur Tableau Cloud peut recommander d’ajouter Tableau Cloud à la liste des fournisseurs de données autorisés.](/tableau/current/fr-ca/online/fr-ca/Img/bridge_publish_vpc_live.png)
6. Dans la boîte de dialogue Publication terminée, cliquez sur le bouton Terminé.
7. Dans la page Source de données, cliquez sur l’onglet Connexions et cochez la case en regard de la connexion.
8. Dans la boîte de dialogue en regard du type Réseau, si elle n’est pas sélectionnée automatiquement, sélectionnez la case d’option Réseau privé et cliquez sur Enregistrer.
    
    ![La boîte de dialogue Modifier la connexion avec les sélections de type de réseau en surbrillance, y compris deux options : Tableau Online ou Réseau privé.](/tableau/current/fr-ca/online/fr-ca/Img/bridge_site_editconnection_private.png)

## Publier des sources de données privées basées sur le nuage compatibles OAuth

Tableau Bridge prend en charge OAuth lors de la connexion à des données privées qui utilisent OAuth et à des données publiques qui utilisent OAuth lorsqu’elles sont jointes à des données privées. Pour la plupart des sources de données, les connexions en direct et les données extraites sont prises en charge. Pour obtenir la liste des connecteurs Bridge pris en charge par OAuth, consultez [Authentification](https://help.tableau.com/current/online/fr-ca/to_sync_local_data.htm#Authenti).

**Remarque** : pour les sources de données Azure, la source de données doit être publiée sur Tableau Cloud au lieu de Tableau Desktop lorsque le type d’authentification OAuth est utilisé.

Les informations d’identification enregistrées ou les connecteurs de trousseau gérés sont pris en charge par OAuth. Le type de fonctionnalité dépend du connecteur que vous utilisez.

1. Dans Tableau Desktop, connectez-vous à vos données hébergées dans une base de données nuage privée.
2. Selon le connecteur, vous pouvez être invité à choisir le type d’authentification. Si des options vous sont fournies, sélectionnez Se connecter avec OAuth.
3. La page Source de données s’ouvre afin que vous puissiez préparer les données pour l’analyse et commencer à créer votre vue.
4. Choisissez de publier sous forme de connexion en direct ou d’extrait. Certaines sources de données, telles que Salesforce, ne prennent pas en charge les connexions en direct.
5. Pour les extraits, cliquez sur l’onglet Feuille pour créer et enregistrer l’extrait.
6. Sélectionnez Serveur > Publier la source de données pour commencer le processus de publication. Si vous n’êtes pas déjà connecté à Tableau Cloud, vous serez invité à le faire.
7. Sous Authentification, cliquez sur Sélectionner le type d’authentification. Les options affichées dépendent de la source de données. Dans la plupart des cas, les informations d’identification enregistrées sont recommandées. Pour plus d’informations sur, consultez [Actualiser les données à l’aide d’informations d’identification enregistrées](https://help.tableau.com/current/online/fr-ca/to_fresh_data_saved_credentials.htm).

- Si vous avez enregistré la source de données des informations d’identification dans les paramètres de mon compte, sélectionnez Incorporer <_nom de la source de données_\>.
- Pour les données extraites, choisissez d’autoriser ou non l’accès à l’actualisation. Lorsque vous autorisez l’accès à l’actualisation pour les extraits, vous êtes invité à configurer une programmation. Pour programmer une actualisation, vous devez utiliser des informations d’identification incorporées.

9. Lorsque Bridge est requis, votre connexion sera détectée comme privée lors de l’opération de publication. Pour modifier l’état de votre connexion réseau, cliquez sur le menu Actions et sélectionnez Modifier la connexion.