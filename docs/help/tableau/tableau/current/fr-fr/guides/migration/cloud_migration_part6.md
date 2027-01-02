---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b1d8674ffa5e11c5a240cbfb6a39f96510e4f36b8973cd8a56937748d1e5283
title: Ajouter des utilisateurs restants à Tableau Cloud
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/guides/migration/cloud_migration_part6.md
canonical_url: https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part6.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c0217ff8c6cced9d547d690f96e9511a2b9601761681d848b0128509725b2e5
description: Vous êtes dans le Guide de migration manuelle de Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Ajouter des utilisateurs restants à Tableau Cloud

Vous êtes dans le [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm). Ce guide décrit comment migrer manuellement les déploiements Tableau Server avec moins de 100 utilisateurs vers Tableau Cloud.

Maintenant que vous avez migré sur tout le contenu et configuré vos projets, groupes et autorisations, vous pouvez ajouter le reste (ou la totalité) de vos utilisateurs.

Cette rubrique explique comment ajouter des utilisateurs dans un site. Pour ajouter ou supprimer des utilisateurs et modifier leurs rôles sur le site à l’échelle de plusieurs sites, les administrateurs cloud peuvent utiliser Tableau Cloud Manager. Pour plus d’informations, consultez [Gérer les utilisateurs avec Tableau Cloud Manager](https://help.tableau.com/current/online/fr-fr/cloud_manager_users.htm).

## Ajouter des utilisateurs

Dès que vous ajoutez des utilisateurs, ils peuvent accéder au contenu. Assurez-vous de suivre les procédures décrites dans [Configurer l’autorisation et l’accès au contenu pour les utilisateurs migrés](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part5.htm) avant d’ajouter des utilisateurs.

Nous vous recommandons également de vous renseigner sur les rôles des utilisateurs sur le site avant de migrer vers Tableau Cloud. Consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/online/fr-fr/users_site_roles.htm).

Vous pouvez ajouter des utilisateurs manuellement comme indiqué ci-dessous. Si vous avez de nombreux utilisateurs et souhaitez les importer par lots avec un fichier CSV, consultez [Importer des utilisateurs](https://help.tableau.com/current/online/fr-fr/users_import.htm).

### Ajouter des utilisateurs individuellement

1. Lorsque vous êtes connecté au site Tableau Server, sélectionnez **Utilisateurs**.
2. Dans la page Utilisateurs, cliquez sur Ajouter des utilisateurs, puis sur Ajouter des utilisateurs par nom d’utilisateur.
    
    ![](/tableau/current/fr-fr/guides/migration/fr-fr/Img/users_add_online.png)
3. Sélectionnez la méthode d’authentification avec laquelle vous souhaitez que les utilisateurs importés se connectent à Tableau Cloud. Si aucune authentification n’est configurée sur le site, les utilisateurs importés se verront attribuer la méthode d’authentification Tableau avec MFA.
    
    **Remarque :** vous pouvez accéder à la page Utilisateurs pour modifier le type d’authentification des utilisateurs à tout moment après les avoir ajoutés
4. Dans la zone de texte **Entrer les noms d’utilisateur**, entrez les noms d’utilisateur (au format d’adresse e-mail). Si vous ajoutez plus d’un utilisateur, séparez chaque nom d’utilisateur par un point-virgule,
    
    par exemple _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
5. Sélectionnez un rôle sur le site dans la liste déroulante pour affecter ce rôle sur le site à tous les utilisateurs que vous ajoutez.
    
    Pour les définitions des rôles sur le site, consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/online/fr-fr/users_site_roles.htm).
6. Cliquez sur Ajouter des utilisateurs.

Si le nom d’utilisateur d’un nouvel utilisateur est déjà associé à un compte sur tableau.com, l’utilisateur est invité à se connecter en utilisant l’adresse e-mail et le mot de passe existants de ce compte.

Si le nom d’utilisateur d’un nouvel utilisateur n’est pas encore associé à un compte sur tableau.com, l’utilisateur est invité à fournir un prénom, un nom de famille et un mot de passe.

Tant que l’utilisateur n’a pas fourni ces valeurs, l’entrée lui correspondant dans la liste des utilisateurs de Tableau Server indique son adresse e-mail précédée par un point. Par exemple :

`.snguyen@example.com`

Une fois l’utilisateur connecté, l’entrée est mise à jour pour afficher son nom complet. Par exemple :

`Susan Nguyen`

## Workflow de migration

Ce guide est organisé selon un processus par étapes pour migrer vers Tableau Cloud :

1. [Planifier votre migration](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part1.htm)
2. [Créer et configurer un site Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part2.htm)
3. [Migrer des connexions virtuelles](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part2-5.htm)
4. [Migrer des sources de données, des classeurs et des flux vers Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part3.htm)
5. [Recréer des programmations d’actualisation pour Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part4.htm)
6. [Configurer l’autorisation et l’accès au contenu pour les utilisateurs migrés](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part5.htm)
7. **Vous êtes à cette étape**: Ajouter des utilisateurs à Tableau Cloud
8. [Liste de contrôle pour la migration des utilisateurs](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part7.htm)