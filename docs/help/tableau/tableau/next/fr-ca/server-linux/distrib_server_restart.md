---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03cfa4faf923df5423adaf66b3a9ec93ef2575ec91c53477e048c611bd8e97a8
title: Redémarrer une installation distribuée d’ordinateurs Tableau Server
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/distrib_server_restart.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1293b6df8b8c52829fc7e23166886012f1372d40f95db1cfe3bba30711a39352
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[Passer au contenu principal](#main-content)

# Redémarrer une installation distribuée d’ordinateurs Tableau Server

Le redémarrage des ordinateurs exécutant une installation distribuée de Tableau Server nécessite que vous suiviez quelques étapes spécifiques.

Suivez ces étapes pour redémarrer une installation distribuée de Tableau Server :

1. Arrêtez Tableau Server. Pour ce faire :
    
    1. Sur le nœud initial, ouvrez une session de terminal.
    2. Exécutez cette commande tsm :
        
        tsm stop
    3. Attendez l’arrêt de Tableau Server.
2. Redémarrez les ordinateurs nœuds supplémentaires. Il s’agit de tous les autres ordinateurs, _à l’exception_ de celui exécutant TSM Controller.
3. Attendez que chaque ordinateur de nœud supplémentaire ait complètement redémarré, y compris les processus Tableau Services Manager (TSM) qui y sont installés.
4. Redémarrez l’ordinateur de nœud initial (l’ordinateur exécutant TSM Controller). Une fois qu’il a complètement redémarré et que Tableau Server est en cours d’exécution, les connexions à chaque nœud supplémentaire doivent être restaurées.