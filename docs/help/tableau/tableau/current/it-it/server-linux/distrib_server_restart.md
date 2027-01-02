---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0db0889553f855c169845a13b92f85d6c08811174beb7c712455ea3f4645e43b
title: Riavviare i computer Tableau Server multi-nodo
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/distrib_server_restart.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 059f2f5cd96335fc36f485bd48d5a360b2781cddc94cec9abaa91d8a7531ceba
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[Passa al contenuto principale](#main-content)

# Riavviare i computer Tableau Server multi-nodo

Il riavvio dei computer che eseguono un’installazione multi-nodo di Tableau Server richiede l’esecuzione di alcuni passaggi specifici.

Per riavviare i computer che eseguono un’installazione multi-nodo di Tableau Server:

1. Arresta Tableau Server. A tale scopo:
    
    1. Sul nodo iniziale, apri una sessione di terminale.
    2. Esegui questo comando tsm:
        
        tsm stop
    3. Attendi l’arresto di Tableau Server.
2. Riavvia i computer dei nodi aggiuntivi. Sono tutti gli altri computer _tranne_ quello che esegue il controller TSM.
3. Attendi il completamento del riavvio di ciascun computer dei nodi aggiuntivi, inclusi i processi Tableau Services Manager (TSM) installati.
4. Riavvia il computer del nodo iniziale (il computer che esegue il controller TSM). Quando il nodo è stato completamente riavviato e Tableau Server è in esecuzione, le connessioni a ciascun nodo aggiuntivo dovrebbero essere ripristinate.