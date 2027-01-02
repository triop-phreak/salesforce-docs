---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32a7c71fd903c096561772bf52915f0cae6addaf0d0dc68ddc2e3586f6c8fddf
title: Créer et modifier des flux publiés sur le Web
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/web_author_flows.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/web_author_flows.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc6cfb71ad9bb966ff4f2fd6700364709b5351a6f8abc2d3bd8b06f024d52afa
description: Create and interact with flows on the web in Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Créer et modifier des flux publiés sur le Web

Depuis la version 2020.4, vous pouvez créer et modifier des flux sur Tableau Server pour nettoyer vos données et les préparer. Connectez-vous à vos données, créez un nouveau flux ou modifiez un flux existant et votre travail est automatiquement enregistré toutes les quelques secondes au fur et à mesure. Créez des brouillons de flux qui ne sont disponibles que pour vous ou publiez votre flux pour le mettre à disposition d’autres utilisateurs. Exécutez vos flux individuels directement depuis le Web ou exécutez vos flux automatiquement de manière programmée à l’aide de Tableau Prep Conductor si Gestion des données est sous licence. Pour plus d’informations, consultez [Tableau Prep sur le Web](https://help.tableau.com/current/server-linux/fr-ca/prep_web_auth.htm).

Pour plus d’informations sur la configuration du processus Création de flux Tableau Prep sur Tableau Server, consultez [Création de flux Tableau Prep](https://help.tableau.com/current/server-linux/fr-ca/server_process_prep_flow_authoring.htm).

Effectuez les tâches décrites dans cet article pour activer la création Web pour les flux et autres fonctionnalités de flux sur le Web.

## Activer ou désactiver la création Web de flux pour un site

Activée par défaut, cette option contrôle si les utilisateurs peuvent créer et modifier des flux sur Tableau Server ou Tableau Cloud

1. Dans un navigateur Web, connectez-vous au serveur en tant qu’administrateur et accédez au site et cliquez sur Paramètres.
2. Dans la section **Création Web**, désélectionnez ou sélectionnez Flux. Autoriser les utilisateurs à modifier les flux dans leur navigateur pour activer ou désactiver la fonctionnalité.
    
    ![Les paramètres de création Web et la case « Flux ». Autoriser les utilisateurs à modifier les flux dans leur navigateur. » est cochée et mise en surbrillance.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_pwa_admin.png)
3. Si vous souhaitez que la modification prenne effet immédiatement, redémarrez le serveur. Sinon, la modification est appliquée après l’expiration du cache de la session serveur où lors de la prochaine connexion de l’utilisateur, après déconnexion.

## Activer les tâches liées

_Pris en charge dans Tableau Cloud et Tableau Server à partir de la version 2021.3.0._

Utilisez l’option Tâches liées pour programmer jusqu’à 20 flux à exécuter l’un après l’autre. Les tâches liées peuvent être exécutées sur des programmations seulement lorsque l’option Tâches liées est sélectionnée. Pour plus d’information sur la configuration des tâches liées, consultez Programmer des tâches liées.

Depuis la version 2022.1, les tâches liées sont activées par défaut dans les paramètres du serveur et pour toutes les nouvelles programmations de flux que vous créez. Dans les versions précédentes, les administrateurs doivent d’abord activer l’option.

Si vous avez plusieurs sites, vous pouvez désactiver les tâches liées pour chaque site en décochant les cases décrites ci-dessous.

Si le paramètre est désactivé après la planification de tâches liées, toutes les tâches en cours d’exécution se terminent et les tâches liées planifiées sont masquées et ne s’affichent plus dans l’onglet Tâches planifiées.

**Activer les tâches liées** (version 2021.4 et versions antérieures)

1. Dans un navigateur Web, connectez-vous au serveur en tant qu’administrateur et accédez au site sur lequel vous souhaitez activer l’option Tâches liées pour les flux. Sur un site, cliquez sur Paramètres.
2. Dans la section **Tâches liées**, sélectionnez Autoriser les utilisateurs à programmer des tâches liées pour autoriser les administrateurs à configurer des programmations de manière à exécuter des tâches liées.
3. Sélectionnez Autoriser les utilisateurs à exécuter des tâches liées manuellement avec Exécuter maintenant pour autoriser les utilisateurs à exécuter des tâches de flux liées à l’aide de l’option Exécuter maintenant.
    
    ![Le paramètre du site avec deux cases à cocher pour permettre la programmation ou l’exécution manuelle des tâches liées.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_linked_tasks_settings.png)

## Activer les paramètres de flux

Autorisez les utilisateurs à programmer et exécuter des flux qui incluent des paramètres. Les paramètres permettent aux utilisateurs de mettre à l’échelle leurs flux en les créant une seule fois, puis en modifiant les valeurs des paramètres de manière à s’adapter à différents scénarios de données.  

Les paramètres peuvent être entrés dans une étape d’entrée pour le nom du fichier et son chemin d’accès, le nom de la table, ou lors de l’utilisation de requêtes SQL personnalisées, dans une étape de sortie pour le nom du fichier et son chemin d’accès et le nom de table, et dans n’importe quel type d’étape pour les filtres ou les valeurs calculées.

À partir de Tableau Prep Builder et Tableau Cloud version 2023.2, vous pouvez ajouter des paramètres système aux noms de sortie de flux pour inclure automatiquement la date et l’heure de début de l’exécution du flux.

Les paramètres de flux peuvent être appliqués au niveau du serveur pour inclure tous les sites sur Tableau Server. Les paramètres peuvent être désactivés au niveau du site pour inclure uniquement des sites spécifiques.

Pour plus d’information sur l’utilisation des paramètres dans des flux, consultez [Créer et utiliser des paramètres dans les flux](https://help.tableau.com/current/prep/fr-ca/prep_parameters.htm) dans l’aide de Tableau Prep.

1. Dans un navigateur Web, connectez-vous au serveur en tant qu’administrateur et accédez au site sur lequel vous souhaitez activer les Paramètres de flux. Sur un site, cliquez sur Paramètres.
2. Dans la section **Paramètres de flux**, sélectionnez Autoriser les utilisateurs à programmer et exécuter des flux qui incluent des paramètres pour activer la fonctionnalité.
3. (version 2023.2 et versions ultérieures) Sélectionnez Autoriser l’application des paramètres générés par le système, tels que les horodatages, aux noms de sortie pour permettre aux utilisateurs d’ajouter un horodatage au nom de sortie du flux lors de l’exécution pour les types de sortie de fichier et de source de données publiée.
4. Sélectionnez Autoriser les paramètres qui peuvent accepter n’importe quelle entrée pour permettre à toute personne exécutant le flux d’entrer n’importe quelle valeur de paramètre dans le flux au moment de l’exécution.
    
    > [!IMPORTANT]
    > 
    > **Important :** la définition de cette option permet à tout utilisateur de flux d’entrer n’importe quelle valeur dans un paramètre, exposant potentiellement des données auxquelles l’utilisateur ne devrait pas avoir accès.
    
    Si cette option n’est pas sélectionnée, les utilisateurs peuvent uniquement choisir à partir d’une liste prédéfinie de valeurs de paramètres. Tous les flux incluant des paramètres qui acceptent n’importe quelle valeur ne peuvent pas être exécutés ou programmés pour s’exécuter.
    
    ![La boîte de dialogue Paramètres de flux. Toutes les cases sont cochées : Autoriser les utilisateurs à programmer et exécuter des flux qui incluent des paramètres, Autoriser l’application des paramètres générés par le système, tels que les horodatages, aux noms de sortie et Autoriser les paramètres qui peuvent accepter n’importe quelle entrée. ](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_parameters_settings.png)

## Activer Tableau Prep Conductor

Si Gestion des données est sous licence, activez cette option pour permettre aux utilisateurs de planifier et de suivre les flux dans Tableau Server et Tableau Cloud. Pour plus d’informations sur les exigences de configuration supplémentaires pour Tableau Prep Conductor, consultez [Tableau Prep Conductor](https://help.tableau.com/current/server/fr-ca/server_process_prep_conductor.htm).

1. Dans un navigateur Web, connectez-vous au serveur en tant qu’administrateur et accédez au site sur lequel vous souhaitez activer Tableau Prep Conductor. Sur un site, cliquez sur Paramètres.
2. Dans la section **Tableau Prep Conductor**, sélectionnez Autoriser les utilisateurs à planifier et surveiller les flux pour activer la fonctionnalité.
    
    ![Sous Paramètres de Tableau Prep Conductor, la case « Autoriser les utilisateurs à programmer et surveiller les flux » est cochée.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_pwa_admin3.png)

## Activer l’option Exécuter maintenant

Contrôlez si les utilisateurs ou uniquement les administrateurs peuvent exécuter les flux manuellement à l’aide de l’option Exécuter maintenant. Gestion des données n’est pas nécessaire pour exécuter les flux manuellement.

1. Dans un navigateur Web, connectez-vous au serveur en tant qu’administrateur et accédez au site sur lequel vous souhaitez activer l’option Exécuter maintenant pour les flux. Sur un site, cliquez sur Paramètres.
2. Dans la section **Exécuter maintenant**, sélectionnez Autoriser les utilisateurs à exécuter des travaux manuellement avec Exécuter maintenant pour activer la fonctionnalité.
    
    ![Sous Paramètres de l’option Exécuter maintenant, la case « Autoriser les utilisateurs à exécuter des tâches manuellement avec Exécuter maintenant » est cochée.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_pwa_admin2.png)
    
    Décochez la case si seuls les administrateurs de serveur peuvent exécuter des flux manuellement.

## Abonnements à des flux

Vous pouvez contrôler si les utilisateurs peuvent recevoir des notifications de flux concernant des tâches planifiées en cas d’exécutions de flux réussies. Gestion des données est nécessaire pour activer les notifications.

1. Dans un navigateur Web, connectez-vous au serveur en tant qu’administrateur et accédez au site sur lequel vous souhaitez activer les abonnements aux flux. Sur un site, cliquez sur Paramètres.
2. Dans la section **Abonnements aux flux**, sélectionnez Autoriser les utilisateurs à envoyer ou à recevoir des courriels incluant des données de sortie de flux pour activer la fonctionnalité. ![Le paramètre du site Abonnements aux flux affiche la case à cocher permettant d’envoyer et de recevoir des notifications par courriel, qui y est sélectionnée.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_subscribe_site.png)
    
    **Remarque :** l’option de joindre un type de fichier .csv ou .xlsx au courriel n’est disponible que pour les environnements sur site.

## Activer les extensions Tableau Prep

_Pris en charge dans Tableau Server et Tableau Cloud à partir de la version 2021.2.0_

Définissez cette option pour contrôler si les utilisateurs peuvent se connecter à Einstein Discovery pour exécuter des modèles prédictifs sur les données de leur flux.

Vous pouvez utiliser des modèles basés sur Einstein Discovery pour évaluer en bloc les prédictions des données de votre flux lors de la création de flux sur le Web. Les prédictions peuvent vous aider à prendre des décisions plus éclairées et à prendre des mesures pour améliorer les résultats de votre entreprise.

Vous devrez configurer des paramètres supplémentaires pour inclure des prédictions dans notre flux. Pour plus d’informations, consultez [Ajouter des prédictions Einstein Discovery à votre flux](https://help.tableau.com/current/prep/fr-ca/prep_predictions.htm) et [Configurer l’intégration Einstein Discovery](https://help.tableau.com/current/server/fr-ca/config_einstein_extensions.htm#einstein-discovery-tableau-prep-extensions).

1. Dans un navigateur Web, connectez-vous au serveur en tant qu’administrateur et accédez au site sur lequel vous souhaitez activer les extensions Tableau Prep. Sur un site, cliquez sur Paramètres > Extensions.
2. Dans la section **Extensions de Tableau Prep**, sélectionnez Autoriser les utilisateurs à se connecter à Einstein Discovery pour activer la fonctionnalité.
    
    ![Une zone de texte qui décrit les extensions Tableau Prep. La case « Autoriser l’utilisateur à se connecter à Einstein Discovery » est cochée.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_pwa_admin_einstein_discovery.png)

## Activer ou désactiver l’enregistrement automatique

Activée par défaut, cette fonctionnalité enregistre automatiquement le travail de flux d’un utilisateur toutes les quelques secondes.

Bien que cela ne soit pas recommandé, les administrateurs peuvent désactiver l’enregistrement automatique sur un site à l’aide de la méthode de l’API REST de Tableau Server « Mettre à jour le site » et du paramètre `flowAutoSaveEnabled`. Pour plus d’informations, consultez [Méthodes du site de l’API REST Tableau Server : site de mise à jour](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_sites.htm#update_site). Pour plus d’informations sur l’enregistrement automatique sur le Web, consultez [Activer ou désactiver l’enregistrement automatique](#autosave).

Pour plus d’informations sur la configuration des paramètres du site, consultez [Référence de Paramètres du site](https://help.tableau.com/current/server/fr-ca/sites_add.htm) dans l’aide de Tableau Server.

## Autres articles de cette section