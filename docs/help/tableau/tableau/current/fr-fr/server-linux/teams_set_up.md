---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d280a2b48fc8b4e985577362537c0e7f8f91fbffa343ecdc306e946eb32b8bcb
title: Configurer l’application Tableau pour Microsoft 365
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/teams_set_up.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/teams_set_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d05b5da3ec5b77049c45485d6c431a5b106e24f37242cac59e39d305369e696
description: Set up and deploy the Tableau app for Microsoft 365, including the Teams app and the Word and PowerPoint add-in.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Configurer l’application Tableau pour Microsoft 365

L’application Tableau pour Microsoft 365 permet à vos utilisateurs de consulter et de comprendre leurs données sans quitter leur flux de travail. Avec l’application Teams, vos utilisateurs peuvent interagir avec les vues (visualisations) et les métriques Tableau, et recevoir des synthèses et des alertes Tableau Pulse pour les métriques qu’ils suivent. Avec les modules complémentaires Word et PowerPoint, ils peuvent ajouter des instantanés d’images de vues et de métriques à leurs documents et diapositives et actualiser ces instantanés pour les garder à jour. Avec le module complémentaire Excel, vous pouvez exporter des données depuis des vues Tableau et des sources de données publiées dans une feuille de calcul, les actualiser à la demande et publier des données Excel sur Tableau Cloud.

En tant qu’administrateur Tableau, vous installez et configurez l’application de manière à connecter votre site Tableau existant à votre déploiement Microsoft 365. Vous pouvez installer l’application pour Tableau Cloud directement depuis Microsoft Marketplace. Pour installer l’application pour Tableau Server, vous devez télécharger et installer l’application en sideload.

