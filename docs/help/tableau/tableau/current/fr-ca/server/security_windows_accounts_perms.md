---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b51f1ce8298c4b60c006ce3e764f88138261da4a6a6cb387a9935e93f92516b9
title: Comptes et autorisations Windows
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/security_windows_accounts_perms.md
canonical_url: https://help.tableau.com/current/server/fr-ca/security_windows_accounts_perms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7105c7ebd73d1b5e5db67bc8805041d62675c73327da4d29595ce427b22841a
description: Understand Windows accounts and folder permissions used by Tableau Server.
---
[Passer au contenu principal](#main-content)

# Comptes et autorisations Windows

Cette rubrique décrit les comptes utilisés par Tableau Server et les autorisations de dossiers définies par le programme d’installation de Tableau Server.

## Comptes

Les comptes suivants sont utilisés par Tableau Server :

**Compte administrateur local :** Le compte que vous utilisez pour installer Tableau Server doit être membre du groupe des administrateurs locaux. Pour exécuter des commandes TSM ou pour accéder à l’interface utilisateur Web TSM, le compte doit être membre du groupe des administrateurs locaux. Consultez [Se connecter à l’interface utilisateur Web Tableau Services Manager](https://help.tableau.com/current/server/fr-ca/sign_in_tsm.htm).

**Compte Exécuter en tant que service :** De nombreux services s’exécutent sous le compte configuré comme compte Exécuter en tant que service. Par défaut, le compte Network Service est configuré comme compte Exécuter en tant que service. Cependant, si Tableau Server doit accéder aux ressources d’Active Directory, vous devrez configurer le compte Exécuter en tant que service pour qu’il utilise un compte utilisateur Active Directory. Lorsque vous spécifiez un compte utilisateur de domaine pour le compte Exécuter en tant que service, Tableau Server configure automatiquement les autorisations sur l’ordinateur local pour le compte utilisateur que vous avez spécifié. Le compte ne doit pas faire partie du groupe des administrateurs locaux. Pour plus d’informations, consultez [Compte Exécuter en tant que service](https://help.tableau.com/current/server/fr-ca/runas.htm).

**Network Service :** Les services suivants fonctionnent toujours en tant que service réseau :

- Service de coordination Tableau Server
- Service des fichiers client Tableau Server
- Contrôleur d’administration Tableau Server

**Service local :** Le service de licence fonctionne sous le compte de service local.

**Système :** Le service Agent d’administration de Tableau Server fonctionne sous le compte Système. Le service Agent d’administration est responsable de l’installation, de la configuration et de la surveillance du service.

## Autorisations

Windows attribue des autorisations par défaut à la racine de chaque disque dur. Ces autorisations sont configurées de manière à être héritées par les sous-dossiers et les fichiers. La fonctionnalité Tableau Server repose sur ces modèles d’autorisations pour les installations par défaut :

- Groupe d’administrateurs locaux : ce groupe possède des autorisations complètes pour tous les répertoires de l’ordinateur. Le compte Système appartient implicitement au groupe des administrateurs locaux. Comme indiqué dans la section précédente, le compte que vous utilisez pour installer et exécuter TSM doit avoir un accès complet à l’ordinateur tel qu’accordé aux membres du groupe des administrateurs locaux. Toutefois, une fois que vous avez installé Tableau Server, vous pouvez spécifier un groupe Windows pour l’administration TSM. Consultez [Configurer un groupe d’administration TSM personnalisé](https://help.tableau.com/current/server/fr-ca/security_tsm_admin_group.htm).
- Le groupe des utilisateurs locaux dispose de droits de lecture et d’exécution. Le compte que vous spécifiez comme compte Exécuter en tant que service doit appartenir au groupe d’utilisateurs locaux. Network Service et le service local appartiennent implicitement au groupe des utilisateurs locaux.

Pour plus d’informations sur la façon dont la structure des répertoires est implémentée dans une installation personnalisée, consultez [Avant l’installation...](https://help.tableau.com/current/server/fr-ca/requ.htm#Non-defa).