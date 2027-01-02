---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee177871f998bf97646fafd753f750292149ce242198dbf3727d8a89380a265b
title: "Étape 1 : Activer votre organisation Salesforce"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/tableau-next/tableau_next_setup_guide_activate_salesforce.md
canonical_url: https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_setup_guide_activate_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 664bbe1efbdbf35bdbe5e7767f7f2e0f4ac9732ef409be22e7ae225ce3c7d5b4
description: "Step 1 of Tableau Next setup: activate your Salesforce org."
products:
  - Tableau Next
---
[Passer au contenu principal](#main-content)

# Étape 1 : Activer votre organisation Salesforce

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

**Qui effectue cette étape?** Administrateur Salesforce

**À propos de cette étape :** Tableau Next et Data Cloud nécessitent une organisation Salesforce comme fondement. Une organisation (org) est un déploiement de Salesforce disposant d’un ensemble défini d’utilisateurs titulaires d’une licence. Votre organisation intègre l’ensemble de vos données et de vos applications. Tous les utilisateurs prévus pour Tableau Next doivent exister dans cette organisation Salesforce.

## Activer votre organisation Salesforce

**Pourquoi?** Une organisation Salesforce désigne l’espace virtuel unique d’une entreprise contenant toutes ses données, applications et personnalisations Salesforce sur la plateforme infonuagique Salesforce. Il s’agit d’une plateforme centralisée et sécurisée pour les opérations métier d’une entreprise sur Salesforce, incluant Tableau Next, Data Cloud et Agentforce.

Comment s’y prendre

Une fois votre achat terminé, Salesforce vous enverra par courriel une invitation pour activer votre nouvelle organisation Salesforce si vous n’en possédez pas encore. Votre activation mettra en service l’organisation Salesforce qui vous été attribuée et finalisera la création d’un utilisateur Organisation Salesforce.

Connectez-vous à votre organisation en utilisant le lien fourni dans le courriel de vos informations de connexion.

**En savoir plus** : [Activer votre organisation Salesforce](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce).

## Vérifier que Data Cloud est mis en service

**Pourquoi?** Data Cloud est un prérequis pour Tableau Next. Data Cloud est automatiquement mis en service dès qu’une licence Data Cloud est ajoutée à votre organisation Salesforce, sauf dans les organisations de développeurs. Sémantique Tableau est offert aux clients Data Cloud et ses fonctionnalités sont disponibles dans Data Cloud et dans Tableau Next.

Comment s’y prendre

1. En haut d’une page Salesforce, sélectionnez l’icône d’engrenage ![Une icône d’engrenage](/tableau/current/fr-ca/tableau-next/fr-ca/Img/sf_setup_gear.png), puis Configuration.
2. Entrez Data Cloud dans la zone Recherche rapide, puis recherchez Configuration de Data Cloud.
3. Si cette option s’affiche, vous disposez de Data Cloud et de Sémantique Tableau.

**Remarque :** Les organisations de développeurs doivent activer manuellement Data Cloud en sélectionnant Prise en main dans « Configuration de Data Cloud ». Pour plus d’informations, consultez [Activer Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5).

## Ajouter des utilisateurs à votre organisation Salesforce

**Pourquoi?** Si vous devez ajouter d’autres utilisateurs en dehors de vous à Tableau Next, vous devez les ajouter à votre organisation Salesforce. Les utilisateurs doivent préalablement exister dans Salesforce avant de leur octroyer l’accès à Data Cloud et à Tableau Next. Cette étape permet uniquement d’ajouter des utilisateurs à votre organisation. Les ensembles d’autorisations pour Tableau Next et Data Cloud sont abordés à l’étape 3.

Comment s’y prendre

Ajouter des utilisateurs à votre organisation Salesforce :

1. Dans la zone Recherche rapide de la page Configuration, entrez et sélectionnez Utilisateurs.
2. Sélectionnez Nouvel utilisateur pour ajouter un seul utilisateur ou sélectionnez Ajouter plusieurs utilisateurs.
3. Sélectionnez une licence d’utilisateur et un profil à associer aux utilisateurs que vous créez. Les utilisateurs de Tableau Next ont besoin au minimum d’une licence utilisateur Identité, mais une autre licence peut être utilisée, le cas échéant.
    
    ![La page Configuration pour créer un nouvel utilisateur dans Salesforce. Elle comporte un certain nombre de champs, et le champ « Licence d’utilisateur » est mis en surbrillance.](/tableau/current/fr-ca/tableau-next/fr-ca/Img/tabnext_setup_lic.png)
4. Sélectionnez Générer des mots de passe et notifiez les utilisateurs par courriel pour envoyer un nom d’utilisateur et un mot de passe temporaire à chaque utilisateur.
5. Enregistrez votre travail.

Pour plus d’informations sur l’ajout d’utilisateurs Salesforce, consultez [Directives concernant l’ajout d’utilisateurs](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5), [Ajouter un seul utilisateur](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5) et [Ajouter plusieurs utilisateurs](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5).

## Attribuer des autorisations Architecte Data Cloud et Administrateu rTableau Next à un utilisateur

**Pourquoi?** L’architecte Data Cloud peut activer et configurer Data Cloud. L’architecte peut être le même utilisateur que l’administrateur Salesforce ou un utilisateur différent. Si vous êtes un administrateur Salesforce (avec un profil d’administrateur système), vous n’avez pas besoin d’un ensemble d’autorisations Data Cloud standard pour accéder à la configuration de Data Cloud. L’administrateur Tableau Next peut activer et configurer Tableau Next. L’administrateur Tableau Next peut être le même utilisateur que l’architecte Data Cloud (recommandé), l’administrateur Salesforce ou un utilisateur différent.

Comment s’y prendre

1. Attribuez des autorisations d’architecte Data Cloud et d’administrateur Tableau Next à l’utilisateur ou aux utilisateurs chargés de configurer Data Cloud et Tableau Next et d’attribuer des autorisations utilisateur.
2. Dans « Configuration », dans la zone Recherche rapide, entrez et sélectionnez Utilisateurs.

![Le volet Configuration avec l’option « Utilisateurs » en surbrillance.](/tableau/current/fr-ca/tableau-next/fr-ca/Img/tabnext_setup_users.png)

4. Ajoutez de nouveaux utilisateurs ou modifiez un utilisateur existant.
5. Sélectionnez un utilisateur et cliquez sur Attributions d’ensembles d’autorisations.
6. Cliquez sur Modifier des attributions.  
    ![L’onglet Attributions d’ensembles d’autorisations avec le bouton Modifier les attributions en surbrillance.](/tableau/current/fr-ca/tableau-next/fr-ca/Img/tabnext_setup_editassign.png)
7. Sélectionnez l’ensemble d’autorisations Architecte Data Cloud et cliquez sur Ajouter.
8. Sélectionnez l’ensemble d’autorisations AdministrateurTableau Next et cliquez sur Ajouter.  
    ![Un volet avec deux listes : le côté gauche contient les ensembles d’autorisations disponibles et le côté droit contient les ensembles d’autorisations activés. Le côté droit est mis en surbrillance et contient les ensembles d’autorisations pour Architecte Data Cloud et Administrateur Tableau Next.](/tableau/current/fr-ca/tableau-next/fr-ca/Img/tabnext_setup_permset.png)
9. Enregistrez vos modifications.

Pour plus d’informations sur les ensembles d’autorisations disponibles pour Tableau Next, consultez [Ensembles d’autorisations et licences Tableau NextTableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm) et [Attribuer à un utilisateur un ensemble d’autorisations Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5). Pour plus d’informations sur les autorisations Architecte Data Cloud, consultez [Ensembles d’autorisations standard Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5).

## Vous avez terminé!

Félicitations! Vous disposez désormais d’une organisation Salesforce active avec Data Cloud et Sémantique Tableau, ainsi que d’un administrateur Tableau Next! Passez à l’étape suivante « Configurer Data Cloud et Activer Tableau Next ».

_Passez à_ [Étape 2 : Configurer Data Cloud et activer Tableau Next](https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_setup_guide_configure_data_cloud.htm)

## Ressources

- [Que se passe-t-il en cas d’achat de Salesforce?](https://help.salesforce.com/s/articleView?id=xcloud.overview_when_you_buy.htm&type=5)
- [Présentation des licences](https://help.salesforce.com/s/articleView?id=platform.users_licenses_overview.htm&type=5)
- [Afficher et gérer des utilisateurs](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm)
- [Ensembles d’autorisations standard Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [Directives concernant l’ajout d’utilisateurs](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5), [Ajouter un seul utilisateur](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5) et [Ajouter plusieurs utilisateurs](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5)
- [Activer Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5)
- [Activer votre organisation Salesforce](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce)