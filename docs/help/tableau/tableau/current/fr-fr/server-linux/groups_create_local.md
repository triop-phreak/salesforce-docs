---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 01e13a27c07cd1840b5310f298b84fa6d2415aef39766499a86f427890bad964
title: Créer un groupe local
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/groups_create_local.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/groups_create_local.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 162fae5c4e717c53787036373701d42971422e5a5fb317f435f34b44a5e79e44
description: Create a local group and optionally grant a minimum site role on sign in.
---
[Passer au contenu principal](#main-content)

# Créer un groupe local

Les groupes locaux sont créés à l’aide du système interne de gestion utilisateur Tableau Server. Après avoir créé un groupe, vous pouvez ajouter et supprimer des utilisateurs, et également définir un rôle sur le site minimum à attribuer aux utilisateurs du groupe lorsqu’ils se connectent.

1. Dans un site, cliquez sur **Groupes**, puis sur Groupe local.
    
    ![Boîte de dialogue permettant de créer un nouveau groupe local ou Active Directory.](/tableau/current/fr-fr/server-linux/fr-fr/Img/grantrole_atgroup.png)
2. Saisissez un nom pour le groupe.
3. Pour définir un rôle sur le site minimum pour le groupe, sélectionnez Attribuer un rôle sur le site lors de la connexion et sélectionnez un rôle sur le site minimum dans la liste déroulante.
    
    ![Formulaire de création de nouveau groupe local.](/tableau/current/fr-fr/server-linux/fr-fr/Img/grant_localgroup.png)
4. Cliquez sur Créer.

## Adhésion dynamique à un groupe à l’aide d’assertions

Depuis Tableau Server 2024.2, si vous avez configuré l’authentification SAML ou si vous utilisez des applications connectées Tableau pour intégrer des workflows, vous pouvez contrôler l’adhésion à un groupe de manière dynamique via des assertions. Une fois l’option configurée, lors de l’exécution lors de l’authentification utilisateur, Tableau reçoit l’assertion puis évalue l’adhésion à des groupes et donc le contenu dont les autorisations dépendent de ces groupes. Les utilisateurs sont affectés au groupe sur la base de l’assertion et l’adhésion n’est effective que lorsque les utilisateurs sont connectés.

Le processus de contrôle dynamique de l’adhésion à un groupe via des assertions nécessite 1) d’activer le paramètre et 2) de garantir que les revendications d’adhésion au groupe sont incluses dans les assertions.

**Remarque :** les utilisateurs ajoutés de manière dynamique via des assertions n’apparaissent pas en tant qu’utilisateurs dans Tableau Server.

### Étape 1 : Activer le paramètre

Cette fonctionnalité comporte deux paramètres : un paramètre à l’échelle du serveur et un paramètre au niveau du site. Le paramètre au niveau du site ne peut être activé que si le paramètre à l’échelle du serveur a été activé en premier. Pensez à activer le paramètre au niveau du site si vous avez configuré le site SAML ou des applications connectées.

Pour des raisons de sécurité, l’adhésion à un groupe n’est validée dans un workflow d’authentification que si le paramètre est activé.

1. Connectez-vous à Tableau Server et accédez à la page Paramètres.
    
    **Remarque :** pour un serveur multisite, accédez à la page Paramètres pour tous les sites.
2. Sous l’en-tête Assertions pour l’adhésion au groupe, cochez la case Autorisez les assertions de groupe à activer l’adhésion au groupe via les assertions SAML ou JWT.
    
    ![](/tableau/current/fr-fr/server-linux/fr-fr/Img/abac_assertions_setting_server.png)
3. (Facultatif) Si vous avez configuré SAML ou des applications connectées au niveau du site, procédez comme suit :
    
    1. Naviguez jusqu’au site, accédez à la page Paramètres, puis sous l’en-tête Assertions pour l’adhésion au groupe, cochez la case Autorisez les assertions de groupe à activer l’adhésion au groupe via les assertions SAML ou JWT.
    2. Cochez la case Type d’assertion applicable pour l’activer.

Pour plus d’informations sur les paramètres, consultez l’une des rubriques suivantes :

- À l’échelle du serveur - [Paramètres du serveur (Général et Personnalisation)](https://help.tableau.com/current/server-linux/fr-fr/maintenance_set.htm)
- Au niveau du site - [Référence des paramètres de site](https://help.tableau.com/current/server-linux/fr-fr/sites_add.htm)

### Étape 2 : Vérifier que les revendications d’adhésion à un groupe sont incluses dans l’assertion

Deux revendications personnalisées d’adhésion à un groupe doivent être incluses dans l’assertion SAML, OIDC ou JWT respective pour spécifier l’adhésion au groupe. Les deux revendications personnalisées d’adhésion à un groupe sont :

- Groupe : `https://tableau.com/groups`
- Noms des groupes : ces noms doivent correspondre aux noms des groupes locaux dans Tableau Server exactement.

Pour obtenir des exemples d’assertions, reportez-vous à l’une des sections suivantes :

- [Adhésion dynamique à un groupe à l’aide d’assertions SAML](https://help.tableau.com/current/server-linux/fr-fr/saml_requ.htm#assertions)
- Applications connectées - Approbation directe : [Exemples de jetons JWT](https://help.tableau.com/current/server-linux/fr-fr/connected_apps_direct.htm#example)