---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd44411020541bc5c6ac398eda172e247cad708609c402c4e7ced7d2c7b3d161
title: Publier une source de données privée avec une connexion en direct
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/to_bridge_livequery.md
canonical_url: https://help.tableau.com/current/online/fr-ca/to_bridge_livequery.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63b9be7cf86a35258d98bd0942905889dbc35e6f91714fa633f19373a7aa7afd
description: Publish a private network data source with a live connection using Bridge.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Publier une source de données privée avec une connexion en direct

Cette rubrique décrit comment un propriétaire de source de données peut publier une source de données qui utilise une connexion en direct à des données de réseau privé. Les sources de données qui se connectent aux données du réseau privé (y compris le nuage privé) s’appuient sur Tableau Bridge. Les tâches décrites dans cette rubrique supposent que Bridge a déjà été installé et est géré par votre administrateur de site.

- Bridge prend en charge l’actualisation des données dans les sources de données intégrées à des classeurs. Pour publier un classeur avec des sources de données intégrées, consultez [Utilisation de sources de données intégrées](https://help.tableau.com/current/online/fr-ca/to_bridge_eds.htm).
- Pour publier une source de données dans le nuage privé utilisant une connexion en direct, consultez [Se connecter aux données d’un nuage privé](https://help.tableau.com/current/online/fr-ca/to_bridge_vpc.htm).
- Pour publier une connexion virtuelle avec une connexion en direct, consultez [Créer une connexion virtuelle](https://help.tableau.com/current/online/fr-ca/dm_vconn_create_conn.htm##select-table-mode-live-or-extract).

## Publier une source de données

La procédure ci-dessous décrit comment publier une source de données qui utilise une connexion en direct. Pour prendre en charge les connexions en direct aux sources de données qui se connectent aux données du réseau privé, Bridge utilise une fonctionnalité appelée requêtes en direct. Pour garder à jour la source de données, Bridge interroge directement la base de données et renvoie les résultats de la requête à utiliser dans la source de données.

1. Dans Tableau Desktop, créez votre source de données.
2. Sélectionnez Serveur > Publier la source de données pour commencer le processus de publication. Si vous n’êtes pas déjà connecté à Tableau Cloud, vous serez invité à le faire.
3. Dans la boîte de dialogue Publier la source de données sur Tableau Cloud, configurez les diverses options de votre source de données, et veillez à effectuer les opérations suivantes :
    
    - Sous Authentification, cliquez sur Modifier et sélectionnez Mot de passe intégré ou Compte Exécuter en tant que serveur en fonction de l’option que vous voyez.
    - Selon les données auxquelles la source de données est connectée ou la façon dont vous avez configuré la source de données, la boîte de dialogue de publication de connexion en direct peut s’afficher par défaut ou vous donner la possibilité de publier une connexion en direct ou un extrait. Si vous avez le choix entre plusieurs options, sélectionnez Conserver une connexion en direct.
4. Cliquez sur le bouton Publier. Une fenêtre de navigateur s’ouvre alors dans Tableau Cloud.
5. Dans la boîte de dialogue Publication terminée, cliquez sur le bouton Terminé.