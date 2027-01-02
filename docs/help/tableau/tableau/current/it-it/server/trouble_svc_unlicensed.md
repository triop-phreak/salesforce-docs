---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 443fd599361baf43ba466e6e2afff2e196ae6bc197f6ee433d7c3f2a65cfd6f4
title: Gestire un processo server senza licenza
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/trouble_svc_unlicensed.md
canonical_url: https://help.tableau.com/current/server/it-it/trouble_svc_unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7d8532d5a6f7232bb8668cce576cb8597314e1176eb87e403ba9eac12f56b4b5
description: Handle an unlicensed server process on Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Gestire un processo server senza licenza

Nella pagina di stato di Tableau Server sono presenti diversi indicatori di stato che consentono di comprendere lo stato dei processi di Tableau Server. Una casella di stato arancione, "Senza licenza", indica che uno dei processi server non è in grado di recuperare le informazioni della licenza Tableau Server.

Nell’immagine seguente uno dei processi VizQL è senza licenza:

![Tabella che mostra lo stato attuale dei processi di Tableau Server.](/tableau/current/it-it/server/it-it/Img/server_status_orange.png)

Ci possono essere diversi motivi per cui un processo non è in grado di accedere alle informazioni sulla licenza. Ad esempio, potrebbero verificarsi problemi di rete che impediscono a un processo in esecuzione su un nodo aggiuntivo di comunicare con il servizio di gestione licenze nel nodo iniziale. Oppure, è possibile che il processo senza licenza stia ricevendo più richieste di quante sia in grado di accettare in un particolare momento e che non possa gestire la richiesta di gestione licenze. L’impatto per gli utenti dipende da quale processo non è in grado di confermare la licenza e dalla presenza di altre istanze del processo su uno dei nodi del server. Nel caso del precedente processo VizQL senza licenza, alcuni utenti potrebbero essere in grado di accedere alle viste mentre altri non riescono.

Per risolvere il problema, [arresta](https://help.tableau.com/current/server/it-it/cli_stop_tsm.htm#stop) il server e [avvia](https://help.tableau.com/current/server/it-it/cli_start_tsm.htm#start) Tableau Server.