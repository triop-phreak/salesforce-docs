---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d70bd85868c654cd00a620e2bea1d048254ba0c2abed55e7a6154ac2693fa696
title: Redémarrer une installation distribuée d’ordinateurs Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/distrib_server_restart.md
canonical_url: https://help.tableau.com/current/server/fr-ca/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fdb2f632978a2180c0aa6f03defc19125d0822d5b4307c7e35da8352589c5959
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[Passer au contenu principal](#main-content)

# Redémarrer une installation distribuée d’ordinateurs Tableau Server

Le redémarrage des ordinateurs exécutant une installation distribuée de Tableau Server nécessite que vous suiviez quelques étapes spécifiques.

Suivez ces étapes pour redémarrer une installation distribuée de Tableau Server :

1. Arrêtez Tableau Server. Pour ce faire :
    
    1. Sur le nœud initial, ouvrez une invite de commande en tant qu’administrateur.
    2. Exécutez cette commande tsm :
        
        tsm stop
    3. Attendez l’arrêt de Tableau Server.
2. Redémarrez les ordinateurs nœuds supplémentaires. Il s’agit de tous les autres ordinateurs, _à l’exception_ de celui exécutant TSM Controller.
3. Attendez que chaque ordinateur de nœud supplémentaire ait complètement redémarré, y compris les processus Tableau Services Manager (TSM) qui y sont installés.
4. Redémarrez l’ordinateur de nœud initial (l’ordinateur exécutant TSM Controller). Une fois qu’il a complètement redémarré et que Tableau Server est en cours d’exécution, les connexions à chaque nœud supplémentaire doivent être restaurées.