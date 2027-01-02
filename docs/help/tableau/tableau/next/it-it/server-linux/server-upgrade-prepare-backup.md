---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c1d3434b4e648c3e63f9b5201811126971e69ac47579e93e284d50884e0ae2b
title: "Upgrade del server: eseguire il backup di Tableau Server"
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/server-upgrade-prepare-backup.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/server-upgrade-prepare-backup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a26b1a0842ea91bb424a628784d788c73a555aa9627f1bf4880f5c6bcb0c927
description: Back up Tableau Server before beginning an upgrade.
---
[Passa al contenuto principale](#main-content)

# Upgrade del server: eseguire il backup di Tableau Server

È _vivamente_ consigliato eseguire un backup dell’installazione di Tableau Server prima di avviare il processo di upgrade. Un backup eseguito prima dell’avvio dell’upgrade fornisce i dati necessari per configurare una versione di prova dell’ambiente aggiornato e offre inoltre la possibilità di eseguire il ripristino se il processo di upgrade non riesce. I backup non rappresentano una fase di inclusione durante gli upgrade, tranne quando l’upgrade include un upgrade della versione secondaria a PostGRES e quindi viene creato un upgrade pg-only per uso interno durante l’upgrade.

**Note:** 

- Ti consigliamo di disattivare le sottoscrizioni e la pianificazione nell’ambiente di produzione immediatamente prima di eseguire il backup e di riattivarle al termine del backup. In questo modo, gli utenti non riceveranno sottoscrizioni e messaggi e-mail duplicati quando ripristini il backup nel tuo ambiente di prova.
- Il backup completo può richiedere un po' di tempo se disponi di un’installazione di grandi dimensioni o di molte estrazioni.
- Eventuali modifiche apportate tra il momento in cui hai eseguito il backup e quello in cui esegui l’upgrade andranno perse perché non sono state incluse nel backup.
- [Rimuovere file non necessari](https://help.tableau.com/v0.0/server-linux/it-it/maintenance_cleanup.htm).

Per eseguire il backup dei dati di configurazione del server, utilizza il comando `tsm settings`.

Quando usi il comando `tsm maintenance backup`, la data corrente verrà aggiunta al file di backup:

tsm maintenance backup -f <backup\_file> -d

Per maggiori informazioni, consulta [tsm maintenance backup](https://help.tableau.com/v0.0/server-linux/it-it/cli_maintenance_tsm.htm#tsm).

Passa a [Upgrade del server: scaricare il programma di installazione](https://help.tableau.com/v0.0/server-linux/it-it/server-upgrade-prepare-download-setup.htm).