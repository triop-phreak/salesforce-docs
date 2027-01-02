---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 842eea442683394097efc91395430f4362ee25e63af37438815b6504e47b07e9
title: Se connecter à Tableau Server ou Tableau Cloud
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/sign_in_server.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/sign_in_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8894cb0c95b9f42c061da023713f4a3a2f43164ac66e2ffd22a17dd9bbe62c48
description: Sign in to Tableau Server or Tableau Cloud from Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Se connecter à Tableau Server ou Tableau Cloud depuis Tableau Desktop

Pour accéder au contenu sur Tableau Server ou Tableau Cloud, vous devez vous connecter.

**Remarque :** vous ne pouvez pas utiliser Tableau Desktop Free Edition pour vous connecter à Tableau Server ou Tableau Cloud.Pour plus d’informations sur Free Edition, consultez [Comparaison des fonctionnalités de Tableau Desktop Public Edition, Free Edition et Professional Edition](https://help.tableau.com/current/pro/desktop/fr-fr/desktop_comparison.htm "Lien vers la rubrique d’aide concernant les éditions Desktop").

## Se connecter depuis Tableau Desktop

> [!TIP]
> 
> **Conseil** : le menu **Serveur** s’applique à la fois à Tableau Cloud et à Tableau Server.

### Se connecter à Tableau Cloud depuis Tableau Desktop

1. Dans Tableau Desktop, sélectionnez **Serveur** > **Connexion**.Cliquez sur **Tableau Cloud** dans le coin inférieur gauche.
    
    ![Une fenêtre de connexion à Tableau Server avec des champs pour l’adresse du serveur, le nom d’utilisateur et le mot de passe.Le menu déroulant Connexion rapide est ouvert et l’adresse du serveur est mise en surbrillance.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/online_quickconnect.png)
2. Si votre site est configuré pour utiliser l’authentification Tableau, entrez le nom d’utilisateur (adresse e-mail) et le mot de passe que vous utilisez pour Tableau Cloud, puis cliquez sur Connexion.
    
    Si l’authentification multifacteur (MFA) est activée avec l’authentification Tableau, vous êtes invité à vérifier votre identité à l’aide de la vérification que vous avez sélectionnée lors du processus d’enregistrement MFA.Une fois votre identité vérifiée, vous êtes redirigé vers votre site.
    
    **Remarques :** 
    
    - si vous vous connectez à Tableau Cloud ou que vous vous inscrivez à l’authentification MFA pour la première fois, consultez [S’inscrire à l’authentification multifacteur](https://help.tableau.com/current/online/fr-fr/to_signin.htm#mfa_register_user).
    - Vous devez exécuter Tableau Desktop 2021.1 ou versions ultérieures pour utiliser MFA avec l’authentification Tableau.
    - Vous ne pouvez pas vous connecter à Tableau Cloud Manager (TCM) depuis Tableau Desktop.
3. Si vous avez accès à plusieurs sites, sélectionnez celui que vous souhaitez utiliser.
    
    ![Une page de connexion à Tableau Cloud avec un nom d’utilisateur, un menu déroulant pour la sélection du site et un bouton de connexion.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/online_signin.png)

### Se connecter à Tableau Server depuis Tableau Desktop

1. Dans Tableau Desktop, sélectionnez Serveur > Connexion.Entrez le nom ou l’adresse de votre serveur Tableau, puis cliquez sur Connexion.
    
    ![Fenêtre de connexion à Tableau Server avec un champ d’adresse de serveur, un bouton de connexion et un bouton d’annulation](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/desktopserversignin.png)
2. Effectuez l’une des actions suivantes, selon que votre Tableau Server est configuré ou non pour des [pools d’identités](https://help.tableau.com/current/server-linux/fr-fr/identity_pools.htm) :
    
    - Entrez votre nom d’utilisateur et votre mot de passe, puis cliquez sur Connexion.Si vous avez accès à plusieurs sites, sélectionnez celui que vous souhaitez utiliser.Vous pouvez également entrer le nom du site et le rechercher.
        
        ![L’écran de connexion à Tableau avec des champs pour le nom d’utilisateur et le mot de passe.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/idpools_no_landing_page.png)
    - Dans la page d’accueil de Tableau Server, sélectionnez l’option de connexion qui s’applique à vous, saisissez votre nom d’utilisateur et votre mot de passe, puis cliquez sur Connexion.
        
        ![La page de destination de connexion Tableau avec des options de connexion distinctes pour les entrepreneurs et les consultants.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/idpools_landing_page.png)

## Maintenir automatiquement la connexion de Tableau Desktop à Tableau Cloud ou Tableau Server

Lorsque vous vous connectez à Tableau Cloud ou Tableau Server, Tableau Desktop conserve votre connexion d’une session sur l’autre si vous ne fermez pas la session.La prochaine fois que vous lancez Tableau Desktop, vous êtes automatiquement authentifié sur votre connexion la plus récente.Vous pouvez également basculer sur les autres connexions de serveur ou de site disponibles.

Vous pouvez voir le serveur et le site auxquels vous êtes connecté, ainsi que l’identité sous laquelle vous êtes connecté en deux endroits :

- Le menu **Serveur** montre le serveur et le site auxquels vous êtes connecté.Déconnexion (nom d’utilisateur) indique l’identité sous laquelle vous êtes connecté.
    
    ![Un menu Tableau Server affichant des options permettant d’ouvrir un classeur, de publier des données, de se déconnecter, etc.Le menu affiche également l’état de connexion actuel de l’utilisateur.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/qs_connecteddesktop_2.png)
- La barre d’état fournit également cette information.Survolez le nom d’utilisateur pour voir le serveur et le site actuels.

### Changer de serveur, changer de site

Pour changer de serveur, dans le menu Serveur, cliquez sur Se connecter à un autre serveur, puis saisissez le nom du serveur et vos informations d’identification pour la connexion.

Si vous avez accès à plusieurs sites, dans le menu Serveur, cliquez sur Se connecter à un autre site.Cette option est uniquement disponible pour les sites Tableau Server.

![Une fenêtre affiche un utilisateur connecté à un serveur Tableau, offrant les options de connexion à un autre serveur ou de déconnexion.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/qs_connecteddesktop_3.png)

### Se déconnecter ou effacer toutes les connexions enregistrées

Lorsque vous vous connectez à un serveur et un site, Tableau Desktop enregistre vos informations d’identification dans un jeton sécurisé qui mémorise votre connexion.Lorsque ce jeton est en place, vous pouvez accéder au serveur directement, sans avoir à vous authentifier.

Cliquez sur Serveur > Déconnexion pour supprimer vos informations d’identification pour la connexion actuelle.Pour supprimer toutes vos connexions serveur existantes, cliquez sur Aide > Paramètres et Performances > Effacer les connexions au serveur enregistrées.

![Un menu affichant des choix pour effacer les connexions au serveur enregistrées et désactiver les mises à jour automatiques des produits.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/qs_connecteddesktop_4.png)

Si vous ne souhaitez jamais que les connexions serveur soient enregistrées, un administrateur Tableau Server peut modifier les paramètres serveur pour désactiver les clients connectés.Gardez à l’esprit que ce paramètre affecte également les autres clients Tableau tels que Tableau Mobile.Pour plus d’informations, voir [Authentification des périphériques connectés](https://help.tableau.com/current/server/fr-fr/help.htm#devices_connected_credentials.htm) dans l’aide de Tableau Server.

### Résolution des problèmes

#### Erreur « Le certificat du serveur n’est pas approuvé »

Lorsque vous vous connectez à Tableau Cloud depuis Tableau Desktop à l’aide des informations d’identification Tableau (TableauID), l’erreur suivante peut se produire :

« _Le certificat du serveur n’est pas approuvé. »_

Ce problème peut se produire lorsque le réseau local n’est pas configuré pour autoriser l’accès aux domaines Tableau Cloud requis.Pour résoudre ce problème, demandez à votre administrateur de site de configurer le réseau de manière à autoriser les domaines requis pour l’accès au navigateur Tableau Cloud.Pour une liste complète des domaines nécessaires, consultez [Adresses, proxy et ports requis](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_proxy.htm) dans le guide de déploiement de Tableau Desktop et Tableau Prep.

## Changer de comptes utilisateur depuis Tableau Desktop (authentification Kerberos uniquement)

Si votre entreprise utilise Tableau Desktop avec l’authentification Kerberos et si cette authentification échoue, vous êtes invité à fournir un nom d’utilisateur et un mot de passe.Pour vous connecter en tant qu’utilisateur différent à des fins de test, procédez comme suit :

1. Dans le menu Serveur, sélectionnez Basculer vers l’utilisateur.
    
    ![Menu Tableau Server avec l’option Changer d’utilisateur en surbrillance.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/examples_tableauserver5.png)
2. Dans la boîte de dialogue de connexion à Tableau Server, saisissez le nouveau nom d’utilisateur et le mot de passe.

Pour vous connecter ultérieurement en utilisant vos informations d’identification normales, sélectionnez Serveur > **Basculer vers soi**.

![Menu Tableau Server avec l’option Basculer vers soi en surbrillance.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/examples_tableauserver4.png)

## Se connecter directement à Tableau Cloud ou Tableau Server

La manière dont vous accédez à votre site Tableau Cloud ou Tableau Server à partir d’un navigateur peut varier en fonction de la configuration de votre organisation.Vous pouvez avoir besoin d’accéder à l’URL de votre site ou de votre serveur (par exemple online.tableau.com ou https://mytableauserver) ou vous pouvez disposer d’un service d’authentification unique.

### Se connecter avec un autre compte utilisateur dans un navigateur

Si vous êtes automatiquement connecté avec le mauvais compte, vous pouvez passer à un autre compte.

1. Cliquez sur Déconnexion dans le menu utilisateur dans l’angle supérieur droit de la page.
    
    ![Option Déconnexion](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/useracct_menus.png)
    
    **Remarque :** si vous ne voyez pas une commande Déconnexion dans le menu utilisateur de Tableau Server, vous devez utiliser l’interface de déconnexion fournie par le fournisseur d’identité (IdP) externe de votre entreprise.Pour plus d’informations, contactez votre administrateur.
2. Tapez votre nom d’utilisateur et votre mot de passe, puis cliquez sur Se connecter.
    
    ![Écran de connexion à Tableau .](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/sign_in.png)

### Se connecter à un site spécifique dans un navigateur (Tableau Server uniquement)

Si vous êtes membre de plusieurs sites, vous êtes invité à en sélectionner un lorsque vous vous connectez au serveur.Cliquez sur un nom de site visible ou recherchez un nom à sélectionner dans une liste de sites correspondants.

![Recherche sur le site Tableau.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/site_login_1.png)

Le nom du site actuel est affiché dans le sélecteur de sites.

![Nom du site affiché dans le menu du site](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/site_menu_user_ex.png)