---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7941f1a1e6fc8a5ff478eb73a67ef954517beeee9f7ba2cf5661551573a7d67d
title: Arrêter d’actualiser les données via Bridge
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_sync_signout_unlink.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_sync_signout_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a57c4786268d4139d95d63bf0d15af2029a4dfb907c7956549530f0444d42a9
description: Stop keeping data fresh through Tableau Bridge.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Arrêter d’actualiser les données via Bridge

Vous pouvez arrêter d’actualiser les données via Tableau Bridge lors de l’exécution de programmations Bridge.

Si vous cessez d’utiliser Bridge, les vues qui dépendent des sources de données reposant sur Bridge n’affichent plus de données et produisent des pages vides à la place.

Les anciennes programmations Bridge ne prennent pas en charge les actualisations pour les connexions virtuelles.

## Modifier le type de connexion d’une actualisation de manière à utiliser Tableau Cloud

Par défaut, Tableau Cloud utilise Bridge lorsqu’une source de données publiée possède plusieurs connexions de données. Les types de connexion de données multiples sont des sources de données qui ont au moins une connexion au cloud public et une connexion sur site. Vous pouvez modifier le type de connexion des actualisations d’extraits pour les programmations d’actualisation Bridge de manière à utiliser Tableau Cloud au lieu de Bridge.

Pour modifier le type de connexion :

1. Dans l’onglet Connexions de la source de données, cliquez sur Modifier la connexion.
    
    ![Une source de données nommée Indicateurs Mondiaux apparaît dans la liste des connexions de données.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_network_edit.png)
2. Pour arrêter d’utiliser Bridge comme type de connexion réseau, choisissez **Tableau Cloud**. Pour utiliser Bridge comme type de connexion, choisissez **Réseau privé**.
    
    **Remarque** : vous devez modifier toutes les connexions de données associées à la source de données sur le même type de connexion.
    
    ![La boîte de dialogue Modifier la connexion de données vous permet de modifier une connexion de données et de choisir entre Tableau Cloud ou un réseau privé.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_network_edit_private.png)

## Autres articles de cette section