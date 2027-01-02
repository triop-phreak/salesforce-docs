---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f920ae61af3d205fecd6612e4ce9ddb901569ee5be8ccdb45f68676431fce7b0
title: SAML
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/saml.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5228894d89557d0f5df1cd972d8f73351ce1d09ffb6d5ca51b353f8f386f6525
description: Configure Tableau Cloud to use an external identity provider over SAML 2.0.
---
[Passer au contenu principal](#main-content)

# SAML

SAML (Security Assertion Markup Language) est une norme XML qui permet aux domaines Web sécurisés d’échanger des données sur l'authentification et les autorisations des utilisateurs. Vous pouvez configurer Tableau Server de manière à ce qu’il utilise un fournisseur d’identité (IdP) externe pour l’authentification des utilisateurs sur SAML 2.0. Aucune information d’identification utilisateur n’est enregistrée avec Tableau, et SAML vous permet d’ajouter Tableau à l’environnement d’authentification SSO de votre organisation.

Vous pouvez utiliser SAML sur l’ensemble du serveur ou vous pouvez configurer chaque site. Voici un aperçu de ces options :

- **Authentification SAML sur l’ensemble du serveur**. Une seule application de fournisseur d’identités SAML gère l’authentification pour tous les utilisateurs Tableau Server. Utilisez cette option si votre serveur ne dispose que du site par défaut, car il est inutile de configurer SAML spécifique au site dans ce cas. Vous pouvez également utiliser SAML à l’échelle du serveur dans des environnements multisite, mais les utilisateurs sont limités à un seul IdP pour tous les sites.
- **Authentification locale à l’échelle du serveur et authentification SAML spécifique à un site**. Dans un environnement à plusieurs sites, les utilisateurs dont l’authentification SAML n’est pas activée au niveau du site peuvent se connecter avec l’authentification locale.
- **Authentification SAML à l’échelle du serveur et authentification SAML spécifique à un site**. Dans un environnement à plusieurs sites, tous les utilisateurs peuvent s’authentifier via un IdP SAML configuré au niveau du site, et vous spécifiez un IdP SAML par défaut sur l’ensemble du site pour tous les utilisateurs qui appartiennent à plusieurs sites.

Si vous souhaitez utiliser SAML spécifique à un site, vous devez configurer SAML à l’échelle du serveur avant de pouvoir configurer des sites individuels. L’authentification SAML côté serveur n’a pas besoin d’être activée pour que SAML spécifique au site fonctionne, mais elle doit être configurée.

L’authentification des utilisateurs via SAML ne s’applique pas aux autorisations pour le contenu Tableau Server, comme les sources de données et les classeurs. Elle ne contrôle pas non plus l’accès aux données sous-jacentes auxquelles les classeurs et les sources de données se connectent.

**Remarques :**

- Tableau Server prend en charge à la fois l’authentification SAML initiée par le fournisseur de services et celle initiée par l’IdP dans les navigateurs et l’application Tableau Mobile. Les connexions SAML de Tableau Desktop doivent être initiées par un fournisseur de services.
- Les pools d’identités, qui sont un outil conçu pour compléter et prendre en charge les options supplémentaires de provisionnement et d’authentification des utilisateurs dont vous pourriez avoir besoin dans votre organisation, prennent uniquement en charge l’authentification OpenID Connect (OIDC). Pour plus d’informations, voir [Provisionner et authentifier les utilisateurs à l’aide de pools d’identités](https://help.tableau.com/current/server-linux/fr-fr/identity_pools.htm).

## Présentation de l’authentification

L’image qui suit présente les étapes de l’authentification d’un utilisateur avec ouverture de session unique dans le cadre d’un processus standard initié par le fournisseur de services :

![Authentification unique à l’aide de l’authentification SAML](/tableau/current/fr-fr/server-linux/fr-fr/Img/saml_about.png)

1. L’utilisateur accède à la page de connexion Tableau Server ou clique sur l’URL d’un classeur publié.
2. Tableau démarre le processus d’authentification en redirigeant le client vers l’IdP configuré.
3. L’IdP demande le nom d’utilisateur et le mot de passe de l’utilisateur. Une fois que l’utilisateur a soumis des informations d’identification valides, l’IdP authentifie l’utilisateur.
4. L’IdP renvoie l’authentification réussie sous la forme d’une réponse SAML au client. Le client transmet la réponse SAML à Tableau Server.
5. Tableau Server vérifie que le nom d’utilisateur dans la réponse SAML correspond à un utilisateur sous licence enregistré dans le référentiel Tableau Server. Si une correspondance est vérifiée, Tableau Serverrépond au client avec le contenu attendu.

## Autres articles de cette section