Pour plus d’informations sur l’application Tableau pour Microsoft 365, consultez [Accéder au contenu Tableau dans Microsoft 365](https://help.tableau.com/current/server-linux/fr-fr/teams_explore.htm). Cet article traite de la configuration de l’application.

Remarque : si vous avez défini la langue dans Tableau ou Microsoft 365 sur une langue prise en charge par Tableau autre que l’anglais (États-Unis), il se peut que des textes non localisés s’affichent en anglais.

## Voir également

- [FAQ sur l’application Tableau sur GitHub](https://github.com/tableau/tableau-app-msft-teams)
- [Notes de version sur GitHub](https://github.com/tableau/tableau-app-msft-teams/blob/main/ReleaseNotes.md)
- [Didacticiel de prise en main sur YouTube](https://www.youtube.com/watch?v=nsa123RgCO0)

## Conditions préalables

Pour configurer l’application Tableau pour Microsoft 365, vous avez besoin des applications, comptes et configurations suivants.

- Tableau Cloud ou Tableau Server à partir de la version 2023.1
- Un compte d’administrateur de site pour Tableau Cloud ou un compte d’administrateur de serveur pour Tableau Server
- Un abonnement Microsoft 365 pour les grandes entreprises
- Microsoft Teams, Word et PowerPoint
- Un compte d’administrateur Microsoft 365
- Des licences utilisateur pour Tableau et Microsoft 365 mappées les unes aux autres sur la base d’un des attributs de mappage utilisateur
- Plages d’adresses IP `20.2.0.0/16` et `4.152.0.0/15` ajoutées à votre liste d’autorisations (uniquement si le filtrage d’IP est activé sur votre site Tableau Cloud)

### Attributs de mappage utilisateur

Pour activer l’authentification unique avec Tableau, vous devez mapper les comptes utilisateur dans Microsoft 365 aux comptes utilisateur dans Tableau. Vous pouvez configurer ce mappage à l’aide d’attributs du SDK Microsoft Teams ou du profil Microsoft Entra d’un utilisateur.

#### Attributs du SDK Microsoft Teams

| Attribut | Description |
| --- | --- |
| [Preferred\_Username](https://learn.microsoft.com/fr-fr/microsoftteams/platform/tabs/how-to/authentication/tab-sso-code#:~:text=user%27s%20display%20name.-,preferred_username,-%3A%20The%20app%20user%27s) | Adresse e-mail de l’utilisateur Microsoft Teams. Il peut arriver que cette valeur diffère de l’adresse e-mail définie dans Microsoft Entra. |
| [User Principal Name](https://learn.microsoft.com/fr-fr/entra/identity/hybrid/connect/plan-connect-userprincipalname#what-is-userprincipalname) | Principal moyen de connexion des utilisateurs à Microsoft Entra. |

#### Attributs du profil Microsoft Entra

| Attribut | Description |
| --- | --- |
| [Primary Email](https://learn.microsoft.com/fr-fr/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%24select.-,mail,-String) | Correspond à l’attribut `user.mail` et représente l’adresse e-mail de l’utilisateur. |
| [Mail Nickname](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%24select.-,mailNickname,-String) | Correspond à l’attribut `user.mailNickname` et représente l’alias d’un utilisateur. |
| [Employee ID](https://learn.microsoft.com/fr-fr/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=a%20user.-,employeeId,-String) | Correspond à l’attribut `user.employeeId` et représente un identificateur d’employé attribué par l’entreprise. |
| [On-Premise Distinguished Name](https://learn.microsoft.com/fr-fr/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=on%20null%20values\).-,onPremisesDistinguishedName,-String) | Correspond à l’attribut `user.onPremiseDistinguishedName` et représente le nom distinctif (DN) synchronisé à partir d’un serveur Active Directory local. |
| [On-Premise User Principal Name](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=on%20null%20values\).-,onPremisesUserPrincipalName,-Chaîne) | Correspond à l’attribut `user.onPremiseUserPrincipalName` et représente l’élément userPrincipalName synchronisé à partir d’un serveur Active Directory local. |
| [On-premise SAM Account Name](https://learn.microsoft.com/fr-fr/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%2C%20le\).-,onPremisesSamAccountName,-String) | Correspond à l’attribut `user.onPremiseSamAccountName` et représente l’élément samAccountName synchronisé à partir d’un serveur Active Directory local. |
| [Extension Attribute X](https://learn.microsoft.com/fr-fr/graph/extensibility-overview?tabs=http) | Microsoft Entra vous permet d’ajouter jusqu’à 15 attributs supplémentaires au profil Entra d’un utilisateur. Si le nom d’utilisateur Tableau n’existe pas dans Microsoft Entra, utilisez un attribut d’extension pour stocker le nom d’utilisateur Tableau pour chaque utilisateur Entra. |

### Conditions préalables supplémentaires pour Tableau Server

L’application Tableau utilise des appels d’API pour communiquer avec Tableau Server et intégrer des contenus interactifs. Ces appels doivent pouvoir joindre Tableau Server.

- Si Tableau Server se trouve derrière un pare-feu, autorisez les requêtes HTTP entrantes provenant des plages d’adresses IP 4.152.0.0/15 et 20.2.0.0/16.
- Assurez-vous que les utilisateurs peuvent accéder à Tableau Server de la même manière qu’ils accèdent à Microsoft 365.
    - Si l’accès des utilisateurs à Microsoft 365 se fait via un VPN, Tableau Server soit être accessible depuis ce même VPN.
    - Si les utilisateurs peuvent accéder à Microsoft 365 depuis l’Internet public, Tableau Server doit être accessible depuis l’Internet public.
    - Si les utilisateurs peuvent accéder à Microsoft 365 via des applications mobiles, Tableau Server doit être accessible depuis des appareils mobiles.

## Installer l’application pour Tableau Server

Pour installer l’application pour Tableau Server, vous devez d’abord modifier le fichier manifest de l’application pour personnaliser le nom d’hôte. Ensuite, vous pouvez choisir d’installer l’application Microsoft Teams, les modules complémentaires Word et PowerPoint, ou les deux. Pour installer l’application pour Tableau Cloud, consultez le [Guide de configuration de Tableau Cloud](https://help.tableau.com/current/online/fr-fr/teams_set_up.htm).

### Télécharger et modifier le fichier manifest de l’application

1. Depuis GitHub, [téléchargez le fichier manifest de l’application](https://github.com/tableau/tableau-app-msft-teams/raw/main/appManifest/tableau-app-for-teams-server.zip).
2. Extrayez les fichiers du fichier manifest `tableau-server-app-for-teams.zip`.
3. Ouvrez le fichier `manifest.json` dans un éditeur de texte.
4. Dans le fichier `manifest.json`, recherchez `*.online.tableau.com` et remplacez ce domaine par le nom d’hôte de votre environnement Tableau Server. Si l’URL de votre Tableau Server est `https://analytics.company.com`, le nom d’hôte serait `analytics.company.com`.
5. Enregistrez vos modifications dans `manifest.json`.
6. Compressez les fichiers dans le dossier `tableau-app-for-teams-server` pour créer un fichier zip incluant vos modifications.

### Déployer l’application Teams

#### Charger le fichier manifest de l’application sur Microsoft Teams

Les stratégies d’application de votre organisation déterminent si vous êtes en mesure d’installer des applications Microsoft Teams. Un compte d’administrateur Microsoft 365 peut être requis pour installer des applications.

1. Ouvrez le [Centre d’administration Microsoft Teams](https://admin.teams.microsoft.com).
2. Dans le volet de navigation, sélectionnez Applications Teams > Gérer les applications.
3. Sélectionnez Actions > Charger une nouvelle application.
4. Chargez le fichier `tableau-server-app-for-teams.zip` que vous avez modifié. Vous recevez un message de confirmation avec un lien pour gérer l’application.

#### Installer et épingler l’application pour vos utilisateurs

Vous pouvez installer l’application pour la rendre disponible à tous vos utilisateurs ou un sous-ensemble d’utilisateurs. Vous pouvez également épingler l’application afin qu’elle apparaisse dans la barre d’applications de vos utilisateurs.

1. Ouvrez le [Centre d’administration Microsoft Teams](https://admin.teams.microsoft.com).
2. Dans le volet de navigation, sélectionnez Applications Teams > Stratégies d’installation.
3. Sous Applications installées, sélectionnez Ajouter des applications, puis ajoutez l’application Tableau.
4. Si vous le souhaitez, sous Applications épinglées, sélectionnez Ajouter des applications, puis ajoutez l’application Tableau.
5. Enregistrez vos modifications.

Après avoir ajouté l’application Tableau, il peut s’écouler jusqu’à 24 heures avant que l’application soit disponible pour vos utilisateurs.

### Installer les modules complémentaires Word, Excel et PowerPoint

L’installation de l’application pour Microsoft Teams n’installe pas les modules complémentaires Word, Excel et PowerPoint. Vous devez installer ces modules séparément dans le centre d’administration Microsoft 365.

1. Ouvrez le [Centre d’administration Microsoft 365](https://admin.cloud.microsoft.com).
2. Dans le panneau de navigation, sélectionnez Agents > Tous les agents.
3. Sélectionnez Charger un agent personnalisé.
4. Chargez le fichier `tableau-server-app-for-teams.zip` que vous avez modifié.
5. Choisissez si vous souhaitez publier l’application pour tous les utilisateurs ou des utilisateurs spécifiques et si vous souhaitez préinstaller l’application.
6. Acceptez les autorisations.
7. Passez en revue et terminez le déploiement.

Une fois le déploiement terminé, il peut s’écouler jusqu’à 72 heures avant que l’application soit disponible pour vos utilisateurs.

## Configurer l’application Tableau

Une fois que vous avez installé l’application Tableau, Microsoft Teams vous invite à configurer l’application. Vous configurez les informations de votre site pour connecter l’application à votre site Tableau.

### 1\. Créer une application connectée

L’application Tableau pour Microsoft 365 utilise une application connectée pour authentifier les utilisateurs à l’aide de l’authentification unique. Vous créez cette connexion virtuelle dans Tableau Cloud ou Tableau Server.

1. Dans Tableau Cloud ou Tableau Server, créez une application connectée avec approbation directe. Pour plus d’informations, consultez [Configurer les applications connectées avec l’approbation directe pour Tableau Cloud](https://help.tableau.com/current/online/fr-fr/connected_apps_direct.htm) ou [Configurer les applications connectées avec l’approbation directe pour Tableau Server](https://help.tableau.com/current/server/fr-fr/connected_apps_direct.htm#create-a-connected-app).
    
    - Si vous limitez la liste d’autorisations de domaines pour l’application connectée aux domaines spécifiés uniquement, ajoutez les domaines suivants à la liste d’autorisations.
        - `tableau-ms-teams-prod-gycea7csh5hsbfh5.a02.azurefd.net`
        - `teams.microsoft.com`
        - `*.teams.microsoft.com`
    - Si vos utilisateurs accèdent à l’application à partir d’autres plates-formes Microsoft, ajoutez les domaines supplémentaires à partir de la liste des [URL Microsoft 365](https://learn.microsoft.com/fr-fr/microsoft-365/enterprise/urls-and-ip-address-ranges?view=o365-worldwide).
2. Activez l’application connectée.
3. Générez un secret d’application connectée.
4. Copiez l’ID client, l’ID du secret et la valeur secrète de l’application connectée. Enregistrez ces valeurs. Vous en aurez besoin pour configurer votre site Tableau dans Microsoft 365.

### 2\. Ajouter votre configuration de site à l’application Tableau

Lorsque vous ouvrez l’application Tableau dans Microsoft Teams, si vous n’avez pas encore configuré l’application, un écran de configuration s’affiche. Pour accéder aux options de configuration du site dans Word et PowerPoint, sélectionnez le bouton Paramètres en bas du volet du module complémentaire.

1. Pour Étiquette, donnez un nom au site. Ce nom s’affiche pour les utilisateurs de l’application Microsoft 365. Si vous ne saisissez pas d’étiquette, l’application affiche le nom du site. Ce champ est facultatif.
2. Dans le champ Nom du site Tableau, saisissez le nom du site tel qu’il apparaît dans l’URL de votre site. Par exemple, pour l’URL `https://us-west-2b.online.tableau.com/#/site/mysitename/home`, vous allez entrer `mysitename`. Si vous connectez l’application à Tableau Server et que vous souhaitez utiliser le site par défaut, laissez ce champ vide.
3. Pour l’URL de base, saisissez la partie de l’URL du site qui se termine par `tableau.com`, par exemple `https://us-west-2b.online.tableau.com`.
4. Pour Attribut de mappage utilisateur, sélectionnez l’attribut Microsoft Entra utilisé pour authentifier l’utilisateur avec l’authentification unique.
5. Pour D de l’application connectée, l’ID du secret de l’application connectée et la Valeur du secret de l’application connectée, collez les valeurs que vous avez copiées lors de la création de l’application connectée.
6. Sélectionnez Ajouter une configuration de site.

L’application Tableau teste la connexion avant d’enregistrer les détails de configuration. La configuration du site ne sera pas ajoutée si l’application ne peut pas se connecter à Tableau. Plusieurs causes peuvent expliquer cet échec : l’application connectée n’est pas en mesure de s’authentifier, l’application connectée n’est pas activée, les informations du site sont incorrectes ou le compte que vous utilisez n’est pas un compte administrateur Tableau. Cela peut également signifier que l’application ne peut pas joindre Tableau Server parce qu’il se trouve derrière un pare-feu.

## Ajouter ou supprimer des configurations de site

Après avoir ajouté une configuration de site, vous pouvez ajouter des sites supplémentaires ou supprimer une configuration de site existante.

1. Dans l’application Tableau pour Microsoft Teams, sélectionnez l’onglet Configuration. Sinon, dans le volet du module complémentaire Word ou PowerPoint, sélectionnez le bouton **Paramètres**.
2. Sous Configuration, sélectionnez l’onglet Configuration du site Tableau.
3. Pour ajouter un site, sélectionnez Ajouter les détails du site. Ou, pour supprimer un site, sélectionnez l’icône de suppression de ce site. Pour que ces options s’affichent, vous devez être administrateur de site sur le site Tableau auquel vous êtes actuellement connecté.