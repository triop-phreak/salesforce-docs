---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af46ac2d67631afad27f117940b55c1c00303ea6f055c7d445b0ab6c46a2bfe0
title: Riavviare i computer Tableau Server multi-nodo
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/distrib_server_restart.md
canonical_url: https://help.tableau.com/current/server/it-it/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: deb7ff721482ff7436d383afd7c6e574088a5f2053ec58c3498247806e3f8481
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[Passa al contenuto principale](#main-content)

# Riavviare i computer Tableau Server multi-nodo

Il riavvio dei computer che eseguono un’installazione multi-nodo di Tableau Server richiede l’esecuzione di alcuni passaggi specifici.

Per riavviare i computer che eseguono un’installazione multi-nodo di Tableau Server:

1. Arresta Tableau Server. A tale scopo:
    
    1. Sul nodo iniziale, apri un prompt dei comandi come amministratore.
    2. Esegui questo comando tsm:
        
        tsm stop
    3. Attendi l’arresto di Tableau Server.
2. Riavvia i computer dei nodi aggiuntivi. Sono tutti gli altri computer _tranne_ quello che esegue il controller TSM.
3. Attendi il completamento del riavvio di ciascun computer dei nodi aggiuntivi, inclusi i processi Tableau Services Manager (TSM) installati.
4. Riavvia il computer del nodo iniziale (il computer che esegue il controller TSM). Quando il nodo è stato completamente riavviato e Tableau Server è in esecuzione, le connessioni a ciascun nodo aggiuntivo dovrebbero essere ripristinate.