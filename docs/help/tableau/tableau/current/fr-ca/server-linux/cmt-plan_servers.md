---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 446df3b591f623916dfd14ada4682450430a22c87abd815d8a89ca4867c095ae
title: "Plans de migration : Sites"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/cmt-plan_servers.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/cmt-plan_servers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9d85ebaffe64f2f1a506fdbadea28f2f39f4409da80fbe128c2703a332fc10a
description: Sign in to source and destination sites to start a Content Migration Tool migration plan.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Plans de migration : Sites

La première étape lors de la création de votre plan de migration dans Tableau Content Migration Tool consiste à vous connecter au site source et au site de destination.

Dans la section Sites de la phase de planification, vous pouvez vous connecter au site source et au site de destination. Les autorisations des identifiants de l’utilisateur que vous utilisez régissent les sites et les projets qui s’affichent lors de la création d’un plan de migration. Vous ne pouvez migrer que le contenu auquel l’utilisateur a accès.

![Interface à double panneau pour sélectionner les connexions source et de destination dans Tableau.](/tableau/current/fr-ca/server-linux/fr-ca/Img/cmt-plan-servers.png)

## Autorisations et licences requises

Les comptes utilisateur utilisés pour se connecter aux sites source et de destination doivent posséder un rôle Explorer ou supérieur, et les autorisations suivantes pour le contenu que vous souhaitez migrer :

- Afficher
- Télécharger le classeur/Enregistrer une copie
- Facultatif : Administrateur (pour sélectionner des classeurs, pour accéder à une liste des utilisateurs)

Les sites source et cible doivent posséder tous deux des fonctionnalités Advanced Management. Pour plus d’informations, consultez [À propos de Tableau Advanced Management sur Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/itm_intro.htm).

## Étape 1 : Source

Ceci est le point de départ de la migration. Connectez-vous à Tableau Server , puis sélectionnez votre _site_ pour l’utiliser comme la source. Les sites sont des silos indépendants de classeurs, de données et de listes d’utilisateurs qui sont créés dans Tableau afin de regrouper des contenus connexes pour des utilisateurs sélectionnés. Vous ne pouvez migrer le contenu que d’un site à la fois.

### Connexion au site source

Utilisez les étapes ci-dessous pour vous connecter à Tableau Cloud ou Tableau Server. Pour plus d’informations sur la connexion à Tableau Cloud avec l’authentification unique et Tableau avec MFA, voir [Se connecter à Tableau Cloud](https://help.tableau.com/current/online/fr-ca/to_signin.htm).

1. Cliquez sur Se connecter à Tableau.
2. Dans la boîte de dialogue Sélectionner une connexion, sélectionnez une connexion enregistrée et cliquez sur Continuer.
    
    ![Interface de sélection de connexion pour Tableau Cloud avec des options permettant de modifier les connexions.](/tableau/current/fr-ca/server-linux/fr-ca/Img/cmt-plan-select-server.png)
    
    Si aucune connexion enregistrée n’est disponible, cliquez sur Ajouter ou modifier des connexions enregistrées pour ajouter une nouvelle connexion. Pour plus d’informations, consultez [Connexions enregistrées](#saved-connections).
3. Entrez votre courriel et votre mot de passe, puis cliquez sur Se connecter.
    
    Si votre serveur est configuré pour l’authentification SAML ou SSO, vous êtes redirigé vers la page de connexion du fournisseur d’identités pour terminer le processus d’authentification.
4. Sélectionnez le site que vous souhaitez utiliser.
    
    ![Interface de sélection de site avec un champ de recherche et une liste de sites disponibles.](/tableau/current/fr-ca/server-linux/fr-ca/Img/cmt-plan-servers-source-sites.png)

Pour modifier le serveur source ou mettre à jour votre sélection de sites, cliquez sur Sélectionner une autre source.

## Étape 2 : Destination

Répétez le processus de connexion pour le site de destination (le site vers lequel vous migrez le contenu).

Si vous migrez vos classeurs entre deux projets sur le même site Tableau, vos identifiants de connexion pour le site source et le site de destination seront identiques (y compris l’URL du serveur et le nom du site).

## Connexions enregistrées

L’utilisation de connexions enregistrées vous permet de vous connecter rapidement au site source et au site de destination en créant une connexion réutilisable. Lors de l’ajout d’une connexion enregistrée, vous devez spécifier la méthode de connexion préférée pour votre site.

Depuis la version 2021.2, Content Migration Tool prend en charge les méthodes de connexion suivantes :

- **Jetons d’accès personnels :** permet aux utilisateurs de créer des jetons d’authentification de longue durée pour améliorer la sécurité, l’audit et l’automatisation des plans de migration. Les jetons d’accès personnels permettent aux utilisateurs de se connecter sans nécessiter de connexion interactive dans Content Migration Tool. Pour plus d’informations, consultez [Jetons d’accès personnels](https://help.tableau.com/current/server-linux/fr-ca/security_personal_access_tokens.htm).
- **Connexion dans un navigateur :** les utilisateurs entrent leurs identifiants et complètent l’authentification par un navigateur Web intégré. Cette option peut être similaire à la façon dont vous vous authentifiez habituellement auprès de Tableau.
- **Connexion par nom d’utilisateur et mot de passe :** les utilisateurs s’authentifient sur Content Migration Tool au lieu d’une fenêtre de navigateur intégrée. Cette option transmet les identifiants au serveur à l’aide des API REST de Tableau. Vous pouvez utiliser la connexion par nom d’utilisateur et mot de passe pour vous authentifier sur les plans de migration créés avant la version 2020.3, et pour résoudre les problèmes de dépannage empêchant l’utilisation de la connexion dans un navigateur.

### Ajouter ou modifier des connexions enregistrées

Un lien vers Add or edit saved connections s’affiche en bas de Content Migration Tool et lors de la connexion au site source et au site de destination. Si vous cliquez sur ce lien, le volet Manage Tableau Connections apparaîtra.

![Une fenêtre de gestion de connexion Tableau avec des options pour les jetons d’accès personnels, la connexion basée sur un navigateur et la connexion par nom d’utilisateur et mot de passe.](/tableau/current/fr-ca/server-linux/fr-ca/Img/cmt-plan-connections.png)

Suivez les étapes ci-dessous pour ajouter une connexion enregistrée :

1. Dans le volet Gérer les connexions Tableau , cliquez sur Nouvelle connexion ou sélectionnez une connexion existante pour apporter des modifications.
2. Entrez un Nom de connexion (nom pour décrire votre serveur) et l’URL du serveur.
    
    Si vous n’incluez pas de préfixe pour l’URL du serveur, Content Migration Tool utilisera `http://`.
3. Sélectionnez la méthode de connexion pour votre connexion.
    
    Si vous utilisez des jetons d’accès personnels, consultez [Ajouter des connexions enregistrées avec des jetons d’accès personnels](#add-saved-connections-with-personal-access-tokens).
4. Cliquez sur Enregistrer.

Une fois que vous avez créé une connexion enregistrée, elle est répertoriée dans le volet Sélectionner une connexion la prochaine fois que vous vous connectez au site source et au site de destination.

### Ajouter des connexions enregistrées avec des jetons d’accès personnels

L’ajout d’une connexion enregistrée avec un jeton d’accès personnel nécessite plus d’information que les autres méthodes de connexion. Vous devrez créer un nouveau jeton d’accès personnel sur le serveur source et le serveur de destination pour commencer. Les jetons d’accès personnels ne doivent pas être partagés entre les applications. Pour plus d’informations, consultez [Jetons d’accès personnels](https://help.tableau.com/current/server-linux/fr-ca/security_personal_access_tokens.htm).

Création de jetons d’accès personnels

1. Dans un navigateur Web, connectez-vous à votre site Tableau.
2. En haut d’une page, cliquez sur votre image de profil ou vos initiales, puis sélectionnez Paramètres de Mon compte.
3. Sous Jetons d’accès personnels, entrez un nom descriptif pour votre jeton dans le champ Nom du jeton, puis cliquez sur Créer un nouveau jeton.
4. Dans la fenêtre résultante, cliquez sur Copier dans le presse-papiers, puis fermez la fenêtre.
5. Collez le jeton secret dans un fichier. Stockez le mot de passe en lieu sûr.

Ajout de jetons d’accès personnels

1. Dans Content Migration Tool, cliquez sur Ajouter ou modifier des connexions enregistrées.
2. Dans le volet Gérer les connexions Tableau , saisissez un Nom de connexion et l’URL du serveur.
    
    Si vous vous connectez à Tableau Cloud, vous devez saisir l’URL complète du module de votre site. Par exemple, `https://10ay.online.tableau.com`. Votre module s’affiche dans la première partie de l’URL du site après que vous vous êtes connecté à Tableau Cloud.
3. Saisissez le Nom du jeton d’accès personnel et le Secret du jeton d’accès personnel, obtenus lors de la création d’un jeton d’accès personnel dans la section précédente.
4. Dans le champ Nom du site, saisissez le nom du site tel qu’il apparaît dans l’URL, sans espaces. Il est différent du nom convivial du site. Par exemple, « Site A » serait « sitea » dans une URL de navigateur.
5. Cliquez sur Enregistrer.

## Étape 3 : Passer à l’étape suivante

Après vous être connecté avec succès aux sites source et de destination, cliquez sur Next pour passer à la section [Plans de migration : Projets source](https://help.tableau.com/current/server-linux/fr-ca/cmt-plan_source_projects.htm) de la phase de planification.

## Qui peut le faire?

Un utilisateur du site Tableau avec un rôle Explorer ou supérieur. Pour migrer du contenu, vous devez disposer des Fonctionnalité **Afficher** et **Télécharger/Enregistrer une copie** sur le site source, et des droits de fonctionnalités **Afficher** et **Publier** pour les projets cibles sur le site de destination. Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/server-linux/fr-ca/permissions.htm).