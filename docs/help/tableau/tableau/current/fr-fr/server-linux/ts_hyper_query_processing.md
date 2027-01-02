---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc5a4981cf13a93e3c103ae0eaf6b29e5879be34ad0e6c41a9278ec95e3ce949
title: Traitement des requêtes Hyper (bêta)
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ts_hyper_query_processing.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ts_hyper_query_processing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ad718ba1f669809963cf885cc55bcebc2f1f0a2edf907298ae916dfe32d9649b
description: Understand and enable Hyper Query Processing (Beta) for the CDP connector.
---
[Passer au contenu principal](#main-content)

# Traitement des requêtes Hyper (bêta)

**Remarque :** étant donné que Hyper Query Processing (traitement des requêtes Hyper) est une version bêta, le nom peut changer avant la version générale.

Le connecteur Customer Data Platform (CDP) est désormais alimenté par le moteur Hyper Query Processing. Il prend en charge l’analytique interactive avec un traitement rapide des requêtes de données et simplifie l’expérience de connexion aux données pour une exploration plus rapide des données. Le moteur Hyper Query Processing accélère le temps de requête lors de l’interrogation des données de la plate-forme de données client à partir de Tableau avec des connexions en direct et des extraits de données Tableau.

> [!IMPORTANT]
> 
> **Fonctionnalité bêta :** la fonctionnalité bêta Hyper Query Processing offre des fonctionnalités supplémentaires sans frais. Vous pouvez choisir d’essayer ce service à votre seule discrétion. Toute utilisation du service bêta est soumise aux conditions applicables des services bêta stipulées dans les [Contrats et conditions générales](https://www.salesforce.com/company/legal/agreements/).

## Activer Hyper Query Processing dansTableau Server

Effectuez les étapes suivantes pour activer Hyper Query Processing.

1\. Connectez-vous à Salesforce CDP.

2\. Suivez les instructions à l’écran pour installer le pilote hyper jdbc.

`-Salesforce-cdp-hyper-beta-1.15.0.jar` ou téléchargez le fichier .jar depuis [cet emplacement](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases).

3\. Déplacez le fichier téléchargé vers l’un des chemins de répertoire suivants en fonction de votre système.

Windows - `C:\Program Files\Tableau\Drivers`

macOS - `/Users/[user]/Library/Tableau/Drivers`

4\. Après avoir déplacé le pilote vers le chemin correct, reconnectez-vous. Votre connecteur Customer Data Platform est prêt à être utilisé dans Tableau Server.

**Remarque :** la prise en charge de Hyper Query Processing est une version bêta. Il est disponible pour Tableau Server. Tableau Desktop et Tableau Online seront pris en charge à partir de décembre 2022. Ces dates sont sujettes à modification.

### Consultez également

- Aide de Tableau : [Connecter Tableau Server à Customer Data Platform](https://help.tableau.com/current/server-linux/fr-fr/config_oauth_sfdc_cdp.htm)
- Aide de Salesforce : [Configurer Tableau dans Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=7)
- Aide de Salesforce : [Activer Customer Data Platform dans Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5)
- Aide de Salesforce : [Utilisation des données de Customer Data Platform dans Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5)