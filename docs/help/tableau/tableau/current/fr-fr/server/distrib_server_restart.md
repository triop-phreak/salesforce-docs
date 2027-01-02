---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4ba8f1bf37f4e5643ac82d41aa11a5b3c5d7f89fe07ac5c0bb80ae51b433b6a
title: Redémarrer une installation distribuée d’ordinateurs Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/distrib_server_restart.md
canonical_url: https://help.tableau.com/current/server/fr-fr/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45e971d111ab6dc51712e3a7d628dd230ce14117bb5a0e798aae79e299bd32b3
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[Passer au contenu principal](#main-content)

# Redémarrer une installation distribuée d’ordinateurs Tableau Server

Le redémarrage des ordinateurs exécutant une installation distribuée de Tableau Server nécessite que vous suiviez quelques étapes spécifiques.

Suivez ces étapes pour redémarrer des ordinateurs avec une installation distribuée de Tableau Server :

1. Arrêtez Tableau Server. Pour ce faire :
    
    1. Sur le nœud initial, ouvrez une invite de commande en tant qu’administrateur.
    2. Exécutez cette commande tsm :
        
        tsm stop
    3. Attendez l’arrêt de Tableau Server.
2. Redémarrez les ordinateurs nœuds supplémentaires. Il s’agit de tous les autres ordinateurs, _à l’exception_ de celui exécutant le Contrôleur TSM.
3. Attendez que chacun des ordinateurs de nœuds supplémentaires ait complètement redémarré, y compris les processus Tableau Services Manager (TSM) qui y sont installés.
4. Redémarrez l’ordinateur du nœud initial (l’ordinateur exécutant le Contrôleur TSM). Une fois qu’il a complètement redémarré et que Tableau Server est en cours d’exécution, les connexions à chaque nœud supplémentaire doivent être restaurées.