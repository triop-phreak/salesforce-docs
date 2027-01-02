---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 884deb41df1e007e2c0a6bc56e4a68557e811da36a53b0a201a49d99a0696f8e
title: SAML
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/saml.md
canonical_url: https://help.tableau.com/current/online/fr-ca/saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d8d9d0b4bd27ad976a4df4f2a7d30a3a7fec74869db8b766d3817b1ca06c34e
description: Configure Tableau Cloud to use an external identity provider over SAML 2.0.
---
[Passer au contenu principal](#main-content)

# SAML

SAML (Security Assertion Markup Language) est une norme XML permettant aux domaines Web sécurisés d’échanger des données d’authentification et d’autorisation des utilisateurs. Vous pouvez configurer Tableau Cloud ou Tableau Cloud Manager (TCM) afin qu’il recourt à un fournisseur d’identité externe pour l’authentification des utilisateurs au moyen de SAML 2.0. Aucune information d’identification de l’utilisateur n’est enregistrée avec Tableau, et SAML vous permet d’ajouter Tableau à l’environnement d’authentification unique de votre organisation.

L’authentification des utilisateurs via SAML ne s’applique pas aux autorisations pour le contenu Tableau Cloud, comme les sources de données et les classeurs. Elle ne contrôle pas non plus l’accès aux données sous-jacentes auxquelles les classeurs et les sources de données se connectent.

**Remarque :** Tableau Cloud prend en charge à la fois l’authentification SAML délivrée par le fournisseur de services et celle initiée par le fournisseur d’identités dans les navigateurs et l’application Tableau Mobile. Les connexions SAML de Tableau Desktop doivent être initiées par un fournisseur de services.

## Présentation de l’authentification

L’image qui suit présente les étapes de l’authentification d’un utilisateur avec ouverture de session unique dans le cadre d’un processus standard initié par le fournisseur de services :

![](/tableau/current/fr-ca/online/fr-ca/Img/saml_about_cloud.png)

1. L’utilisateur accède à la page de connexion de Tableau Cloud ou de TCM, ou clique sur une URL de classeur publié.
2. Tableau démarre le processus d’authentification en redirigeant l’utilisateur vers le fournisseur d’identité configuré.
3. L’IdP demande le nom d’utilisateur et le mot de passe de l’utilisateur. Une fois que l’utilisateur a soumis des informations d’identification valides, l’IdP authentifie l’utilisateur.
4. L’IdP renvoie l’authentification réussie sous la forme d’une réponse SAML au client. Le client transmet la réponse SAML à Tableau Cloud ou à Tableau Cloud Manager (TCM).
5. Tableau Cloud ou TCM vérifie que le nom d’utilisateur dans la réponse SAML correspond à un utilisateur sous licence enregistré dans le référentiel Tableau Cloud . Si une correspondance est vérifiée, Tableau Cloud ou TCM répond au client avec le contenu demandé ou l’information demandée.

## Autres articles de cette section