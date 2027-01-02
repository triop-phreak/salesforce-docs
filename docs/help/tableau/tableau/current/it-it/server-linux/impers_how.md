---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 353e56f88bbd7ff6b71410882e99a669add8ddc4dc097c97f665e16057674c5f
title: Come funziona la rappresentazione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/impers_how.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/impers_how.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 829bdc6e40f1a2ef758275cdaa2fb5a3e3f264579f1cd7f6361e538dd82857a7
description: Understand how SQL Server database user impersonation works in Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Come funziona la rappresentazione

Questa figura illustra il funzionamento dell’impersonificazione dell’utente del database:

![Un diagramma che illustra il modo in cui Tableau Server e SQL Server interagiscono per impersonare i Viewer delle cartelle di lavoro.](/tableau/current/it-it/server-linux/it-it/Img/impersonate.png)

Nella figura precedente, Rosa Bianchi (MyCo\\rbianchi) è un rappresentante delle vendite della West Coast e Mario Rossi (MyCo\\mrossi) copre l’East Coast.Nel database di SQL Server, le autorizzazioni dell’account di Jane, MyCo\\rbianchi, le concedono l’accesso solo ai dati della West Coast.L’account di Henry, MyCo\\hwilson, può accedere solo ai dati dell’East Coast.

È stata creata una vista che visualizza i dati per l’intero paesee dispone di una connessione live a un database di SQL Server.Entrambi gli utenti accedono a Tableau Server e fanno clic sulla vista.Tableau Server si connette a SQL Server utilizzando un account del database con autorizzazione IMPERSONATE per l’account del database di ogni utente.Questo account agisce per conto dell’account del database di ogni utente.

Quando viene visualizzata la vista, le singole autorizzazioni del database dell’utente limitano la visualizzazione: Jane vede solo i dati delle vendite relativi alla West Coast, Henry vede solo i dati relativi alla East Coast.

**Nota:**Tableau Bridge non supporta la rappresentazione SQL tramite SQL iniziale.