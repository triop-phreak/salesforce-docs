---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2eb273737310c6dcb769783e925f6c8e1d7a955f373047bd3ff1783351659e4f
title: Hyper Query Processing (bêta)
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/ts_hyper_query_processing.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/ts_hyper_query_processing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 55553a19df2ed68e7b0f8d2ad1f1469b97924a4e5a30cac874f0c8877f3b54d0
description: Understand and enable Hyper Query Processing (Beta) for the CDP connector.
---
[Passer au contenu principal](#main-content)

# Hyper Query Processing (bêta)

**Remarque :** Hyper Query Processing étant une version bêta, le nom peut changer avant le lancement général.

Le connecteur de la plate-forme de données client (CDP) est désormais optimisé par le moteur de traitement des requêtes Hyper. Il prend en charge l’analytique interactive avec un traitement rapide des requêtes de données et simplifie l’expérience de connexion aux données pour accélérer la vitesse d’exploration des données. Le moteur de traitement des requêtes Hyper accélère le délai d’interrogation lors de l’interrogation des données de la plate-forme de données client à partir de Tableau avec des connexions en direct et des extraits de données Tableau.

> [!IMPORTANT]
> 
> **Fonctionnalité bêta :** la version bêta d’Hyper Query Processing offre des fonctionnalités supplémentaires gratuites. Vous pouvez choisir d’essayer ce service à votre seule discrétion. Toute utilisation du service bêta est soumise aux conditions applicables aux services bêta, qui figurent dans la section [Accords et conditions](https://www.salesforce.com/company/legal/agreements/).

## Activer Hyper Query Processing dans Tableau Server

Effectuez les étapes suivantes pour activer Hyper Query Processing.

1\. Se connecter à Salesforce CDP.

2\. Suivez les instructions à l’écran pour installer le pilote hyper jdbc.

`-Salesforce-cdp-hyper-beta-1.15.0.jar` ou téléchargez le fichier .jar disponible [ici](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases).

3\. Déplacez le fichier téléchargé vers l’un des chemins de répertoire suivants en fonction de votre système.

Windows - `C:\Program Files\Tableau\Drivers`

macOS - `/Users/[user]/Library/Tableau/Drivers`

4\. Après avoir déplacé le pilote vers le chemin approprié, reconnectez-vous. Vous pouvez maintenant utiliser le connecteur de votre plate-forme de données client dans Tableau Server.

**Remarque :** Hyper Query Processing est pris en charge dans sa version bêta. Il est disponible pour Tableau Server. Tableau Desktop et Tableau Online seront pris en charge à partir de décembre 2022. Ces dates sont sujettes à modification.

### Voir également

- Aide Tableau : [Connecter Tableau Server à Customer Data Platform (plate-forme de données client)](https://help.tableau.com/current/server-linux/fr-ca/config_oauth_sfdc_cdp.htm)
- Aide de Salesforce : [Configurer Tableau dans Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=fr_ca)
- Aide de Salesforce : [Activer Customer Data Platform dans Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=fr_ca)
- Aide de Salesforce : [Utiliser les données de Customer Data Platform dans Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=fr_ca)