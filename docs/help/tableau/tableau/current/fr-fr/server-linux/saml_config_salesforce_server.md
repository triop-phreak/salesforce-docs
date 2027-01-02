---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4cafdb217bd57536fcf4dee808986a9c191ece875b38c49eec52c13367f3afb5
title: Configurer SAML avec l’IdP Salesforce sur Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/saml_config_salesforce_server.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/saml_config_salesforce_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40d756d0ce03ce85ab1f09dfb4bea2fdaf9995661bf23ac1e7aa69ca898856d3
description: Configure Salesforce as a SAML identity provider on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Configurer SAML avec l’IdP Salesforce sur Tableau Server

Cette rubrique précise les étapes de la feuille de route pour la configuration de SAML sur Tableau Server avec l’IdP Salesforce.

Cette rubrique explique également comment activer Lightning Web Component (LWC). LWC permet aux administrateurs Salesforce d’intégrer une visualisation Tableau dans une page Lightning. Lorsque l’authentification SSO est configurée pour Tableau Viz LWC sur Tableau Server, l’expérience utilisateur est transparente : une fois que l’utilisateur s’est connecté à Salesforce, les vues Tableau intégrées fonctionnent sans authentification supplémentaire sur Tableau Server.

## Activer Salesforce en tant que fournisseur d’identité SAML

Si vous n’avez pas encore configuré Salesforce en tant qu’IdP, suivez la procédure [Activer Salesforce en tant que fournisseur d’identité SAML](https://help.salesforce.com/articleView?id=sf.identity_provider_enable.htm&type=5) sur le site d’aide de Salesforce.

Au cours du processus d’activation de Salesforce en tant qu’IdP SAML, vous spécifierez un certificat ou Salesforce générera un certificat auto-signé à utiliser avec SAML. Téléchargez ce certificat (fichier .crt) et le fichier de métadonnées du fournisseur associé (.xml). Vous aurez besoin de ces ressources pour l’étape suivante.

## Configurer SAML sur Tableau Server

À l’aide des fichiers de certificat et de métadonnées que vous avez téléchargés à l’étape précédente, suivez la procédure dans [Configurer SAML à l’échelle du serveur](https://help.tableau.com/current/server-linux/fr-fr/config_saml.htm).

Dans le cadre du processus de configuration, vous allez générer un ID d’entité et une URL de connexion SAML pour Tableau Server. Vous aurez besoin de ces ressources pour l’étape suivante.

(Facultatif) Après avoir configuré SAML à l’échelle du serveur, vous pouvez configurer SAML spécifique au site sur Tableau Server. Consultez [Configurer le protocole SAML spécifique à un site](https://help.tableau.com/current/server-linux/fr-fr/saml_site_specific.htm).

## Ajouter Tableau Server en tant qu’application de client externe ou application connectée dans Salesforce

Pour activer l’intégration de Tableau avec Salesforce, vous devez d’abord activer l’intégration d’applications dans Salesforce. Nous vous recommandons vivement d’utiliser des applications clientes externes. Le cas échéant, vous pouvez utiliser les applications connectées à Salesforce.

### Application cliente externe (recommandé)

Suivez la procédure décrite dans la rubrique [Intégration d’un fournisseur de services d’authentification unique SAML en tant qu’application cliente externe](https://help.salesforce.com/s/articleView?id=xcloud.meta_external_client_app_saml.htm&type=5) dans l’aide de Salesforce.

### Application connectée (obsolète)

> [!WARNING]
> 
> **Important :** À compter de la version Printemps 2026 de Salesforce, la création d’applications connectées est restreinte. Vous pouvez continuer à utiliser les applications connectées existantes pendant et après la version Printemps 2026, mais il est vivement recommandé d’utiliser des applications clientes externes. Pour plus d’informations, consultez les sections suivantes de l’aide de Salesforce : [De nouvelles applications connectées ne peuvent plus être créées dans la version Printemps 26](https://help.salesforce.com/s/articleView?id=005228017&type=1), [Création d’une application cliente externe](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) et [Migration d’application connectée vers application cliente externe](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5).

Suivez la procédure décrite dans la rubrique [Intégration de fournisseurs de services en tant qu’applications connectées avec SAML 2.0](https://help.salesforce.com/articleView?id=sf.connected_app_create_saml_sso.htm&type=5) dans l’aide de Salesforce.

Dans ce processus, vous allez créer une nouvelle application connectée (Tableau Server). Quelques détails importants suivent :

- Sélectionnez « Activer SAML »
- Saisissez l’ID d’entité et l’URL de connexion que vous avez générée lors de la configuration de Tableau dans la section précédente. Par défaut, l’URL de connexion est `https://<tableauserver>/wg/saml/SSO/index.html`.
- Pour le certificat IdP, veillez à sélectionner le même certificat que celui que vous avez spécifié ou généré lorsque vous avez activé Salesforce en tant que fournisseur SAML.
- Pour permettre aux utilisateurs de se connecter à Tableau Server depuis votre organisation, gérez l’accès à votre application connectée en attribuant les profils ou ensembles d’autorisations appropriés.

## Activer Lightning Web Component

Pour activer LWC pour SAML SSO sur Tableau Server, vous devez activer l’authentification dans une trame. Avant d’activer LWC, effectuez une mise à niveau vers la version de maintenance la plus récente de Tableau Server. Deux détails de version supplémentaires sont importants :

- Si vous n’exécutez pas la version de maintenance la plus récente et que vos utilisateurs exécutent des navigateurs Chrome pour accéder à Salesforce Lightning, consultez l’article de la base de connaissances de Tableau, [Le chargement des vues intégrées échoue après la mise à jour à Chrome 80](https://kb.tableau.com/articles/issue/embedded-views-fail-to-load-after-updating-to-chrome-80?lang=fr-fr).
- Si vous utilisez LWC avec SAML spécifique au site sur Tableau Server, vous devez alors exécuter Tableau Server 2020.4 ou une version ultérieure.

Après avoir configuré SAML sur Tableau Server, exécutez les commandes TSM suivantes pour activer l’authentification dans une trame :

`tsm configuration set -k wgserver.saml.iframed_idp.enabled -v true`

`tsm pending-changes apply`

## Intégrer des vues Tableau dans Salesforce

Après avoir configuré Tableau Server pour l’authentification unique, vous pouvez installer LWC dans votre organisation Salesforce et intégrer les vues Tableau. Consultez [Intégrer des vues Tableau dans Salesforce](https://help.tableau.com/current/pro/desktop/fr-fr/embed_ex_lwc.htm).