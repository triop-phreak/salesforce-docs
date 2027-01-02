---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dbf4a93f8e1baf2fc567b1bb8fe8b1302682879aeda58fd8aa15a90e56fce09b
title: Publier un flux sur Tableau Server ou Tableau Cloud
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/prep/prep_conductor_publish_flow.md
canonical_url: https://help.tableau.com/current/prep/fr-ca/prep_conductor_publish_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df522afd498d21c8ee6dc3468224c89304e9cca8d9e8ac27cc77199724695ae8
description: Publish a flow to Tableau Server or Tableau Cloud from Tableau Prep Builder.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Publier un flux sur Tableau Server ou Tableau Cloud

> [!IMPORTANT]
> 
> **Important :** Depuis la version 2020.4.1, vous n’avez plus besoin de Gestion des donnéese pour publier vos flux sur Tableau Server ou Tableau Cloud, ou pour exécuter des flux manuellement sur le Web. Cela n’est requis (avec Tableau Prep Conductor activé) que si vous prévoyez d’exécuter vos flux de manière programmée.

Publiez vos flux sur Tableau Server ou Tableau Cloud pour les partager avec d’autres ou les exécuter automatiquement selon une programmation et actualiser la sortie du flux à l’aide de Tableau Prep Conductor. Vous pouvez également exécuter manuellement des flux individuels sur le serveur. Vous devez d’abord publier les flux créés ou modifiés sur le Web (à partir de la version 2020.4) avant de pouvoir les exécuter.

