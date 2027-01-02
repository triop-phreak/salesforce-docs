---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 562001255783e5a98adc1bb901b9863bc6a56ef3bd49b368487cc54f312489c2
title: Modifier vos paramètres de compte
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/useracct.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/useracct.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f30f594d082eb5360a2f8f7cd28085d173cce5bf278d84789769b0cf851696e4
description: Manage your Tableau Cloud or Tableau Server account settings, credentials, and personal access tokens.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Modifier vos paramètres de compte

Dans Tableau Server et Tableau Cloud, votre page Paramètres du compte vous permet de gérer vos identifiants, vos paramètres de messagerie et les options d’interface utilisateur en un seul emplacement centralisé.

## Accéder à votre page Paramètres du compte

En haut d’une page, cliquez sur votre image de profil ou vos initiales, puis sélectionnez **Paramètres de mon compte**.

![Un menu déroulant avec l’option Paramètres de mon compte.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/useracct_menus_acct.png)

### Image de profil

Pour modifier votre image de profil, cliquez sur l’image actuelle ou les initiales dans la page de paramètres de votre compte.

![Un menu déroulant avec l’option Paramètres de mon compte](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/useracct_profile_image.png)

### Compte

Sous Compte, vous pouvez vérifier le nom d’utilisateur que vous utilisez pour vous connecter à Tableau Serveur ou à Tableau Cloud.

Sur Tableau Server, à côté de Courriel, vous pouvez entrer une adresse de courriel à laquelle vous souhaitez recevoir des notifications.

Sur Tableau Cloud, à côté de Adresse de courriel, vous pouvez entrer une adresse de courriel qui est différente de votre nom d’utilisateur. Vous ne pouvez effectuer cette action que si vous êtes un administrateur de site modifiant votre propre adresse de courriel. L’adresse de courriel est utilisée uniquement à des fins de notification et non pour la connexion.

## Gérer les méthodes de vérification de l’authentification multifacteur

