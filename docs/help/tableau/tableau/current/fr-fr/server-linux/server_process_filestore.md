---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5c7d5a1237e0ca6836b50c39c5915edd1a4fa88f460ccd333567a97610a56cb
title: Répertoire de fichiers Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server_process_filestore.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server_process_filestore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6704a99471bf1022f203cc20a490dbba8e80feac9253c608a6422b3ae91bf50c
description: Understand the Tableau Server File Store process for storing extracts.
---
[Passer au contenu principal](#main-content)

# Répertoire de fichiers Tableau Server

Cette rubrique décrit le processus Répertoire de fichiers lorsqu’il est configuré pour s’exécuter localement sur Tableau Server. Le répertoire de fichiers peut toutefois être exécuté aussi bien localement qu’en externe à Tableau Server. Pour plus d’informations sur le répertoire de fichiers externe Tableau Server, consultez [Répertoire de fichiers externe Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/server_external_filestore_storage.htm).

Le processus File Store de Tableau Server contrôle le stockage des extraits. Lorsque le répertoire de fichiers est installé, une instance de Data Engine est également installée à moins qu’une instance du moteur de données ne soit déjà installée sur le nœud. Dans les environnements à haute disponibiIité, le File Store garantit que les extraits sont synchronisés avec les autres nœuds du stockage de fichiers afin d’être disponibles en cas d’arrêt de l’un des nœuds.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">File Store</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus File Store est visible sur la page État. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les journaux générés par le processus File Store se trouvent dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>filestore</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/logs_loc.htm" class="xref">Journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

## Commande de désactivation

Si vous voulez ou devez supprimer une instance du répertoire de fichiers, vous devez d’abord le désactiver au moyen de la commande `tsm topology filestore decommission` . Si vous ne désactivez pas le répertoire de fichiers avant de tenter de le supprimer, vous serez invité à le faire. La désactivation fait passer l’instance du répertoire de fichiers en mode lecture seule et copie les données uniques qu’elle contient dans les autres répertoires de fichiers du cluster. La désactivation d’une instance du répertoire de fichiers est indiquée sur la page État. Une fois tout le contenu unique copié sur les autres nœuds du répertoire de fichiers, le nœud désactivé s’affiche comme prêt à être supprimé.

### Désactivation du répertoire de fichiers lorsqu’il est co-localisé avec le contrôleur administratif

Une sauvegarde Tableau se déroule avec une rapidité optimale lorsqu’une instance du répertoire de fichiers installée sur le même nœud que le contrôleur administratif TSM. Si vous supprimez une instance du répertoire de fichiers qui est co-localisée avec le contrôleur, vous serez averti de l’impact sur les performances des sauvegardes.