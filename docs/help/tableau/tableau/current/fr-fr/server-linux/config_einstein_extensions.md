---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae24f2e41d9ee0b285dd336b6ce285676777166b423b66ebd3eee82da60d4a32
title: Configurer l’intégration Einstein Discovery
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/config_einstein_extensions.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/config_einstein_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 440f2727669f80aa3018b12fff77825c3afe7e787732c77cc116da723d0e120c
description: Configure Einstein Discovery integration for dashboards, analytics, and Prep flows in Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Configurer l’intégration Einstein Discovery

Depuis la version 2021.1.0, Tableau Server prend en charge l’intégration avec Einstein Discovery, rendant ainsi les prédictions Einstein Discovery accessibles aux auteurs et aux observateurs de classeurs et de tableaux de bord. Depuis la version 2021.2.0, les prédictions Einstein Discovery sont également désormais disponibles lors de la création de flux sur le Web.

Einstein Discovery dans Tableau est optimisé par [salesforce.com](http://salesforce.com/). Consultez les conditions applicables dans votre contrat avec [salesforce.com](http://salesforce.com/).

Pour intégrer Einstein Discovery à Tableau Server, vous devez suivre plusieurs étapes de configuration, certaines dans Tableau Server, et d’autres dans l’org Salesforce exécutant Einstein Discovery. Cette vue d’ensemble décrit ces étapes à la fois pour les extensions de tableau de bord, les extensions analytiques et les extensions Tableau Prep. Elle fournit des liens vers des rubriques spécifiques incluant les étapes de configuration du serveur.

Pour plus de détails sur l’utilisation des prédictions Einstein Discovery dans Tableau, y compris les exigences en matière de licences et d’autorisations, consultez [Intégrer les prédictions Einstein Discovery dans Tableau](https://help.tableau.com/current/pro/desktop/fr-fr/einstein_discovery_predictions.htm) dans l’aide de Tableau Desktop et de la création Web. Pour plus d’informations sur l’ajout de prédictions dans les flux, consultez [Ajouter des prédictions Einstein Discovery à votre flux](https://help.tableau.com/current/prep/fr-fr/prep_predictions.htm) .

## Extensions de tableau de bord Einstein Discovery

L’extension de tableau de bord Einstein Discovery permet aux auteurs de classeurs de réaliser des prédictions en temps réel dans Tableau. Cette extension fournit des prédictions de manière interactive, à la demande, à l’aide de données source dans un classeur Tableau et d’un modèle optimisé par Einstein Discovery et déployé dans Salesforce.

Pour configurer Tableau Server pour l’extension de tableau de bord Einstein Discovery, procédez comme suit :

1. Dans Tableau Server :
    1. Activez les jetons OAuth enregistrés pour les connexions de données et les extensions dans Tableau Server. [Autoriser les jetons d’accès enregistrés](https://help.tableau.com/current/server-linux/fr-fr/allow_saved_tokens.htm)
    2. Activez les extensions de tableau de bord pour le serveur. Consultez [Gérer les extensions de tableau de bord et de visualisation dans Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/dashboard_extensions_server.htm)
2. Dans Salesforce, dans l’entreprise exécutant Einstein Discovery :
    1. [Configurer CORS dans Salesforce.com pour l’intégration d’Einstein Discover dans Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/config_cors_sfdc.htm).
    2. Dans Salesforce, dans l’organisation exécutant Tableau CRM, créez une application connectée. Consultez [Étape 1 : Configurer l’intégration d’applications dans Salesforce](https://help.tableau.com/current/server-linux/fr-fr/config_oauth_sfdc.htm#createSF-connectedApp).
3. Dans Tableau Server, configurez le serveur pour les informations d’identification SF OAuth enregistrées à l’aide d’informations provenant de l’application connectée. [Étape 2 : Configurer Tableau Server pour Salesforce.com OAuth](https://help.tableau.com/current/server-linux/fr-fr/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Extensions analytiques Einstein Discovery

L’extension analytique Einstein Discovery permet à vos utilisateurs d’intégrer des prédictions directement dans les champs calculés Tableau. Un script de calcul de table demande des prédictions à partir d’un modèle déployé dans Salesforce en transmettant son ID de prédiction associé et les données d’entrée requises par le modèle. Utilisez le Gestionnaire de modèles dans Salesforce pour générer automatiquement un script de calcul de table Tableau, puis collez ce script dans un champ calculé pour l’utiliser dans un classeur Tableau.

Pour configurer Tableau Server pour l’une des extensions de tableau de bord Einstein Discovery, procédez comme suit :

1. Dans Tableau Server :
    1. Activez les jetons OAuth enregistrés pour les connexions de données et les extensions dans Tableau Server. [Autoriser les jetons d’accès enregistrés](https://help.tableau.com/current/server-linux/fr-fr/allow_saved_tokens.htm)
    2. Activez les extensions d’analyse pour le serveur et configurez un type de connexion. Consultez : [Configurer les connexions avec les extensions analytiques](https://help.tableau.com/current/server-linux/fr-fr/config_r_tabpy.htm)
2. Dans Salesforce, dans l’organisation exécutant Einstein Discovery, créez une application connectée. Consultez [Étape 1 : Configurer l’intégration d’applications dans Salesforce](https://help.tableau.com/current/server-linux/fr-fr/config_oauth_sfdc.htm#createSF-connectedApp).
3. Dans Tableau Server, configurez le serveur pour les informations d’identification SF OAuth enregistrées à l’aide d’informations provenant de l’application connectée. [Étape 2 : Configurer Tableau Server pour Salesforce.com OAuth](https://help.tableau.com/current/server-linux/fr-fr/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Extensions Einstein Discovery Tableau Prep

_Pris en charge dans Tableau Server et Tableau Cloud à partir de la version 2021.2.0_

L’extension Einstein Discovery Tableau Prep permet aux utilisateurs d’intégrer les prédictions Einstein directement dans leurs flux lors de la création de flux sur le Web.

Si vous souhaitez configurer Tableau Server ou Tableau Cloud pour l’extension Einstein Discovery Tableau Prep, procédez comme suit :

1. Dans Tableau Server :
    1. Activez les jetons OAuth enregistrés pour les connexions de données et les extensions dans Tableau Server. Consultez [Autoriser les jetons d’accès enregistrés](https://help.tableau.com/current/server-linux/fr-fr/allow_saved_tokens.htm)
    2. Activez les extensions de tableau de bord pour le serveur. Consultez [Activer les extensions Tableau Prep](https://help.tableau.com/current/server-linux/fr-fr/web_author_flows.htm#prep_extensions) .
2. Dans Salesforce, dans l’organisation exécutant Einstein Discovery, créez une application connectée. Consultez [Étape 1 : Configurer l’intégration d’applications dans Salesforce](https://help.tableau.com/current/server-linux/fr-fr/config_oauth_sfdc.htm#createSF-connectedApp).
3. Dans Tableau Server, configurez le serveur pour les informations d’identification SF OAuth enregistrées à l’aide d’informations provenant de l’application connectée. [Étape 2 : Configurer Tableau Server pour Salesforce.com OAuth](https://help.tableau.com/current/server-linux/fr-fr/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Autres articles de cette section