Une fois que [Tableau avec AMF](https://help.tableau.com/current/online/fr-ca/to_signin.htm#mfa_register_user) a été activé et que vous avez enregistré votre méthode de vérification, vous utilisez vos identifiants Tableau et votre méthode de vérification chaque fois que vous vous connectez à Tableau Cloud.

Pour ajouter ou supprimer des méthodes de vérification, vous pouvez cliquer sur le lien Gérer mes méthodes de vérification pour effectuer les opérations suivantes :

- Ajouter des méthodes de vérification supplémentaires à des fins de sauvegarde
- Supprimer des méthodes de vérification existantes si vous n’en avez plus besoin

Pour plus d’information, consultez [Gérer les méthodes de vérification](https://help.tableau.com/current/online/fr-ca/to_signin.htm#mfa_manage_methods) dans l’aide de Tableau Cloud.

## Gérer vos informations d’identification et vos mots de passe

Lorsque vous accédez à un classeur ou une source de données avec une connexion en direct et qui requiert votre connexion, Tableau propose d’enregistrer votre mot de passe pour vous. Si vous acceptez, Tableau stocke vos informations de connexion dans un témoin ou un jeton d’accès en fonction du type de données. Vous pouvez supprimer ces informations d’identification si vous n’utilisez plus les données ou si vous avez dépassé le nombre maximum d’informations d’identification enregistrées et souhaitez libérer de l’espace pour de nouvelles.

Sous Informations d’identification enregistrées, procédez de l’une des façons suivantes :

- Sélectionnez le lien Supprimer en regard d’un jeton d’accès individuel.
- Sélectionnez **Effacer toutes les informations d’identification enregistrées**.

Lorsque vous supprimez toutes les informations d’identification, les éléments suivants sont supprimés de votre compte utilisateur :

- Les mots de passe que vous avez utilisés pour accéder aux sources de données ou aux classeurs publiés qui s’y connectent.
- Les jetons d’accès pour les connexions de données OAuth, telles que les données Google ou Salesforce.com.
    
    **Attention :** la suppression d’un jeton d’accès est effectivement comme un « changement de verrous ». Si le jeton est stocké avec des classeurs ou des sources de données publiés, le fait de le supprimer entraîne également la suppression de l’accès aux sources de données et classeurs. Si le jeton est intégré dans une connexion d’extrait et que l’extrait est actualisé sur une programmation, les actualisations ne pourront pas se terminer tant que vous n’avez pas intégré les nouvelles informations d’identification ou le jeton d’accès à la connexion.

## Créer et gérer des jetons d’accès personnels

Créez des jetons d’accès personnels (PAT, pour Personal Access Token) pour authentifier les tâches automatisées avec l’API REST de Tableau. Nous recommandons de créer un PAT pour chaque tâche d’automatisation nécessitant une authentification. En créant des PAT à cette fin, la gestion de nombreuses tâches automatisées est simplifiée au cas où vous auriez besoin de supprimer une tâche. Pour supprimer une tâche immédiatement, vous pouvez simplement révoquer le PAT associé à la tâche.

**Remarque :** si l’authentification multifacteur (MFA) est activée avec l’authentification Tableau, vous aurez besoin de PAT. Vous devez utiliser un PAT, au lieu d’un nom d’utilisateur et d’un mot de passe, pour envoyer une demande de connexion API REST de Tableau à Tableau Cloud. Pour plus d’information, consultez [Tableau avec MFA](https://help.tableau.com/current/online/fr-ca/to_signin.htm#mfa_register_user) dans l’aide de Tableau Cloud.

### Créer un jeton d’accès personnel

Cette procédure vous oblige à copier un secret dans un fichier. Le secret est la chaîne de caractères que vous allez inclure dans vos scripts d’automatisation et qui sera utilisée pour vous authentifier à Tableau Cloud ou Tableau Server. Traitez le secret comme un mot de passe : protégez le secret et ne le partagez pas avec d’autres personnes.

1. Sous Jetons d’accès personnels, entrez un nom descriptif pour votre jeton dans le champ Nom du jeton, puis cliquez sur Créer un jeton.
2. Dans la boîte de dialogue Jeton d’accès personnel, cliquez sur le bouton Copier le secret.
    
    ![Une boîte de dialogue affichant votre jeton d’accès personnel secret.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/pats_secret.png)
3. Collez le secret dans un fichier et stockez le fichier dans un endroit sûr.
4. Une fois terminé, cliquez sur le bouton Fermer.

**Remarque :** Si vous utilisez Tableau Server, vous pouvez avoir jusqu’à 10 PAT par défaut. Si vous utilisez Tableau Cloud, vous pouvez avoir un maximum de 104 PAT.

### Vérifier quand un jeton d’accès personnel expire

L’expiration des PAT dans Tableau Cloud dépend des paramètres du site du PAT. Les PAT créés sur Tableau Server expirent par défaut au bout d’un an.

1. Sous Jetons d’accès personnels, identifiez le nom du PAT.
2. En regard du nom du PAT, vérifiez sa date d’expiration.

**Remarque :** Lorsque les PAT expirent, ils sont supprimés de votre page Paramètres de Mon compte.

### Révoquer un jeton d’accès personnel

1. Sous Jetons d’accès personnels, identifiez le nom du jeton que vous souhaitez révoquer.
2. Cliquez sur le bouton Révoquer le jeton (dans Tableau Cloud) ou Révoquer (dans Tableau Server) en regard du nom du jeton.
3. Dans la boîte de dialogue Supprimer, cliquez sur le bouton Supprimer pour révoquer le PAT.

## Supprimer des clients connectés

La première fois que vous vous connectez à Tableau Server ou Tableau Cloud depuis un _client connecté_ Tableau tel que Tableau Desktop, Tableau Prep Builder ou Tableau Mobile, un jeton d’actualisation sécurisé est créé et enregistré dans votre compte. Ce jeton d’actualisation permet d’accéder au site depuis le client connecté, sans devoir vous connecter à chaque fois.

Vous pouvez supprimer un client connecté (jeton d’actualisation) si vous ne l’utilisez plus, ou si vous souhaitez ajouter un nouveau client, mais une erreur apparaît vous indiquant que vous utilisez déjà le nombre maximum de clients connectés. Après avoir supprimé un client connecté de votre compte, vous devez fournir vos identifiants la prochaine fois que vous accédez à Tableau Server ou Tableau Cloud depuis ce client.

- Dans la section Clients connectés, en regard du client que vous souhaitez supprimer, cliquez sur Supprimer.

## Modifier les paramètres de notification

Les notifications sont des messages qui vous permettent de savoir quand quelque chose arrive au contenu qui vous appartient ou sur lequel vous êtes @mentionné.

Dans la section Notifications, vous pouvez sélectionner les types de notifications que vous souhaitez recevoir. Vous pouvez recevoir des notifications par courriel, sur le site Tableau ou dans votre espace de travail Slack si votre administrateur a connecté votre site à Slack. Les types de notifications que vous recevez, telles que les alertes de données, les mentions de commentaires et les partages, dépendent des paramètres de votre site et de votre serveur.

Lorsque vous activez Sur Tableau, vous pouvez voir les notifications en cliquant sur l’icône en forme de cloche dans le coin supérieur droit de votre navigateur et pouvez mettre à jour vos paramètres en cliquant sur l’icône d’engrenage.

![Notifications d’utilisateur Mon compte](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/useracct_menu_notifications_23_1.png)

**Remarque :** Recréez vos paramètres de notification lors de la mise à niveau de 2020.4 ou antérieur vers 2021.1 et ultérieur. Les anciens paramètres de notification ne sont pas automatiquement déplacés vers le paramètre Notifications.

## Modifier les paramètres d’abonnement

1. Sous le **fuseau horaire de l’abonnement**, sélectionnez le fuseau horaire pour les planifications que vous créez.
2. Pour modifier les abonnements, cliquez sur **Abonnements** en haut de la page, puis sélectionnez un classeur ou une vue.
3. Dans le menu déroulant Actions, sélectionnez **Modifier la programmation**, **Modifier le sujet**, **Modifier le mode de vue vide** ou **Résilier l’abonnement**.
    
    (L’option de vue vide envoie des courriels d’abonnement uniquement si une vue contient des données. C’est un choix judicieux pour les alertes de priorité élevée.)

## Activer ou désactiver les alertes basée sur les données

Choisissez d’activer ou de désactiver les courriels pour les alertes sur votre site en raison d’échecs répétés.

## Activer ou désactiver le message des fonctionnalités de gestion des données

(Tableau Cloud uniquement) Choisissez de masquer ou d’afficher le message des fonctionnalités de Gestion des données. Si vous n’avez pas acheté une licence de Gestion des données, des renseignements sur les fonctionnalités disponibles s’affichent lorsque vous êtes connecté à Tableau Cloud.

![Message de Gestion des données](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/useracct_DM.png)

## Modifier votre page de démarrage

Pour changer de page de démarrage (celle qui s’affiche lorsque vous vous connectez), accédez à la page de votre choix, cliquez sur votre nom dans l’angle supérieur droit de la page, puis sélectionnez **Faire de cette page ma page de démarrage**. Les mises à jour apportées à votre page de démarrage prennent effet la prochaine fois que la page est entièrement chargée, ou après que vous vous êtes déconnecté, puis reconnecté.

![Menu du compte utilisateur](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/useracct_menus_startpage.png)

Pour rétablir la page de démarrage par défaut, cliquez sur votre nom d’utilisateur, puis sur Paramètres de mon compte. Dans la section de page de démarrage, cliquez sur **Réinitialiser la valeur par défaut**. (L’URL de votre page de démarrage actuelle est affichée ici. Cliquez sur le lien pour accéder à la page.)

![Instructions relatives à la modification de la page de démarrage. Un bouton « Réinitialiser les paramètres par défaut... » .](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/mycontent_startpage.png)

## Modifier les paramètres de langue et locaux

Le paramètre Langue détermine la langue qui s’affiche dans les options de l’interface utilisateur. L’option Paramètres locaux affecte les vues, par exemple le format des nombres et la devise utilisée.

Changez la langue et les paramètres locaux, puis cliquez sur Enregistrer les modifications. Les paramètres de langue et régionaux sont immédiatement mis à jour.

![Un formulaire avec des champs pour la langue et les paramètres régionaux, et un bouton pour enregistrer les modifications.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/mycontent_langlocale.png)

**Remarque :** Si vous utilisez Tableau Server et souhaitez sélectionner une langue qui n’est pas prise en charge actuellement, contactez votre administrateur.

## Modifier le fuseau horaire pour les tâches planifiées

Ce paramètre détermine le fuseau horaire utilisé pour les tâches planifiées que vous créez. Elle s’applique aux programmations personnalisées pour les abonnements, aux actualisations d’extraits et aux tâches de flux.

Pour modifier le fuseau horaire, sélectionnez votre fuseau horaire de préférence dans le menu déroulant, puis cliquez sur Enregistrer les modifications. Si votre fuseau horaire n’est pas répertorié, sélectionnez Afficher tous les fuseaux horaires.

![](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/time_zone_scheduled_tasks.png)

## Modifier votre nom d’affichage, votre mot de passe ou votre adresse de courriel dans Tableau Server

### Modifier votre nom d’affichage

Si le serveur est configuré pour utiliser le système interne de gestion des utilisateurs (authentification locale) au lieu d’Active Directory, vous pouvez modifier votre nom d’affichage. Sélectionnez le texte du nom d’affichage et saisissez le nouveau nom d’affichage, puis cliquez sur Enregistrer les modifications.

![Un formulaire avec des champs pour saisir votre nom d’utilisateur, votre nom d’affichage, votre courriel, et un bouton pour enregistrer les modifications.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/mycontent_displayname1.png)

### Modifier votre mot de passe

Si le serveur est configuré pour utiliser le système interne de gestion des utilisateurs (authentification locale) au lieu d’Active Directory, vous pouvez modifier votre mot de passe en cliquant sur Modifier le mot de passe. Cliquez sur Enregistrer le mot de passe pour enregistrer vos modifications.

![Un formulaire avec des champs pour saisir votre nom d’utilisateur, votre nom d’affichage, votre courriel, et un bouton pour modifier votre mot de passe.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/mycontent_password1.png)

### Modifier votre adresse de courriel

Si vous disposez d’un abonnement à des vues ou recevez des alertes générées par les données sur Tableau Server, le compte de messagerie associé apparaît sur la page Paramètres de mon compte. Entrez la nouvelle adresse de courriel dans la zone de texte **Courriel**, puis cliquez sur **Enregistrer les modifications**.

![Un formulaire avec des champs pour saisir un nom d’utilisateur, une adresse de courriel, et un bouton pour enregistrer les modifications. Il comprend également un lien pour modifier votre mot de passe.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/mycontent_email.png)

**Remarque** : Depuis la version 2022.3.7 de Tableau Server, vous pouvez mettre à jour votre adresse de courriel si le SAML spécifique au site est configuré pour votre site. Dans Tableau Server 2022.3.6 et ses versions antérieures, seuls les administrateurs ont la possibilité de modifier l’adresse ce courriel d’un utilisateur. Si vous ne parvenez pas à modifier votre adresse de courriel, contactez votre administrateur pour demander une modification.

## Modifier votre nom d’affichage ou votre mot de passe dans Tableau Cloud

Si votre site n’est pas configuré pour l’authentification unique (SSO), vos nom d’affichage et mot de passe Tableau Cloud sont basés sur vos authentifiants. Vos authentifiants Tableau sont gérés par le biais de votre comtpe Tableau. Ils vous donnent accès à Tableau Cloud, au site Web Tableau, au portail client et à d’autres ressources.

#### Si vous n’êtes pas connecté à Tableau Cloud et que vous avez oublié votre mot de passe

Pour réinitialiser votre mot de passe, allez sur **https://online.tableau.com**, entrez l’URI de votre site (si vous y êtes invité), entrez l’adresse de courriel utilisée pour vous connecter à Tableau Cloud, puis cliquez sur le lien Mot de passe oublié. Suivez ensuite les instructions dans le courriel que vous recevez.

#### Si vous êtes connecté à Tableau Cloud et souhaitez mettre à jour votre mot de passe ou votre nom d’affichage

1. Ouvrez votre page Paramètres de mon compte et cliquez sur Modifier le mot de passe.
    
    Vous êtes ainsi redirigé vers le site Web de Tableau.
2. Si vous y êtes invité, connectez-vous à l’aide de vos authentifiants Tableau Cloud, puis sélectionnez le lien Modifier le mot de passe situé dans le haut de la page.
    
    - Dans les champs fournis, saisissez votre mot de passe actuel et le nouveau, confirmez le nouveau mot de passe et cliquez sur Modifier le mot de passe.
        
        ![](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/user_online_change_password.png)
    - Pour modifier votre nom d’affichage, cliquez sur Gérer le compte.
        
        ![](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/user_online_dislpayname.png)
        
        Sur la page du profil utilisateur, modifiez votre nom ou votre prénom, mettez à jour les données qui le nécessitent et cliquez sur Mettre à jour.

**Remarque :** Lorsque vous modifiez votre nom d’affichage ou votre mot de passe, vous êtes dirigé vers votre profil de compte Tableau ID en dehors de Tableau Cloud. Vous pouvez également accéder à votre profil Tableau ID en navigant jusqu’au site Web de [Tableau](http://www.tableau.com/fr-ca/), puis en cliquant sur Se connecter.