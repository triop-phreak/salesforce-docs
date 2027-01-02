---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2cb2689a9a93fa4e85232d2b746081046305ffed7c57d36aedf531b6501a7407
title: Arrêter d’actualiser les données par l’intermédiaire de Bridge
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/to_sync_signout_unlink.md
canonical_url: https://help.tableau.com/current/online/fr-ca/to_sync_signout_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 421f67d176e51ffa20102c5e33ee084ac0832d1f3a98003f849b309366dc84df
description: Stop keeping data fresh through Tableau Bridge.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Arrêter d’actualiser les données par l’intermédiaire de Bridge

Vous pouvez arrêter d’actualiser les données par l’intermédiaire de Tableau Bridge lors de l’exécution des programmations Bridge.

si vous cesser d’utiliser Bridge, les vues qui dépendent des sources de données reposant sur Bridge n’affichent plus de données et produisent des pages vides à la place.

Les anciennes programmations Bridge ne prennent pas en charge les actualisations pour les connexions virtuelles.

## Modifier le type de connexion d’une actualisation pour utiliser Tableau Cloud

Par défaut, Tableau Cloud utilise Bridge lorsqu’une source de données publiée possède plusieurs connexions de données. Les types de connexion de données multiples sont des sources de données qui ont au moins une connexion au nuage public et une connexion sur site. Vous pouvez modifier le type de connexion des actualisations d’extraits pour les programmations d’actualisation Bridge afin d’utiliser Tableau Cloud au lieu de Bridge.

Pour modifier le type de connexion :

1. Dans l’onglet Connexions de la source de données, cliquez sur Modifier une connexion.
    
    ![Une source de données nommée Indicateurs Mondiaux apparaît dans la liste des connexions de données.](/tableau/current/fr-ca/online/fr-ca/Img/bridge_network_edit.png)
2. Pour arrêter d’utiliser Bridge comme type de connexion réseau, choisissez **Tableau Cloud**. Pour utiliser Bridge comme type de connexion, choisissez **Réseau privé**.
    
    **Remarque** : vous devez modifier toutes les connexions de données associées à la source de données pour qu’elles aient le même type de connexion.
    
    ![La boîte de dialogue Modifier une connexion de données vous permet de modifier une connexion de données et de choisir entre Tableau Cloud ou un réseau privé.](/tableau/current/fr-ca/online/fr-ca/Img/bridge_network_edit_private.png)

## Autres articles de cette section