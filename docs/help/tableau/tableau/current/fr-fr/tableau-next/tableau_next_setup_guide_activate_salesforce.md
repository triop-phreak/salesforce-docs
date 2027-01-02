---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 816ca52730d4305ac692480f9159c5bb9aa5e9e43fe9c8f09d3c031da7dcd84b
title: "Étape 1 : Activer votre organisation Salesforce"
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/tableau-next/tableau_next_setup_guide_activate_salesforce.md
canonical_url: https://help.tableau.com/current/tableau-next/fr-fr/tableau_next_setup_guide_activate_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc3b17877726da332adf8134eb94c8057386ac976a426a2661c5825ed38109d3
description: "Step 1 of Tableau Next setup: activate your Salesforce org."
products:
  - Tableau Next
---
[Passer au contenu principal](#main-content)

# Étape 1 : Activer votre organisation Salesforce

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

**Qui effectue cette étape ?** Administrateur Salesforce

**À propos de cette étape :** Tableau Next et Data Cloud requièrent une organisation Salesforce comme base. Une organisation (org) est un déploiement de Salesforce qui dispose d’un ensemble défini d’utilisateurs titulaires d’une licence. Votre organisation intègre l’ensemble de vos données et applications. Tous les utilisateurs prévus Tableau Next doivent exister dans cette organisation Salesforce.

## Activation de votre organisation Salesforce

**Pourquoi :** une organisation Salesforce est l’espace virtuel unique d’une entreprise sur la plate-forme cloud Salesforce qui contient l’ensemble de ses données, applications et personnalisations Salesforce. Il s’agit de la plate-forme centralisée et sécurisée pour les opérations métier d’une entreprise sur Salesforce, y compris Tableau Next, Data Cloud et Agentforce.

Comment procéder

Une fois votre achat terminé, Salesforce vous envoie par e-mail une invitation à activer votre nouvelle organisation Salesforce, si vous ne l’avez pas déjà fait. L’activation mettra en service votre organisation Salesforce et finalisera la création d’un utilisateur d’organisation Salesforce.

Connectez-vous à votre organisation via le lien fourni dans l’e-mail de vos informations de connexion.

**En savoir plus** : [Activation de votre organisation Salesforce](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce).

## Vérifier que Data Cloud est mis en service

**Pourquoi :** Data Cloud est un prérequis pour Tableau Next. Data Cloud est automatiquement mis en service dès qu’une licence Data Cloud est ajoutée à votre organisation Salesforce, à l’exception des organisations Développeurs. La Sémantique Tableau est disponible pour les clients Data Cloud et ses fonctionnalités sont disponibles à la fois dans Data Cloud et Tableau Next.

Comment procéder

1. En haut d’une page Salesforce, sélectionnez l’icône d’engrenage ![Une icône d’engrenage](/tableau/current/fr-fr/tableau-next/fr-fr/Img/sf_setup_gear.png) et sélectionnez Configuration.
2. Entrez Data Cloud dans la zone Recherche rapide, puis recherchez Configuration de Data Cloud.
3. Si cette option s’affiche, Data Cloud et de Tableau Semantics sont bien installés.

**Remarque :** les organisations Développeurs doivent activer manuellement Data Cloud en sélectionnant Premiers pas de la configuration de Data Cloud. Pour plus d’informations, consultez [Activation de Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5).

## Ajouter des utilisateurs à votre organisation Salesforce

**Pourquoi :** si vous avez besoin d’ajouter d’autres utilisateurs que vous-même à Tableau Next, vous devez les ajouter à votre organisation Salesforce. Les utilisateurs doivent déjà exister dans Salesforce pour que vous puissiez leur accorder l’accès à Data Cloud et Tableau Next. Cette étape permet uniquement d’ajouter des utilisateurs à votre organisation. Les ensembles d’autorisations pour Tableau Next et Data Cloud sont couverts à l’Étape 3.

Comment procéder

Ajoutez des utilisateurs à votre organisation Salesforce :

1. Dans la zone Recherche rapide de la configuration, saisissez et sélectionnez Utilisateurs.
2. Sélectionnez Nouvel utilisateur pour ajouter un seul utilisateur ou sélectionnez Ajouter plusieurs utilisateurs.
3. Sélectionnez une licence d’utilisateur et un profil à associer aux utilisateurs que vous créez. Les utilisateurs de Tableau Next ont besoin au minimum de la licence d’utilisateur Identity mais il est possible d’utiliser une autre licence le cas échéant.
    
    ![Page de configuration pour la création d’un nouvel utilisateur dans Salesforce. La page comporte un certain nombre de champs et le champ « Licence d’utilisateur » est mis en surbrillance.](/tableau/current/fr-fr/tableau-next/fr-fr/Img/tabnext_setup_lic.png)
4. Sélectionnez Générer des mots de passe et notifier les utilisateurs par e-mail pour envoyer un nom d’utilisateur et un mot de passe temporaire à chaque utilisateur.
5. Enregistrez votre travail.

Pour plus d’informations sur l’ajout d’utilisateurs Salesforce, consultez [Consignes relatives à l’ajout d’utilisateurs](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5), [Ajout d’un utilisateur unique](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5)et [Ajout d’utilisateurs multiples](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5).

## Attribuer des autorisations Architecte Data Cloud et Administrateur Tableau Next à un utilisateur

**Pourquoi :** l’architecte Data Cloud peut activer et configurer Data Cloud. L’architecte peut être le même utilisateur que l’administrateur Salesforce ou un utilisateur différent. Si vous êtes l’administrateur Salesforce (avec un profil d’administrateur système), vous n’avez pas besoin d’un ensemble d’autorisations standard Data Cloud pour accéder à la configuration de Data Cloud. L’administrateur Tableau Next peut activer et configurer Tableau Next. L’administrateur Tableau Next peut être le même utilisateur que l’architecte Data Cloud (recommandé), l’administrateur Salesforce ou un utilisateur différent.

Comment procéder

1. Attribuez des autorisations d’architecte Data Cloud et d’administrateur Tableau Next aux utilisateurs qui configureront Data Cloud et Tableau Next et attribueront des autorisations aux utilisateurs.
2. Dans Configuration, dans la zone Recherche rapide, saisissez et sélectionnez Utilisateurs.

![Le volet Configuration avec l’option « Utilisateurs » en surbrillance.](/tableau/current/fr-fr/tableau-next/fr-fr/Img/tabnext_setup_users.png)

4. Ajoutez de nouveaux utilisateurs ou modifiez un utilisateur existant.
5. Sélectionnez un utilisateur et cliquez sur Attributions d’ensembles d’autorisations.
6. Cliquez sur Modifier les attributions.  
    ![Onglet Attributions d’ensembles d’autorisations avec le bouton Modifier les attributions en surbrillance.](/tableau/current/fr-fr/tableau-next/fr-fr/Img/tabnext_setup_editassign.png)
7. Sélectionnez l’ensemble d’autorisations Architecte Data Cloud et cliquez sur Ajouter.
8. Sélectionnez l’ensemble d’autorisations Administrateur Tableau Next et cliquez sur Ajouter.  
    ![Une fenêtre avec deux fenêtres : la partie gauche contient les ensembles d’autorisations disponibles et la droite contient les ensembles d’autorisations activés. Le côté droit est mis en surbrillance et contient les ensembles d’autorisations pour Architecte Data Cloud et Administrateur Tableau Next.](/tableau/current/fr-fr/tableau-next/fr-fr/Img/tabnext_setup_permset.png)
9. Enregistrez vos modifications.

Pour plus d’informations sur les ensembles d’autorisations disponibles pour Tableau Next, consultez [Ensembles d’autorisations et licences Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5) et [Attribuer à un utilisateur un ensemble d’autorisations Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5). Pour plus d’informations sur les autorisations Architecte Data Cloud, consultez [Ensembles d’autorisations standard Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5).

## Mission accomplie !

Félicitations ! Vous disposez désormais d’une organisation Salesforce active avec Data Cloud et la Sémantique Tableau, et d’un administrateur pour Tableau Next. Passez à l’étape suivante pour configurer Data Cloud et activer Tableau Next.

_Passez à l’_[Étape 2 : Configurer Data Cloud et activer Tableau Next](https://help.tableau.com/current/tableau-next/fr-fr/tableau_next_setup_guide_configure_data_cloud.htm)

## Ressources

- [Que se passe-t-il lorsque vous achetez Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.overview_when_you_buy.htm&type=5)
- [Présentation des licences](https://help.salesforce.com/s/articleView?id=platform.users_licenses_overview.htm&type=5)
- [Affichage et gestion des utilisateurs](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm&type=5)
- [Ensembles d’autorisations standard Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [Consignes relatives à l’ajout d’utilisateurs](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5), [Ajout d’un utilisateur unique](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5)et [Ajout d’utilisateurs multiples](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5)
- [Activation de Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5)
- [Activation de votre organisation Salesforce](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce)