---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f753e23977c154b5f2eb7bafa4292e6e10b4a27f57a194b385be1ef9050cbbce
title: Gérer un processus du serveur sans licence
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/trouble_svc_unlicensed.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/trouble_svc_unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c14ea0db7666d7bcdb27a1093988c199446cee1c2927abbb9a2602db77fd48d6
description: Handle an unlicensed server process on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Gérer un processus du serveur sans licence

La page Statut de Tableau Server comporte plusieurs indicateurs d’état qui vous permettent de comprendre l’état des processus de Tableau Server. Une zone en orange, « sans licence », indique que l’un des processus du serveur ne peut pas récupérer les données de licence Tableau Server.

Dans l’image ci-dessous, l’un des processus VizQL est sans licence :

![Une table qui montre l’état actuel des processus Tableau Server.](/tableau/next/fr-ca/server/fr-ca/Img/server_status_orange.png)

Plusieurs raisons peuvent expliquer le fait que le processus ne parvient pas à accéder aux données de licence. Il peut, par exemple, s’agir de problèmes réseau qui empêchent un processus s’exécutant sur un nœud supplémentaire de communiquer avec le service de licence sur le nœud initial. Ou bien, le processus sans licence envoie plus de demandes qu’il ne peut en accepter à ce moment-là et ne peut pas gérer la demande de licence. L’impact pour les utilisateurs varie selon que le processus est en mesure ou non de confirmer sa licence, et s’il existe d’autres instances du processus sur l’un des nœuds du serveur. Dans le cas du processus VizQL sans licence ci-dessus, certains utilisateurs peuvent être en mesure d’accéder aux vues tandis que d’autres non.

Pour résoudre le problème, [arrêtez](https://help.tableau.com/v0.0/server/fr-ca/cli_stop_tsm.htm#stop), puis [démarrez](https://help.tableau.com/v0.0/server/fr-ca/cli_start_tsm.htm#start) Tableau Server.