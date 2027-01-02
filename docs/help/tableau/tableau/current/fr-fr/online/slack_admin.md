---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 375f88e3bb0a8ac5d1c086f4acf8ae93eef6f3d4fcb97b68d0c17e63746cca3c
title: Intégrer Tableau avec Slack
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/slack_admin.md
canonical_url: https://help.tableau.com/current/online/fr-fr/slack_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f6dd06ff54e065b6378f91c97cca0246af4d8f65f7f699c7d1ae5a6b50da8494
description: Integrate a Tableau site with a Slack workspace.
---
[Passer au contenu principal](#main-content)

# Intégrer Tableau avec un espace de travail Slack

Depuis la version 2021.3, Tableau Server et Tableau Cloud prennent en charge l’intégration avec l’application Tableau pour Slack. Votre équipe peut ainsi collaborer, partager des instantanés Tableau, rechercher du contenu Tableau et recevoir des notifications sur les données Tableau, là où elle travaille dans l’espace de travail Slack.

L’application de Tableau pour Slack vous permet de connecter votre site Tableau à un espace de travail Slack. Une fois l’application activée, les utilisateurs de Tableau peuvent :

- Voir les notifications dans Slack lorsque des membres de l’équipe partagent du contenu avec eux, lorsqu’ils sont mentionnés dans un commentaire ou lorsque les données atteignent un seuil spécifié dans une alerte basée sur les données. Si un administrateur de site dans Tableau Cloud ou un administrateur de serveur dans Tableau Server active les notifications sur un site, les utilisateurs peuvent contrôler les notifications qu’ils reçoivent dans Slack en configurant leurs [Paramètres de compte](https://help.tableau.com/current/pro/desktop/fr-fr/useracct.htm).
- Afficher un aperçu d’une visualisation lorsqu’une URL Tableau est collée dans Slack. Les utilisateurs peuvent ainsi partager un contenu lié aux données avec le contexte directement dans Slack.
- Rechercher des vues ou des classeurs Tableau dans les DM et canaux Slack.
- Accéder aux contenus récents et favoris depuis l’application Tableau pour Slack.

Pour plus d’informations, voir [Recevoir des notifications, effectuer des recherches et partager à l’aide de l’application Tableau pour Slack](https://help.tableau.com/current/pro/desktop/fr-fr/slack_tableau.htm).

**Remarque :** certaines préférences de notification peuvent ne pas être disponibles si les fonctionnalités sont désactivées pour votre site. Par exemple, si le paramètre Visibilité utilisateur est défini sur Limité, les notifications sont désactivées. Pour plus d’informations, consultez [Référence des paramètres de site](https://help.tableau.com/current/online/fr-fr/sites_add.htm) et [Gérer la visibilité des utilisateurs du site](https://help.tableau.com/current/online/fr-fr/user_visibility.htm#user).

Pour intégrer Slack à votre site Tableau, vous devez suivre plusieurs étapes de configuration, certaines dans Tableau, et d’autres dans l’espace de travail Slack auquel vous souhaitez vous connecter. Cette présentation décrit ces étapes pour les administrateurs de site Tableau sur Tableau Cloud ou un administrateur de serveur Tableau sur Tableau Server, et les administrateurs d’espace de travail Slack.

**Exigences**

L’activation de Tableau dans Slack nécessite à la fois un administrateur d’espace de travail Slack et un administrateur de site Tableau dans Tableau Cloud, ou un administrateur de serveur Tableau dans Tableau Server.

## Connecter un site Tableau Cloud à un espace de travail Slack

Les administrateurs de site Tableau Cloud peuvent connecter un ou plusieurs sites Tableau Cloud à un seul espace de travail Slack. Cependant, vous ne pouvez pas connecter un site Tableau à plusieurs espaces de travail Slack. La connexion comprend les tâches suivantes :

- **Administrateur de site Tableau** : demandez l’autorisation d’accéder à l’espace de travail Slack via les paramètres de site de Tableau.
- **Administrateur de l’espace de travail Slack** : ajoutez l’application Tableau pour Slack à un espace de travail Slack en approuvant une demande de l’administrateur Tableau pour l’autorisation d’accéder à l’espace de travail Slack.
- **Administrateur de site Tableau** : connectez votre site Tableau à Slack.

### Étape 1 : Demandez l’autorisation d’accéder à l’espace de travail Slack

**Administrateur de site Tableau**

1. Connectez-vous au site sur lequel vous souhaitez vous connecter à Slack. Dans la page **Paramètres** de votre site, sélectionnez l’onglet **Intégrations**.  
    ![Onglet Intégrations dans les paramètres du site Tableau](/tableau/current/fr-fr/online/fr-fr/Img/slack_settings.png)
2. Sous **Connectivité**, sélectionnez **Connexion à Slack**.  
    Suivez l’invite pour vous connecter à votre espace de travail Slack.
3. Demandez l’installation de l’application Tableau pour Slack. Cette demande est transmise à l’administrateur de l’espace de travail Slack. Vous pouvez ajouter un message à l’administrateur de l’espace de travail, si nécessaire.
4. Sélectionnez **Soumettre**.
    
    L’administrateur Slack recevra une notification pour la demande. Pour plus d’informations sur ce processus, consultez le [Guide de l’administrateur sur la gestion de Slack](https://slack.com/resources/slack-for-admins/app-management) dans la documentation de Slack.
    
    Slackbot (le centre de notifications de Slack) vous avertira lorsque votre demande sera approuvée.

### Étape 2 : Ajoutez l’application Tableau pour Slack à l’espace de travail Slack

**Administrateur d’espace de travail Slack**

Approuvez la demande de l’administrateur de site Tableau dans Gérer les applications pour ajouter l’application Tableau pour Slack à l’espace de travail Slack.

Pour plus d’informations, consultez le [Guide de l’administrateur sur la gestion de Slack](https://slack.com/resources/slack-for-admins/app-management) dans la documentation de Slack.

### Étape 3 : Connectez votre site Tableau à Slack

**Administrateur de site Tableau**

Une fois que l’administrateur de l’espace de travail Slack a approuvé l’application Tableau, un administrateur Tableau peut finaliser la connexion de l’application à un site Tableau.

1. Dans la page **Paramètres** de votre site, sélectionnez l’onglet **Intégrations**.  
    ![Onglet Intégrations dans les paramètres du site Tableau](/tableau/current/fr-fr/online/fr-fr/Img/slack_settings.png)
2. Sous **Connectivité** , sélectionnez **Connexion à Slack**.
3. Suivez l’invite pour vous connecter à votre espace de travail Slack.
4. Sélectionnez **Autoriser** pour permettre à votre site Tableau d’accéder à l’espace de travail Slack.

Le site Tableau et l’espace de travail Slack sont désormais connectés.

## Déconnecter un site Tableau de Slack

En tant qu’administrateur de site, vous pouvez déconnecter un site Tableau d’un espace de travail Slack en sélectionnant **Déconnecter de Slack** dans l’onglet **Intégrations** des paramètres du site. Les utilisateurs continueront à recevoir des notifications pendant un certain temps. Les informations client OAuth que vous avez ajoutées à l’étape 2 sont conservées et peuvent être utilisées pour la connexion à un nouvel espace de travail, si nécessaire.

En tant qu’utilisateur Slack, vous pouvez vous déconnecter de Slack en sélectionnant **Déconnexion de Tableau** dans l’onglet **Accueil** de l’application Tableau pour Slack.

## Mettre à jour votre application Tableau pour Slack

Lorsqu’une nouvelle version de l’application Tableau pour Slack est disponible, Tableau recommande de mettre à jour l’application pour maintenir les performances de l’application et utiliser les nouvelles fonctionnalités.

Pour mettre à jour l’application Tableau pour Slack :

1. Dans la page **Paramètres** de votre site, sélectionnez l’onglet **Intégrations**.  
    ![Onglet Intégrations dans les paramètres du site Tableau](/tableau/current/fr-fr/online/fr-fr/Img/slack_settings.png)
2. Sous **Connectivité** , sélectionnez **Connexion à Slack**.
3. Sélectionnez **Mettre à jour**.

**Remarque :** les mises à jour d’applications appliquées par n’importe quel administrateur Tableau affectent tous les sites Tableau connectés au même espace de travail.

## Résoudre les problèmes de l’application Tableau pour Slack

Il est recommandé de [gérer les approbations d’applications pour votre espace de travail Slack](https://slack.com/intl/fr-fr/help/articles/222386767-G%C3%A9rer-les-approbations-d%E2%80%99application-depuis-votre-espace-de-travail) . Cependant, si votre espace de travail Slack autorise les utilisateurs non-administrateurs à supprimer des applications, il peut arriver qu’un utilisateur supprime l’application Tableau pour Slack pour le site. Dans ce scénario, d’autres utilisateurs verront l’application Tableau pour Slack, mais ses fonctionnalités ne fonctionneront pas comme prévu. Pour résoudre ce problème, demandez à votre administrateur Slack de désinstaller et de réinstaller l’application Tableau pour Slack. Ensuite, demandez à votre administrateur de suivre les étapes pour connecter Slack à votre site Tableau.

Si l’aperçu de votre lien Tableau ne se déploie pas dans Slack, vérifiez que le jeton **files:read** autorise les **bots** dans l’application Tableau pour les [étendues d’autorisations Slack](https://api.slack.com/scopes).