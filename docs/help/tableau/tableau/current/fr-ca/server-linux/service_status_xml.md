---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad4218f369163ee648833ac3f5e053d64756ea75a9151c31c1c37010b10491bf
title: Obtenir le statut du processus en XML
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/service_status_xml.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/service_status_xml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62467ac2cb20cd6839421d2787c0913f1ef65744bfb0cb3fccbb59457fe8d059
description: Get Tableau Server process status as machine-readable XML.
---
[Passer au contenu principal](#main-content)

# Obtenir le statut du processus en XML

Pour obtenir la version lisible par une machine du statut du processus du serveur, à savoir une version du statut formaté en XML, utilisez l’URL suivante :

http://my\_tableau\_server/admin/systeminfo.xml

Pour afficher le statut du processus lisible par une machine ou disposer d’un [accès distant activé](https://help.tableau.com/current/server-linux/fr-ca/service_remote.htm), vous devez être connecté à Tableau Server.

Le serveur renvoie un rapport de statut semblable au suivant :

<systeminfo xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <machines>
    <machine name="my\_tableau\_server">
    <repository worker="my\_tableau\_server:8060" status="Active" preferred="false"/>
    <dataengine worker="my\_tableau\_server:27042" status="Active"/>
    <applicationserver worker="my\_tableau\_server:8600" status="Active"/>
    <apiserver worker="my\_tableau\_server:8000" status="Active"/>
    <vizqlserver worker="my\_tableau\_server:9100" status="Active"/>
    <dataserver worker="my\_tableau\_server:9700" status="Active"/>
    <backgrounder worker="my\_tableau\_server:8250" status="Active"/>
    <gateway worker="my\_tableau\_server:80" status="Active"/>
    <searchandbrowse worker="my\_tableau\_server:11000" status="Active"/>
    <cacheserver worker="my\_tableau\_server:6379" status="Active"/>
    <filestore worker="my\_tableau\_server:9345" status="Active" pendingTransfers="0" failedTransfers="0" syncTimestamp="2015-02-27T20:30:48.564Z"/>
    <clustercontroller worker="my\_tableau\_server:12012" status="Active"/>
    <coordination worker="my\_tableau\_server:12000" status="Active"/>
    </machine>
  </machines>
  <service status="Active"/>
</systeminfo>

## Valeurs de statut dans le fichier XML

- <processus> serveur de travail \- Nom du nœud exécutant le processus et port utilisé par le processus.
- statut \- Statut du processus sur le nœud. Les valeurs possibles sont les suivantes : `Active`, `Passive`, `Unlicensed`, `Busy`, `Down`, `ReadOnly`, `ActiveSyncing`, `StatusNotAvailable`, `StatusNotAvailableSyncing`, `NotAvailable`, `DecommisionedReadOnly`, `DecomisioningReadOnly` et `DecommissionFailedReadOnly`
- Transferts en attente - Nombre d’extraits de classeur ou de source de données nécessaires au nœud pour être entièrement synchronisé. Il s’agit des éléments publiés sur ce nœud du stockage de fichiers et de ceux publiés sur d’autres nœuds du stockage de fichiers et qui doivent être copiés sur ce nœud.
- Transferts en échec - Nombre de classeurs ou de sources de données qui n’ont pas pu être transférés vers ce stockage de fichiers durant la dernière tâche automatisée. La tâche automatisée s’exécute en principe toutes les 15 à 30 minutes, mais elle peut prendre plus de temps lors du transfert d’un grand nombre d’extraits ou d’extraits volumineux.
    
    Les transferts en échec n’indiquent pas nécéssairement un problème lié à Tableau Server. La tâche automatisée récurrente transfère en principe les fichiers ayant échoué durant la synchronisation précédente. Les raisons de l’échec des transferts de fichiers sont répertoriées dans les fichiers journaux.
- Horodatage de la synchronisation - Heure en temps UTC de la dernière tâche automatisée qui s’est exécutée et a synchronisé les fichiers.