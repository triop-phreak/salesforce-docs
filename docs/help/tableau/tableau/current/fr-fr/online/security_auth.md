---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 008c1785cf103299eb08daced9f75ebb8f69c93e9adf9eed6ae41f91302198c0
title: Authentification
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/security_auth.md
canonical_url: https://help.tableau.com/current/online/fr-fr/security_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8f8d9cd5d15e8873d90fe5904040b225a94acb7d1eed30a2ab31d4cf6e589e7
description: Understand authentication options for signing in to Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Authentification

L’authentification désigne les options de connexion des utilisateurs à leur site Tableau Cloud et leur mode d’accès après la connexion initiale. L’authentification vérifie l’identité d’un utilisateur.

Tableau Cloud prend en charge les types d’authentification suivants, que vous pouvez configurer dans la page Authentification.

Cette rubrique est destinée aux administrateurs de site configurant l’authentification sur un site. Pour les administrateurs Cloud configurant l’authentification pour Tableau Cloud Manager, consultez [Authentification Tableau Cloud Manager](https://help.tableau.com/current/online/fr-fr/cloud_manager_auth.htm).

Quel que soit le type d’authentification que vous configurez pour votre site, l’authentification multifacteur (MFA) est requise lors de l’accès à Tableau Cloud. Cette exigence contractuelle est entrée en vigueur le 1er février 2022. Pour plus d’informations, consultez [Authentification multifacteur et Tableau Cloud](#mfa_requirement) ci-dessous.

- **Tableau avec MFA :** il s’agit du type d’authentification intégré et par défaut. Les utilisateurs doivent fournir une combinaison 1) des informations d’identification Tableau (également appelées TableauID), composées d’un nom d’utilisateur et d’un mot de passe stockés dans Tableau Cloud, et 2) d’une méthode de vérification MFA, telle qu’une application d’authentification ou une clé de sécurité, pour confirmer l’identité d’un utilisateur. Pour plus d’informations, consultez [Authentification multifacteur et Tableau Cloud](https://help.tableau.com/current/online/fr-fr/to_security_mfa.htm).
    
    - **Tableau :** si Tableau n’a pas encore mis à jour votre site pour exiger Tableau avec MFA, vous pouvez continuer à utiliser ce type d’authentification de manière temporaire. Les utilisateurs saisissent leurs informations d’identification TableauID directement dans la page de connexion de Tableau Cloud.
- **Google :** si votre entreprise utilise les applications Google, vous pouvez activer Tableau Cloud de manière à utiliser les comptes Google pour l’authentification unique (SSO) avec MFA en utilisant OpenID Connect (OIDC). Lorsque vous activez l’authentification Google, les utilisateurs sont dirigés sur la page de connexion Google où ils entrent leurs informations d’identification stockées par Google.
- **OIDC :** une autre manière d’utiliser l’authentification SSO se fait via OpenID Connect (OIDC). Pour cela, vous utilisez un fournisseur d’identité tiers (IdP) avec MFA et vous configurez le site de manière à établir une relation de confiance avec l’IdP. Lorsque vous activez OIDC, les utilisateurs sont redirigés vers la page de connexion de l’IdP, où ils saisissent leurs informations d’identification SSO, qui sont déjà stockées sur l’IdP.
- **Salesforce :** si votre entreprise utilise Salesforce, vous pouvez activer Tableau Cloud de manière à utiliser les comptes Salesforce pour l’authentification unique (SSO) avec MFA en utilisant OpenID Connect (OIDC). Lorsque vous activez l’authentification Salesforce, les utilisateurs sont dirigés sur la page de connexion Salesforce où ils entrent leurs informations d’identification stockées et gérées dans Salesforce. Une configuration minimale peut être requise. Pour plus d’informations, consultez [Authentification Salesforce](https://help.tableau.com/current/online/fr-fr/security_auth_sfdc.htm).
- **SAML :** vous pouvez sinon utiliser l’authentification SSO via SAML (Security Assertion Markup Language). Pour cela, vous utilisez un fournisseur d’identité tiers (IdP) avec MFA et vous configurez le site de manière à établir une relation de confiance avec l’IdP. Lorsque vous activez SAML, les utilisateurs sont redirigés vers la page de connexion de l’IdP, où ils saisissent leurs informations d’identification SSO, qui sont déjà stockées sur l’IdP.

**Remarques :**

- Les autorisations d’accès et de gestion sont implémentées via des rôles sur le site. Les rôles sur le site définissent quels utilisateurs sont des administrateurs, et quels utilisateurs sont des consommateurs et des publicateurs de contenus sur le site. Pour plus d’informations sur les administrateurs, les rôles sur le site, les groupes, les utilisateurs invités et les tâches administratives liées aux utilisateurs, voir [Gérer les utilisateurs et les groupes](https://help.tableau.com/current/online/fr-fr/users.htm) et [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/online/fr-fr/users_site_roles.htm).
- Dans le contexte d’authentification, il est important de comprendre que les utilisateurs ne sont pas autorisés à accéder aux sources de données externes via Tableau Cloud du fait qu’ils possèdent un compte. En d’autres termes, dans la configuration par défaut, Tableau Cloud ne joue pas le rôle de proxy pour les sources de données externes. Un accès de ce type nécessite une configuration supplémentaire de la source de données sur Tableau Cloud ou l’authentification au niveau de la source de données lorsqu’un utilisateur se connecte depuis Tableau Desktop.

### Authentification multifacteur et Tableau Cloud

Afin d’anticiper l’augmentation et l’évolution constante des menaces de sécurité susceptibles de paralyser une entreprise, L’authentification MFA est devenue une exigence de Tableau Cloud depuis le 1er février 2022. MFA est un outil efficace pour améliorer la sécurité de connexion et protéger votre entreprise et ses données contre les menaces de sécurité. Pour plus d’informations, consultez la [FAQ sur l’authentification multifacteur Salesforce](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ) dans l’aide de Salesforce.

Pour améliorer la sécurité des comptes, l’authentification multifacteur (MFA) est une méthode d’authentification à utiliser conjointement avec l’une des autres méthodes d’authentification décrites ci-dessus. Vous pouvez procéder de l’une des deux manières suivantes :

- **SSO et MFA (méthode recommandée) :** nous vous recommandons vivement d’activer MFA avec votre fournisseur d’identité SSO (IdP) pour vous conformer aux exigences en matière d’authentification MFA.
- **Tableau avec MFA (méthode alternative) :** si vous ne travaillez pas directement avec un IdP SSO, vous pouvez à la place activer une combinaison 1) d’informations d’identification TableauID, qui sont stockées avec Tableau Cloud, et une méthode de vérification supplémentaire avant que vous-même et vos utilisateurs puissiez accéder au site. Nous recommandons également aux utilisateurs de configurer des codes de récupération comme méthode de vérification de sauvegarde pour les cas d’urgence uniquement. Pour plus d’informations, consultez [Authentification multifacteur et Tableau Cloud](https://help.tableau.com/current/online/fr-fr/to_security_mfa.htm).

### Considérations sur les configurations Google, OIDC, Salesforce ou SAML

Si vous activez l’authentification Google, OIDC, Saleforce ou SAML sur votre site, vous pouvez sélectionner les utilisateurs dont vous souhaitez qu’ils se connectent à l’aide de leurs identifiants externes et ceux qui doivent utiliser leurs identifiants Tableau (ID Tableau). Vous pouvez autoriser Tableau et un ou plusieurs fournisseurs externes configurés pour un site, mais chaque utilisateur doit être configuré de manière à utiliser un type ou l’autre. Vous pouvez configurer les options d’authentification utilisateur sur la page Utilisateurs.

**Important :** outre les exigences d’authentification décrites ci-dessus, nous vous recommandons de dédier un compte d’administrateur de site qui soit toujours configuré pour Tableau avec l’authentification MFA. En cas de problème avec SAML ou l’IdP, un compte Tableau avec MFA dédié garantit que vous avez toujours accès à votre site.

#### Remarques sur la configuration de méthodes d’authentification supplémentaires

Depuis janvier 2025 (Tableau 2024.3), vous pouvez configurer une ou plusieurs méthodes d’authentification pour votre site.

Vous devez donner un nom à chaque configuration d’authentification. Les configurations existantes créées avant janvier 2025 reçoivent automatiquement un nom. Par exemple, si SAML a été configuré pour votre site avant janvier 2025, le nom de la configuration est « SAML initial ». Les noms des configurations existantes ne peuvent pas être modifiés.

Le nombre maximal de configurations associées à un site dépend de la date de création du site et du choix de la configuration (SAML ou OIDC).

- Pour les sites créés avant la mise à niveau de janvier 2025 :
    
    - Si vous avez configuré SAML uniquement ou OIDC uniquement avant la mise à niveau de janvier 2025, vous pouvez créer jusqu’à 19 configurations.
    - Si vous avez configuré SAML puis OIDC ou OIDC puis SAML avant la mise à niveau de janvier 2025, vous pouvez créer jusqu’à 18 configurations.
- Pour les sites créés après la mise à niveau de janvier 2025, vous pouvez créer jusqu’à 20 configurations.

**Remarque :** les configurations peuvent être activées, désactivées et supprimées. Cependant, la configuration SAML associée à SCIM ne peut pas être désactivée ou supprimée tant que la fonctionnalité SCIM n’est pas désactivée. Pour plus d’informations sur SCIM, consultez [SCIM](https://help.tableau.com/current/online/fr-fr/scim_config_online.htm).

## Autoriser l’accès direct depuis des clients connectés Tableau

Par défaut, une fois que tous les utilisateurs ont fourni leurs informations d’identification pour se connecter à un site, ils peuvent par la suite accéder directement au site Tableau Cloud depuis un client Tableau _connecté_. Pour en savoir plus, consultez [Accéder à des sites depuis des clients connectés](https://help.tableau.com/current/online/fr-fr/to_connected_clients.htm).

**Remarque :** en option, vous devrez peut-être ajouter`*.salesforce.com` si l’authentification MFA avec Tableau est activée pour votre site et que votre environnement utilise des proxys empêchant les clients d’accéder aux autres services nécessaires.

## Autres scénarios d’authentification : incorporation et intégration

Vous pouvez ajouter l’analytique directement dans les flux de travail de vos utilisateurs en intégrant et incorporant Tableau dans des portails Web personnalisés, des applications et des produits destinés aux clients. Pour l’intégration d’applications externes avec Tableau Cloud et l’incorporation de contenus Tableau Cloud, certains mécanismes supplémentaires permettent d’authentifier les utilisateurs qui accèdent à Tableau en fonction du flux de travail prévu :

- **Intégration avec les applications connectées à Tableau :**
    
    - **Approbation directe** : les applications connectées à Tableau permettent une expérience d’authentification transparente et sécurisée en facilitant une relation de confiance explicite entre votre site Tableau Cloud et les applications externes dans lesquelles le contenu Tableau est intégré. La relation de confiance offre à vos utilisateurs une expérience d’authentification unique (SSO) sans nécessiter l’intégration à un fournisseur d’identité. L’utilisation d’applications connectées permet également d’autoriser, par programmation, l’accès à l’API REST de Tableau à l’aide de jetons Web JSON (JWT). Pour plus d’informations, consultez [Configurer les applications connectées avec l’approbation directe](https://help.tableau.com/current/online/fr-fr/connected_apps_direct.htm).
    - **Approbation OAuth 2.0** : vous pouvez enregistrer un serveur d’autorisation externe (EAS) avec Tableau Cloud pour établir une relation de confiance entre votre site et EAS en utilisant le protocole de la norme OAuth 2.0. La relation de confiance offre à vos utilisateurs une expérience d’authentification unique (SSO), via votre IdP, pour accéder au contenu Tableau intégré. De plus, l’enregistrement d’un EAS permet d’autoriser, par programmation, l’accès à l’API REST de Tableau à l’aide de jetons Web JSON (JWT). Pour plus d’informations, consultez [Configurer les applications connectées avec la confiance OAuth 2.0](https://help.tableau.com/current/online/fr-fr/connected_apps_eas.htm).
- **Intégration Salesforce** : améliorez votre analyse de données grâce à des modèles de machine learning et à une analyse statistique complète à l’aide d’Einstein Discovery. Pour plus d’informations, consultez [Configurer l’intégration Einstein Discovery](https://help.tableau.com/current/online/fr-fr/config_einstein_extensions.htm).
- **Intégration Slack** : mettez les notifications Tableau à la disposition des utilisateurs Tableau sous licence dans leur espace de travail Slack. Pour plus d’informations, consultez [Intégrer Tableau avec un espace de travail Slack](https://help.tableau.com/current/online/fr-fr/slack_admin.htm).

## Autres articles de cette section