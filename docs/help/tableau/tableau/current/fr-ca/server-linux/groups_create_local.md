---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67dddcd02140c34d0a90e43e1c93eb36b8effcdf6bf46ce9528930c729d20f40
title: Créer un groupe local
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/groups_create_local.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/groups_create_local.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8df948e8ab39e76144d4fc497562bfeec4aa74a4665cad48070628a647dca9fd
description: Create a local group and optionally grant a minimum site role on sign in.
---
[Passer au contenu principal](#main-content)

# Créer un groupe local

Les groupes locaux sont créés à l’aide du système interne de gestion utilisateur Tableau Server. Après avoir créé un groupe, vous pouvez ajouter et supprimer des utilisateurs, et également définir un rôle sur le site minimum à attribuer aux utilisateurs du groupe lorsqu’ils se connectent.

1. Dans un site, cliquez sur **Groupes**, puis sur Groupe local.
    
    ![Boîte de dialogue permettant de créer un nouveau groupe local ou Active Directory.](/tableau/current/fr-ca/server-linux/fr-ca/Img/grantrole_atgroup.png)
2. Saisissez un nom pour le groupe.
3. Pour définir un rôle sur le site minimum pour le groupe, sélectionnez Attribuer un rôle sur le site lors de la connexion et sélectionnez un rôle sur le site minimum dans la liste déroulante.
    
    ![Nouveau formulaire de création de groupe local.](/tableau/current/fr-ca/server-linux/fr-ca/Img/grant_localgroup.png)
4. Cliquez sur Créer.

## Contrôle dynamique des membres de groupes à l’aide d’assertions

À compter de Tableau Server 2024.2, si vous disposez d’une authentification SAML configurée ou si vous utilisez des applications connectées Tableau pour intégrer des flux de travail, vous pouvez contrôler dynamiquement les membres de groupes à l’aide d’assertions. Une fois configuré, Tableau reçoit l’assertion lorsqu’il s’exécute au moment de l’authentification de l’utilisateur, puis il évalue les membres des groupes et donc le contenu dont les autorisations dépendent de ces groupes. Les utilisateurs sont affectés au groupe sur la base de l’assertion et leur appartenance à ce groupe est effective uniquement lorsque les utilisateurs sont connectés.

Le processus de contrôle dynamique des membres des groupes à l’aide d’assertions nécessite 1) d’activer le paramètre et 2) de s’assurer que les revendications de membre de groupe sont incluses dans les assertions.

**Remarque :** Les utilisateurs ajoutés dynamiquement à l’aide d’assertions n’apparaissent pas en tant qu’utilisateurs dans Tableau Server.

### Étape 1 : Activer le paramètre

Cette fonctionnalité comporte deux paramètres : un paramètre à l’échelle du serveur et un paramètre au niveau du site. Le paramètre au niveau du site ne peut être activé que si le paramètre à l’échelle du serveur a été activé en premier. Pensez à activer le paramètre au niveau du site si vous avez configuré des applications SAML ou des applications connectées sur le site.

Pour des raisons de sécurité, le membre de groupe n’est validé dans un flux de travail d’authentification que si le paramètre est activé.

1. Connectez-vous à Tableau Serveur et accédez à la page Paramètres.
    
    **Remarque :** Pour un serveur multisite, accédez à la page Paramètres pour tous les sites.
2. Sous l’en-tête Assertions pour les membres de groupes, cochez la case Autoriser les assertions groupées pour activer les membres de groupes à l’aide d’assertions SAML ou JWT.
    
    ![](/tableau/current/fr-ca/server-linux/fr-ca/Img/abac_assertions_setting_server.png)
3. (Facultatif) Si vous avez configuré SAML ou des applications connectées au niveau du site, procédez comme suit :
    
    1. Accédez au site, puis à la page des Paramètres. Sous l’en-tête Assertions d’appartenance à un groupe, cochez la case Autoriser les assertions groupées pour activer l’appartenance à un groupe à l’aide d’assertions SAML ou JWT.
    2. Cochez la case du type d’assertion correspondant pour l’activer.

Pour plus d’informations sur les paramètres, consultez l’une des rubriques suivantes :

- À l’échelle du serveur - [Paramètres du serveur (Général et Personnalisation)](https://help.tableau.com/current/server-linux/fr-ca/maintenance_set.htm)
- Au niveau du site - [Référence des paramètres de site](https://help.tableau.com/current/server-linux/fr-ca/sites_add.htm)

### Étape 2 : S’assurer que les revendications de membre de groupe sont incluses dans l’assertion

Deux revendications personnalisées de membre de groupe doivent être incluses dans l’assertion SAML, OIDC ou JWT correspondante pour spécifier le membre de groupe. Les deux revendications personnalisées de membre de groupe sont :

- Groupe : `https://tableau.com/groups`
- Noms de groupe : ces noms doivent correspondre exactement aux noms des groupes locaux dans Tableau Server.

Pour obtenir des exemples d’assertions, reportez-vous à l’une des sections suivantes :

- [Adhésion à un groupe dynamique à l’aide d’assertions SAML](https://help.tableau.com/current/server-linux/fr-ca/saml_requ.htm#assertions)
- Applications connectées - confiance directe : [Exemples de jetons JWT](https://help.tableau.com/current/server-linux/fr-ca/connected_apps_direct.htm#example)