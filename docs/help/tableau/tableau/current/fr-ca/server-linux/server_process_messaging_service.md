---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5982971c7a38e316e300c80396ae4682d06a74834d785230f6f101365555c2d7
title: Service de messagerie Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_process_messaging_service.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_process_messaging_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e07fa705f78ab63ce601007f5a87d58e803a54b39641f80e23fa306f29ad5fa
description: Understand the Tableau Server Messaging Service based on Apache ActiveMQ.
---
[Passer au contenu principal](#main-content)

# Service de messagerie Tableau Server

Le service de messagerie Tableau Server utilise Apache ActiveMQ depuis la version 2019.4. Il s’agit d’une plateforme de publication/d’abonnement qui permet une communication sécurisée, évolutive, performante et hautement disponible, orientée messages pour les microservices. Le service de messagerie est utilisé pour prendre en charge la communication entre les microservices dans Tableau Server.

Le serveur exécute une seule instance du service de messagerie par défaut. Dans la version 2020.1 et les versions ultérieures, si vous disposez d’une instance multi-nœuds de Tableau Server, vous pouvez configurer une deuxième instance du service de messagerie.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Service de messagerie</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du service de messagerie est visible sur la page d’état et depuis la ligne de commande à l’aide de la commande <code>tsm status -v</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le référentiel sont situés dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>activemqserver</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

## Impact si le service de messagerie ne fonctionne pas correctement

Si le service de messagerie s’arrête ou de démarre pas, les conséquences varient selon que vous avez configuré une ou deux instances du service de messagerie.

### Instances multiples du service de messagerie (multinœud, version 2020.1 et ultérieur)

Vous pouvez configurer deux instances du service de messagerie si vous utilisez la version 2020.1 ou une version ultérieure, _et_ si vous avez une installation distribuée de Tableau Server. Dans ce cas, si une instance échoue, l’autre instance gère tout le trafic, et vous pouvez supprimer et réinstaller l’instance qui a échoué.

### Instance unique du service de messagerie

Si vous avez une installation à nœud unique de Tableau Server, vous êtes limité à une seule instance du service de messagerie. Dans ce cas, si l’instance configurée échoue, Tableau Server fonctionnera toujours, mais l’état sera « Dégradé ». Ainsi, tout message d’événement envoyé au service de messagerie alors qu’il était interrompu risque d’être perdu, même si le service redémarre. Les messages d’événement incluent les modifications d’autorisation liées aux projets.

En cas d’arrêt du service de messagerie, il est automatiquement redémarré dès lors que l’intégrité de l’ordinateur lui-même n’est pas compromise.

## Service de messagerie dans un groupement multinœuds

La manière dont vous configurez le service de messagerie dans un groupement multinœuds dépend de la version de Tableau Server que vous utilisez. Dans tous les cas, vous devez exécuter une instance du service de messagerie.

Depuis la version 2020.1, vous pouvez exécuter deux instances du service dans un environnement distribué. Nous vous recommandons de gérer deux instances afin d’éviter les redondances. Vous pouvez ajouter une deuxième instance à tout nœud sur lequel le service de messagerie n’est pas encore configuré. Vous ne pouvez pas ajouter plus de deux instances au total dans votre groupement multinœuds.