---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1de607448a03dd5c7de59383583f5f52f6e71a9a8ac431e77008a00a62ed51ea
title: Gérer un processus du serveur sans licence
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/trouble_svc_unlicensed.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/trouble_svc_unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 44eb2d83065568edd10c6707107128d0935660a2995f4633a4635b38db270dea
description: Handle an unlicensed server process on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Gérer un processus du serveur sans licence

La page Statut de Tableau Server comporte plusieurs indicateurs d’état qui vous permettent de comprendre l’état des processus de Tableau Server. Une zone en orange, « sans licence », indique que l’un des processus du serveur ne peut pas récupérer les données de licence Tableau Server.

Dans l’image ci-dessous, l’un des processus VizQL est sans licence :

![Une table qui montre l’état actuel des processus Tableau Server.](/tableau/current/fr-ca/server-linux/fr-ca/Img/server_status_orange.png)

Plusieurs raisons peuvent expliquer le fait que le processus ne parvient pas à accéder aux données de licence. Il peut, par exemple, s’agir de problèmes réseau qui empêchent un processus s’exécutant sur un nœud supplémentaire de communiquer avec le service de licence sur le nœud initial. Ou bien, le processus sans licence envoie plus de demandes qu’il ne peut en accepter à ce moment-là et ne peut pas gérer la demande de licence. L’impact pour les utilisateurs varie selon que le processus est en mesure ou non de confirmer sa licence, et s’il existe d’autres instances du processus sur l’un des nœuds du serveur. Dans le cas du processus VizQL sans licence ci-dessus, certains utilisateurs peuvent être en mesure d’accéder aux vues tandis que d’autres non.

Pour résoudre le problème, [arrêtez](https://help.tableau.com/current/server-linux/fr-ca/cli_stop_tsm.htm#stop), puis [démarrez](https://help.tableau.com/current/server-linux/fr-ca/cli_start_tsm.htm#start) Tableau Server.