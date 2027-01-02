---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a10f281a7e26d693cb9f0dc9c686ae67dadf7235d2383fa735a6199bf0a02ef9
title: Controller di amministrazione Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/server_process_tsm-admin-controller.md
canonical_url: https://help.tableau.com/current/server/it-it/server_process_tsm-admin-controller.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14f42fbde70e19a8c3ba92fbaa1b1eb69c43f3576c1e2cf282ce3cd0a2e3d604
description: Understand and manage the Tableau Server Administration Controller (TSM Controller).
---
[Passa al contenuto principale](#main-content)

# Controller di amministrazione Tableau Server

Il processo Controller di amministrazione ospita l’API REST TSM per la configurazione e la gestione della distribuzione di Tableau Server. Può esserci una sola istanza del Controller di amministrazione nell’intero cluster.

Questo processo verrà automaticamente configurato per il nodo iniziale del cluster durante l’installazione. Non è richiesta alcuna configurazione esplicita.

Il Controller di amministrazione è anche definito _Controller TSM_ e _Controller di amministrazione TSM_.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Controller</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del processo  Administration Controller è visibile nella pagina di stato come <span class="uicontrol">Controller TMS</span>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo  Administration Controller si trovano in <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabadmincontroller</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a></td></tr></tbody></table>

## Cosa succede quando il processo del controller di amministrazione ha esito negativo?

Se si verifica un problema del controller di amministrazione, il cluster di Tableau Server dovrebbe continuare a funzionare, tuttavia i comandi tsm e l’interfaccia utente Web TSM non saranno disponibili. Non sarà possibile apportare modifiche o aggiornamenti alla configurazione o alla topologia fino a quando il controller di amministrazione non verrà eseguito nuovamente. Analogamente ad altri servizi TSM, il controller di amministrazione viene riavviato automaticamente se è stato arrestato o non è riuscito.

Se il controller di amministrazione non viene avviato nel nodo, puoi provare ad avviare manualmente il servizio eseguendo questo comando:

`sc start tabadmincontroller_0`

## Spostamento del controller di amministrazione

Se si verifica un problema nel nodo iniziale, devi spostare il controller di amministrazione e il servizio di gestione licenze in un nodo diverso affinché Tableau Server possa continuare a funzionare. Per maggiori dettagli su come eseguire questa operazione, consulta [Recupero da un errore iniziale del nodo](https://help.tableau.com/current/server/it-it/distrib_ha_init_node_fail.htm).

## Riavvio del controller di amministrazione

Riavvia il controller di amministrazione TSM:

`net stop tabadmincontroller_0`

`net start tabadmincontroller_0`

**Nota:** devi eseguire questi comandi come amministratore da un prompt dei comandi. A seconda della configurazione del computer, potrebbe essere necessario eseguirli nella cartella `C:\Windows\System32`.

**Nota:** il riavvio di tabadmincontroller potrebbe richiedere alcuni minuti. Se tenti di applicare le modifiche in sospeso nel passaggio successivo prima che il controller si sia completamente riavviato, TSM non potrà connettersi al controller. Puoi verificare che il controller sia in esecuzione utilizzando il comando `tsm status -v`. Il controller di amministrazione di Tableau Server deve essere elencato come "in esecuzione".