Depuis Tableau Cloud version 2026.2.4, en tant qu’utilisateur Creator, vous pouvez également téléverser des flux directement sur votre site. Pour plus d’informations, consultez [Gérer un flux](https://help.tableau.com/current/online/fr-ca/prep_conductor_manage_flow.htm).

Pour plus d’informations sur la publication de flux sur le Web, consultez **Publication de flux** dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-ca/prep_web_auth.htm#publishing-flows) ou de [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/prep_web_auth.htm#publishing-flows). Pour plus d’informations sur l’exécution de flux, consultez [Exécuter votre flux](https://help.tableau.com/current/prep/fr-ca/prep_conductor_run_flow.htm).

## Avant de publier

Pour être sûr de pouvoir exécuter votre flux, vérifiez les points suivants :

1. Vérifiez que le flux ne comporte pas d’erreurs.
    
    Les flux qui contiennent des erreurs échouent lorsque vous tentez de les exécuter dans Tableau Server ou Tableau Cloud. Les erreurs qui se trouvent dans les flux sont identifiées par un point d’exclamation rouge et un point rouge avec un indicateur Erreurs en haut à droite de l’espace de travail.
    
    ![Un flux Tableau Prep affichant l’icône d’erreur en forme de triangle rouge pour les étapes de flux comportant des erreurs.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_flow_error.png)
2. Vérifiez que votre flux n’inclut pas des connecteurs d’entrée ou des fonctionnalités non compatibles avec votre version de Tableau Server. Les flux créés sur le Web sont toujours compatibles avec la version du serveur sur laquelle ils sont créés.
    
    Depuis Tableau Prep Builder, vous pouvez toujours publier des flux qui incluent des connecteurs ou des fonctionnalités non encore pris en charge dans votre version de Tableau Server, mais vous ne pouvez pas programmer leur exécution.
    
    Par exemple, le connecteur SAP HANA a été introduit dans Tableau Prep Builder version 2019.1.4 mais ce connecteur n’est pas pris en charge avant Tableau Server version 2019.2 pour Tableau Prep Conductor. Lorsque vous publiez le flux, un message s’affiche comme l’exemple ci-dessous :
    
    ![Une notification pour montrer qu’une version obsolète de Tableau Prep Conductor est exécutée.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_incompatible2.png)
    
    **Remarque :** pour programmer l’exécution de flux sur Tableau Server, vous devez utiliser Tableau Server version 2019.1 ou ultérieure, et Tableau Prep Conductor doit être activé.
    
    Pour exécuter votre flux dans Tableau Server, vous devez prendre les mesures appropriées pour rendre le flux compatible. Pour savoir comment travailler avec des flux incompatibles, consultez la rubrique [Compatibilité de version avec Tableau Prep](https://help.tableau.com/current/prep/fr-ca/prep_conductor_compatibility.htm).
3. Les flux qui incluent des étapes d’entrée ou de sortie avec des connexions à un partage réseau nécessitent l’établissement d’une liste autorisée. Tableau Cloud ne prend pas en charge cette option et les fichiers doivent être compressés avec le flux lors de la publication.
    
    **Remarque :** actuellement, les flux créés sur le Web ne peuvent être publiés que vers une base de données ou une source de données publiée.
    
    **Tableau Prep Builder**
    
    Les étapes d’entrée et de sortie de flux qui pointent vers des fichiers stockés sur un partage réseau (chemin UNC) ne sont pas autorisées, à moins que le fichier et le chemin d’accès ne soient accessibles par le serveur et figurent sur la liste d’autorisations de votre entreprise. Si vous publiez le flux sans ajouter l’emplacement du fichier à votre liste d’autorisations, le flux sera publié, mais vous obtiendrez une erreur lorsque vous essaierez d’exécuter le flux manuellement ou en utilisant une planification dans Tableau Server.
    
    Si les fichiers ne sont pas stockés dans un emplacement figurant sur la liste autorisée, un message d’avertissement s’affiche lorsque vous publiez le flux.
    
    ![Un message d’erreur montrant que l’emplacement de sortie ne figure pas dans votre liste d’autorisations et n’associe pas la liste pour l’ajouter.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_serverfiles_safelist.png)
    
    Cliquez sur le lien « Liste » dans le message pour afficher la liste des emplacements autorisés. Déplacez vos fichiers vers l’un des emplacements de la liste et assurez-vous que votre flux pointe vers ces nouveaux emplacements.
    
    ![La liste des emplacements de fichiers de la liste d’autorisations.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_conductor_safelist_locations.png)
    
    Dans Tableau Server, pour configurer les chemins réseau autorisés, utilisez les options de commande tsm décrites à [Étape 4 : Liste autorisée des emplacements d’entrée et de sortie](https://help.tableau.com/current/server/fr-ca/prep_conductor_configure_network_shares.htm) dans l’aide de Tableau Server.
    
    Si vous ne souhaitez pas déplacer vos fichiers vers un emplacement de la liste autorisée, vous devez empaqueter les fichiers d’entrée avec le flux et publier la sortie de flux sur Tableau Server en tant que source de données publiée. Pour plus d’informations sur la configuration de ces options, consultez [Publier un flux depuis Tableau Prep Builder](#Publish) dans cette rubrique.
4. (**Tableau Prep Builder seulement**) Si les étapes de sortie de votre flux sont définies sur Publier en tant que source de données, toutes les étapes de sortie de flux doivent pointer vers le même serveur ou site où le flux est publié. Elles peuvent pointer vers différents projets sur ce serveur ou site, mais vous ne pouvez sélectionner qu’un seul serveur ou site.
    
    Pour définir l’emplacement de publication de vos étapes de sortie, procédez comme suit :
    
    1. Dans le volet Flux, sélectionnez l’étape de sortie.
    2. Dans le volet de publication, sélectionnez **Publier en tant que source de données**.
    3. Sélectionnez le serveur ou le site, ainsi que le projet où vous souhaitez publier le flux. Connectez-vous au serveur ou au site si nécessaire.
    4. Entrez un nom et une description pour chaque sortie.
        
        Le nom du fichier de sortie doit être suffisamment distinctif pour que la personne qui exécute le flux puisse facilement identifier les fichiers de sortie à actualiser. Le nom du fichier apparaît sur la page Vue d’ensemble et Connexions du flux dans Tableau Server ou Tableau Cloud.
    5. Enregistrez votre flux.
        
        ![Le champ « Enregistrer la sortie dans » est réglé sur Source de données publiée. Une table de données est affichée.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_publishasdatasource2.png)
        
        Pour plus d’informations sur la configuration des étapes de sortie en vue de la publication, consultez [Créer des fichiers d’extrait de données et des sources de données publiées](https://help.tableau.com/current/prep/fr-ca/prep_save_share.htm#Extract).
5. Définir votre méthode d’authentification serveur (2025.3 et versions ultérieures)
    
    Pour une meilleure prise en charge de l’authentification unique (SSO) et de l’authentification multifacteur (MFA), lorsque vous vous connectez à Tableau Server ou à Tableau Cloud depuis Tableau Prep Builder, vous pouvez choisir de vous authentifier à l’aide du navigateur intégré fourni avec Tableau Prep ou de votre navigateur externe. Le paramètre par défaut est Utiliser les paramètres du serveur.
    
    Lorsque vous vous connectez, Tableau Prep Builder vérifie si la méthode d’authentification préférée du serveur est réglée sur Navigateur externe. Cette option est activée par votre administrateur. Si ce paramètre n’est pas activé, Tableau Prep utilise par défaut le navigateur intégré. Vous pouvez également sélectionner manuellement une option différente dans le menu, et Tableau Prep utilisera la méthode sélectionnée lors de l’authentification.
    
    ![Menu « Méthode d’authentification du serveur Tableau Prep Builder ».](/tableau/current/fr-ca/prep/fr-ca/Img/prep_server_authentication_method_menu.png)
    
    Pour afficher ou modifier votre méthode d’authentification, procédez comme suit :
    
    1. Dans Tableau Prep Builder, dans le menu supérieur, sélectionnez Serveur > Méthode d’authentification du serveur.
    2. Dans le menu, cliquez sur l’une des options suivantes pour définir votre méthode d’authentification :
        
        - Utiliser les paramètres du serveur (par défaut) : utilisez la méthode d’authentification préférée définie par votre administrateur. Il peut s’agir du navigateur par défaut ou du navigateur intégré. Pour plus d’informations sur la configuration de ce paramètre, consultez [Options tsm configuration set](https://help.tableau.com/current/server-linux/fr-ca/cli_configuration-set_tsm.htm#wgserverauthenticationprepbuilderexternalbrowser).
        - Navigateur intégré: utilisez la version par défaut de Chromium fournie avec Tableau Builder.
        - Navigateur par défaut: utilisez le navigateur par défaut défini pour votre ordinateur, par exemple Chrome, Edge, Firefox, Safari, etc.

## Publier un flux depuis Tableau Prep Builder

**Remarque :** lorsque vous publiez un flux, vous êtes automatiquement affecté en tant que propriétaire du flux par défaut. Si le flux se connecte à une source de données publiée, le serveur utilise le propriétaire du flux pour se connecter à la source de données publiée. Seul l’administrateur de site ou de serveur peut modifier le propriétaire du flux, et uniquement pour lui-même.

1. Ouvrez votre flux dans Tableau Prep Builder.
2. Dans le menu supérieur, sélectionnez **Serveur** > **Publier le flux**.
    
    ![Un menu de serveur avec l’option Publier un flux.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_server_publish_flow.png)
3. Renseignez les champs de votre plateforme. Cliquez ensuite sur **Publier**. Tableau Server ou Tableau Cloud s’ouvre automatiquement dans votre navigateur par défaut sur la page **Vue d’ensemble** du flux.

1. Dans la boîte de dialogue Publier sur Tableau Server, renseignez les champs suivants :
    - **Projet :** Cliquez sur l’option déroulante pour sélectionner votre projet dans la hiérarchie de projet. Il doit s’agir du même projet que celui où les fichiers de sortie sont publiés.
    - **Nom :** Entrez un nom pour votre flux. Ce nom apparaît sur le serveur dans les pages Flux. Si vous souhaitez remplacer un flux existant, cliquez sur l’option déroulante pour sélectionner un nom dans la liste.
    - **Description (facultatif)  :** Entrez une description pour le flux.
    - **Balises (facultatif)  :** Cliquez sur Ajouter pour entrer une ou plusieurs balises afin d’identifier votre flux et le rendre plus facile à trouver pour les utilisateurs. Vous pouvez également ajouter des balises après publication dans les pages Flux sur Tableau Server.
2. Cliquez sur Modifier dans la section Connexions pour modifier les paramètres de connexion ou modifier l’authentification.
    
    ![Un formulaire pour la publication d’un flux sur Tableau Server.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_serverfiles2.png)
    
    #### Fichiers
    
    Par défaut, les connexions d’entrée de fichiers sont compressées avec le flux. Les fichiers compressés ne sont pas actualisés lors de l’exécution du flux dans Tableau Server. Tous les fichiers doivent avoir le même paramètre, soit Téléverser soit Connexion directe.
    
    **Connexion directe**
    
    Pour récupérer les données les plus récentes lors de l’actualisation des fichiers de sortie, sélectionnez Connexion directe si Tableau Server peut se connecter à l’emplacement du fichier et que l’emplacement figure sur la liste d’autorisations de votre entreprise.
    
    ![Publiez le flux sur Tableau Server avec des cases d’option pour choisir une connexion.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_serverfiles.png)
    
    **Fichiers stockés dans un partage réseau**
    
    Si vos étapes d’entrée ou de sortie pointent vers des fichiers stockés sur un partage réseau (chemin UNC) et que l’emplacement ne figure pas dans la liste d’autorisations de votre entreprise, un message d’avertissement s’affiche. Cliquez sur le lien dans le message pour afficher la liste des emplacements figurant sur la liste autorisée, déplacez vos fichiers et pointez les étapes d’entrée et de sortie vers le nouvel emplacement de fichier. Pour plus d’informations, consultez l’étape 3 dans [Avant de publier](#pre-publish).
    
    Pour savoir comment ajouter des emplacements à la liste d’autorisations de votre entreprise, consultez [Étape 4 : Liste d’autorisations des emplacements d’entrée et de sortie](https://help.tableau.com/current/server/fr-ca/prep_conductor_configure_network_shares.htm) dans l’aide de Tableau Server.
    
    ![Un message d’erreur montrant que l’emplacement de sortie ne figure pas dans votre liste d’autorisations et n’associe pas la liste pour l’ajouter.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_serverfiles_safelist.png)
    
    **Paramètres dans le chemin du fichier d’entrée**
    
    À partir de la version 2022.1.1, vous pouvez planifier et exécuter des flux sur le Web qui incluent des paramètres dans le chemin d’accès du fichier d’entrée. Cela nécessite une connexion directe au fichier.
    
    Si vos fichiers sont empaquetés avec votre flux ou si vous utilisez une version antérieure de Tableau Prep, tous les paramètres inclus dans les chemins de fichier sont remplacés par la valeur actuelle (par défaut) et le chemin de fichier devient statique. Pour plus d’informations sur l’utilisation de paramètres dans les flux, consultez [Appliquer des paramètres aux étapes de saisie](https://help.tableau.com/current/prep/fr-ca/prep_parameters.htm#parameters_input_steps).
    
    #### Bases de données
    
    Si votre flux se connecte à une ou plusieurs bases de données, sélectionnez l’un des types d’authentification suivants pour vous connecter aux sources de données d’entrée de flux.
    
    - **Compte Exécuter en tant que serveur :** Le compte Exécuter en tant qu’utilisateur du serveur authentifie tous les utilisateurs.
    - **Inviter l’utilisateur :** Vous devez modifier la connexion dans Tableau Server et entrer les identifiants pour la base de données avant d’exécuter le flux.
    - **Mot de passe intégré :** les informations d’identification que vous avez utilisées pour vous connecter aux données seront enregistrées avec la connexion et utilisées lorsque le flux est exécuté selon un calendrier. Si vous ouvrez le flux pour le modifier, vous devrez saisir à nouveau vos informations d’identification.
        
        ![La boîte de dialogue Publier un flux sur Tableau Online avec les paramètres de connexion. Un mot de passe intégré est sélectionné.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_publishwithdatabase.png)
        
        **Ajouter des informations d’identification** (version 2020.1.1 et versions ultérieures)
        
        Si vous vous connectez à des connecteurs infonuagiques, vous pouvez ajouter vos informations d’identification directement à partir de la boîte de dialogue Publier le flux pour les intégrer au flux.
        
        1. Cliquez sur Modifier dans la section Connexions ou cliquez sur Modifier les informations d’identification dans le message d’avertissement. Cliquez ensuite sur Ajouter les identifiants dans le menu déroulant Authentification.
            
            ![La boîte de dialogue Publier un flux sur Tableau Server montrant la boîte de dialogue Connexions avec l’option Ajouter des identifiants.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_embed_cloud_cred2.png)
        2. Dans la boîte de dialogue de confirmation, cliquez sur Continuer. Tableau Prep Builder ouvre automatiquement la page Paramètres de compte pour le serveur auquel vous êtes connecté.
            
            ![La boîte de dialogue Ajouter des identifiants à votre compte.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_embed_cloud_cred3.png)
        3. Ajoutez vos identifiants, puis retournez à Tableau Prep Builder.
            
            ![L’onglet Paramètres du compte sur le serveur affichant une liste de sources de données et de boutons pour ajouter vos identifiants.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_embed_cloud_cred4.png)
        4. Dans la boîte de dialogue Terminer l’ajout des identifiants, cliquez sur Terminé.
            
            ![La boîte de dialogue Terminer l’ajout des identifiants, avec le bouton Terminé.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_embed_cloud_cred5.png)
        5. Cliquez sur Modifier dans la section Connexions et vérifiez que vos identifiants ont été ajoutés et intégrés dans votre flux.
            
            ![La boîte de dialogue Publier un flux sur Tableau Server montrant la boîte de dialogue Connexions avec les identifiants récemment ajoutés.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_embed_cloud_cred6.png)

1. Dans la boîte de dialogue Publier sur Tableau Cloud, renseignez les champs suivants :
    - **Projet :** Cliquez sur l’option déroulante pour sélectionner votre projet dans la hiérarchie de projet. Il doit s’agir du même projet que celui où les fichiers de sortie sont publiés.
    - **Nom :** Entrez un nom pour votre flux. Ce nom apparaît sur le serveur dans les pages Flux. Si vous souhaitez remplacer un flux existant, cliquez sur l’option déroulante pour sélectionner un nom dans la liste.
    - **Description (facultatif)  :** Entrez une description pour le flux.
    - **Balises (facultatif)  :** Cliquez sur Ajouter pour entrer une ou plusieurs balises afin d’identifier votre flux et le rendre plus facile à trouver pour les utilisateurs. Vous pouvez également ajouter des balises après publication dans les pages Flux sur Tableau Server.
2. Cliquez sur Modifier dans la section Connexions pour modifier les paramètres de connexion ou modifier l’authentification.
    
    ![Un formulaire pour la publication d’un flux sur Tableau Server.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_serverfiles2.png)
    
    #### Fichiers
    
    Tableau Cloud ne prend pas en charge les connexions de fichiers directes pour les données de l’étape de saisie et vous devez compresser vos fichiers avec le flux. Les fichiers compressés ne sont pas actualisés lors de l’exécution du flux dans Tableau Cloud.
    
    L’exécution de Tableau Prep Conductor pour actualiser des flux Tableau Prep qui se connectent à des fichiers plats via Bridge n’est pas prise en charge. Pour activer les actualisations de flux Prep Conductor réussies, déplacez le fichier plat vers un emplacement accessible directement par Tableau Cloud (Google Drive, Box, Dropbox, etc.)
    
    **Remarque :** la planification et l’exécution de flux qui incluent des paramètres dans le chemin du fichier d’entrée ne sont actuellement pas prises en charge dans Tableau Cloud car cela nécessite une connexion directe au fichier. Lorsque vous publiez le flux, tous les paramètres inclus dans les chemins de fichier sont remplacés par la valeur actuelle (par défaut) et le chemin de fichier devient statique.  
      
    Comme option de rechange, vous pouvez exécuter des flux avec des paramètres dans le chemin du fichier dans Tableau Prep Builder ou à l’aide de la ligne de commande. Pour plus d’informations sur l’utilisation de paramètres dans les flux, consultez [Appliquer des paramètres aux étapes de saisie](https://help.tableau.com/current/prep/fr-ca/prep_parameters.htm#parameters_input_steps).
    
    #### Bases de données
    
    Pour garder les données à jour lors de la publication des flux sur Tableau Cloud, vous ne pouvez vous connecter directement qu’aux sources de données hébergées dans le nuage. Pour plus d’informations sur les connexions directes prises en charge par Tableau Cloud, consultez [Autoriser les connexions directes aux données hébergées sur une plateforme de nuage](https://help.tableau.com/current/online/fr-ca/to_connect_live_sql.htm).
    
    Si vous vous connectez à des sources de données locales, à partir de la version 2025.1, vous pouvez utiliser un client Tableau Bridge pour vous connecter et actualiser vos données dans Tableau Cloud. Pour utiliser le client Tableau Bridge :
    
    - Le client Tableau Bridge doit être configuré pour utiliser un pool Bridge Client (plutôt que le pool par défaut)
    - Un ou plusieurs clients Bridge connectés doivent être inclus dans le pool et les clients doivent être actifs
    - Le domaine doit être spécifié via le Liste d’autorisation de réseau privé et configuré pour faire partie du pool.
    
    ![Paramètres du site Tableau Bridge affichant la configuration du pool Bridge.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_bridge_setting.png)
    
    Pour plus d’informations, consultez [Configurer le pool Bridge Client](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm) dans l’aide de Tableau Cloud.
    
    **Remarque** : En cas de connexion à des sources de données locales dans les versions précédentes de Tableau Prep, vous devez d’abord convertir les sources de données en une source de données publiée et Tableau Cloud peut utiliser un client Tableau Bridge pour vous connecter à vos données si Tableau Bridge est configuré pour cette source de données.
    
    Pour plus d’informations sur l’utilisation de Tableau Bridge, consultez [Autoriser vos éditeurs à conserver des connexions en direct aux données locales](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm#clientsummary).
    
    Si votre flux se connecte à une source de données basée dans le nuage qui prend en charge une connexion directe, sélectionnez l’un des types d’authentification suivants pour vous connecter aux sources de données d’entrée de flux.
    
    - **Inviter l’utilisateur :** Vous devez modifier la connexion dans Tableau Cloud et entrer les identifiants pour la base de données avant d’exécuter le flux.
    - **Mot de passe intégré :** les informations d’identification que vous avez utilisées pour vous connecter aux données seront enregistrées avec la connexion et utilisées lorsque le flux est exécuté selon un calendrier. Si vous ouvrez le flux pour le modifier, vous devrez saisir à nouveau vos informations d’identification.
    
    ![La boîte de dialogue Publier un flux sur Tableau Online avec les paramètres de connexion.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_publishdatasource_online.png)
    
    - Si vous n’utilisez pas de client Tableau Bridge pour vous connecter à votre source de données locales, sélectionnez la case d’option Publier la source de données. Sélectionnez cette option pour convertir la connexion d’entrée de la source de données en une source de données publiée lorsque vous publiez le flux sur Tableau Cloud.
    
    Si Tableau Bridge est configuré pour la source de données et que la source de données est prise en charge par Tableau Cloud, les données peuvent être actualisées lors de l’exécution du flux. Voir [Autoriser les connexions directes aux données hébergées sur une plateforme de nuage](https://help.tableau.com/current/online/fr-ca/to_connect_live_sql.htm) pour plus d’informations.
    
    - Pour remplacer les connexions de la source de données sur site pour le flux dans Tableau Prep Builder par la source de données publiée, sélectionnez Mettre à jour les entrées de flux pour utiliser les sources de données publiées dans la section Options supplémentaires avant de publier votre flux.
    
    Si vous ne cochez pas cette case, le flux dans Tableau Prep Builder reste connecté à la source de données locale sur site et le flux dans Tableau Prep Builder risque de ne pas être synchronisé avec la version publiée du flux. Pour continuer à travailler avec votre flux, vous devrez télécharger le flux sur Tableau Cloud pour le modifier, puis le republier.
    
    ![La boîte de dialogue Publier un flux sur Tableau Online avec la case à cocher « Mettre à jour les entrées de flux pour utiliser les sources de données publiées » en surbrillance.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_conductor_publish_online4.png)
    
    **Ajouter des informations d’identification** (version 2020.1.1 et versions ultérieures)
    
    Si vous vous connectez à des connecteurs infonuagiques, vous pouvez ajouter vos informations d’identification directement à partir de la boîte de dialogue Publier le flux pour les intégrer au flux.
    
    1. Cliquez sur Modifier dans la section Connexions ou cliquez sur Modifier les informations d’identification dans le message d’avertissement. Cliquez ensuite sur Ajouter les identifiants dans le menu déroulant Authentification.
        
        ![La boîte de dialogue Publier un flux sur Tableau Online montrant la boîte de dialogue Connexions avec l’option Ajouter des identifiants.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_embed_cloud_Online_cred2.png)
    2. Dans la boîte de dialogue de confirmation, cliquez sur Continuer. Tableau Prep Builder ouvre automatiquement la page Paramètres de compte pour le serveur auquel vous êtes connecté.
        
        ![La boîte de dialogue Ajouter des identifiants à votre compte.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_embed_cloud_cred3.png)
    3. Ajoutez vos identifiants, puis retournez à Tableau Prep Builder.
        
        ![L’onglet Paramètres du compte sur le serveur affichant une liste de sources de données et de boutons pour ajouter vos identifiants.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_embed_cloud_cred4_254.png)
    4. Dans la boîte de dialogue Terminer l’ajout des identifiants, cliquez sur Terminé.
        
        ![La boîte de dialogue Terminer l’ajout des identifiants, avec le bouton Terminé.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_embed_cloud_cred5.png)
    5. Cliquez sur Modifier dans la section Connexions et vérifiez que vos identifiants ont été ajoutés et intégrés dans votre flux.
        
        ![La boîte de dialogue Publier un flux sur Tableau Online montrant la boîte de dialogue Connexions avec les identifiants récemment ajoutés.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_embed_cloud_Online_cred6.png)

### Qui peut le faire?

- Les rôles Administrateur de serveur, Administrateur de site (Creator) et Creator autorisent l’accès complet en matière de connexion et de publication.
- L’utilisateur doté du rôle Creator peut effectuer des tâches de création Web.
- Explorer (peut publier)