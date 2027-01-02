---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62689e8f861b704dd321b56d351fa2c6ccca999daa9908d3966767a7a35645d5
title: Créer un groupe et lui ajouter des utilisateurs
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_add_users_groups.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_add_users_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 316bd4c1cf9bed18295a2e5a3e162270c84e19e7442a03c1006521abf3f22d91
description: Create a group and add users to it on Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Créer un groupe et lui ajouter des utilisateurs

En tant qu’administrateur de site, vous pouvez classer les utilisateurs de Tableau Cloud en groupes afin de faciliter la gestion de plusieurs utilisateurs. Les groupes peuvent également être utilisés par des utilisateurs (tels que des administrateurs de site, des propriétaires de projet et des propriétaires de contenu) pour appliquer des règles d’autorisation au contenu Tableau.

Les utilisateurs peuvent appartenir à plusieurs groupes.

## Créer un groupe

1. Sur un site, cliquez sur **Groupes**, puis cliquez sur Nouveau groupe.
2. Saisissez un nom pour le groupe.
    
    ![Formulaire Nouveau groupe avec des options pour le nom du groupe, l’accès à la demande et les utilisateurs titulaires d’une licence.](/tableau/current/fr-fr/online/fr-fr/Img/online_new_group.png)
3. Sinon, effectuez l’une des actions suivantes ou les deux :
    
    1. Si votre site utilise une licence avec un modèle [d’Analytique embarquée](https://help.tableau.com/current/online/fr-fr/license_product_keys.htm#embedding) basé sur l’utilisation, cochez la case Autoriser l’accès à la demande pour activer la fonctionnalité d’accès à la demande pour l’intégration des workflows.
        
        Pour plus d’informations, consultez l’une des rubriques suivantes : [Accès à la demande à l’aide d’applications connectées avec approbation directe](https://help.tableau.com/current/online/fr-fr/connected_apps_direct.htm#ondemand) ou [Accès à la demande à l’aide d’applications connectées avec approbation OAuth 2.0](https://help.tableau.com/current/online/fr-fr/connected_apps_eas.htm#ondemand).
    2. Sélectionnez Attribuer un rôle lors de la connexion et sélectionnez un rôle sur le site minimum pour le groupe. Pour plus d’informations, consultez [Attribuer une licence lors de la connexion](https://help.tableau.com/current/online/fr-fr/grant_role.htm).
4. Cliquez sur Créer.

**Remarque :** chaque utilisateur (à l’exclusion des utilisateurs disposant d’un accès à la demande) ajouté à un site Tableau Cloud devient automatiquement membre du groupe Tous les utilisateurs. Par défaut, le groupe Tous les utilisateurs existe dans chaque site. Vous ne pouvez pas supprimer ce groupe, mais vous pouvez définir ses autorisations.

## Ajouter des utilisateurs à un groupe (page Utilisateurs)

- Sur un site, cliquez sur Utilisateurs.
- Sélectionnez les utilisateurs que vous souhaitez ajouter au groupe puis sélectionnez Actions > Adhésion au groupe.
    
    ![Une liste d’utilisateurs avec des noms d’affichage, dont deux sont sélectionnés dans le cadre d’une action de groupe.](/tableau/current/fr-fr/online/fr-fr/Img/users7.png)
- Sélectionnez les groupes, puis cliquez sur Enregistrer.

## Ajouter des utilisateurs à un groupe (page Groupes)

- Dans le volet de Gauche navigation, cliquez sur **Groupes**, puis cliquez sur le nom du groupe.
- Dans la page du groupe, cliquez sur **Ajouter des utilisateurs**.
    
    ![Page Groupe affichant le bouton Ajouter des utilisateurs.](/tableau/current/fr-fr/online/fr-fr/Img/groups_addusers.png)
- Sélectionnez les utilisateurs à ajouter, puis cliquez sur **Ajouter des utilisateurs**.

![Écran Ajouter des utilisateurs avec une case à cocher avant chaque nom d’utilisateur.](/tableau/current/fr-fr/online/fr-fr/Img/groups_addusers2.png)

## Adhésion dynamique à un groupe à l’aide d’assertions

Depuis juin 2024 (Tableau 2024.2), si vous avez configuré une authentification OIDC ou SAML ou si vous utilisez des applications connectées à Tableau ou des jetons d’accès unifiés (UAT) pour intégrer des workflows, vous pouvez contrôler l’adhésion à un groupe de manière dynamique via des assertions. Une fois l’option configurée, lors de l’exécution lors de l’authentification utilisateur, Tableau reçoit l’assertion puis évalue l’adhésion à des groupes et donc le contenu dont les autorisations dépendent de ces groupes. Les utilisateurs sont affectés au groupe sur la base de l’assertion et l’adhésion n’est effective que lorsque les utilisateurs sont connectés.

Le processus de contrôle dynamique de l’adhésion à un groupe via des assertions nécessite 1) d’activer le paramètre et 2) de garantir que les revendications d’adhésion au groupe sont incluses dans les assertions.

**Remarque :** les utilisateurs ajoutés de manière dynamique via des assertions n’apparaissent pas en tant qu’utilisateurs dans Tableau Cloud.

### Étape 1 : Activer le paramètre

Pour des raisons de sécurité, l’adhésion à un groupe n’est validée dans un workflow d’authentification que si le paramètre du site est activé.

1. Connectez-vous à Tableau Cloud et accédez à Paramètres > Général.
2. Sous l’en-tête Assertions pour l’adhésion au groupe, cochez la case Autorisez les assertions de groupe à activer l’adhésion au groupe via les assertions SAML, OIDC ou JWT.
    
    ![](/tableau/current/fr-fr/online/fr-fr/Img/abac_assertions_setting_cloud.png)
3. Sélectionnez ensuite la case à cocher du type d’assertion applicable pour l’activer.

Pour plus d’informations sur les paramètres de site, consultez [Assertions d’adhésion à un groupe](https://help.tableau.com/current/online/fr-fr/sites_add.htm#assertions).

### Étape 2 : Vérifier que les revendications d’adhésion à un groupe sont incluses dans l’assertion

Deux revendications personnalisées d’adhésion à un groupe doivent être incluses dans l’assertion OIDC, SAML ou JWT respective (à l’aide d’applications connectées à Tableau ou de jetons d’accès unifiés) pour spécifier l’adhésion au groupe. Les deux revendications personnalisées d’adhésion à un groupe sont :

- Groupe : `https://tableau.com/groups`
- Noms des groupes. Ces noms doivent correspondre aux noms des groupes locaux dans Tableau Cloud exactement.

**Remarque :** il ne peut pas y avoir d’assertions pour les ensembles de groupes.

Pour obtenir des exemples d’assertions, reportez-vous à l’une des sections suivantes :

- [Adhésion dynamique à un groupe à l’aide des revendications OIDC](https://help.tableau.com/current/online/fr-fr/openid_auth.htm#assertions)
- [Adhésion dynamique à un groupe à l’aide d’assertions SAML](https://help.tableau.com/current/online/fr-fr/saml_online_requ.htm#assertions)
- Applications connectées - Approbation directe : [Exemples de jetons JWT](https://help.tableau.com/current/online/fr-fr/connected_apps_direct.htm#example)
- Applications connectées - Confiance OAuth 2.0 : [Étape 1 : Avant de commencer](https://help.tableau.com/current/online/fr-fr/connected_apps_eas.htm#jwt)