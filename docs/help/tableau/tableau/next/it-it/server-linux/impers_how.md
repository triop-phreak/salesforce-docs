---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 177353cb48ccad0b0bdd575c9b2b8aeb6e983c610cc51748a0ac0fc931930a31
title: Come funziona la rappresentazione
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/impers_how.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/impers_how.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2143cd529cdd5495988eb0b66da3af8c90fd1ccc407ca3f22d8f73d976b34ebe
description: Understand how SQL Server database user impersonation works in Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Come funziona la rappresentazione

Questa figura illustra il funzionamento dell’impersonificazione dell’utente del database:

![Un diagramma che illustra il modo in cui Tableau Server e SQL Server interagiscono per impersonare i Viewer delle cartelle di lavoro.](/tableau/next/it-it/server-linux/it-it/Img/impersonate.png)

Nella figura precedente, Rosa Bianchi (MyCo\\rbianchi) è un rappresentante delle vendite della West Coast e Mario Rossi (MyCo\\mrossi) copre l’East Coast.Nel database di SQL Server, le autorizzazioni dell’account di Jane, MyCo\\rbianchi, le concedono l’accesso solo ai dati della West Coast.L’account di Henry, MyCo\\hwilson, può accedere solo ai dati dell’East Coast.

È stata creata una vista che visualizza i dati per l’intero paesee dispone di una connessione live a un database di SQL Server.Entrambi gli utenti accedono a Tableau Server e fanno clic sulla vista.Tableau Server si connette a SQL Server utilizzando un account del database con autorizzazione IMPERSONATE per l’account del database di ogni utente.Questo account agisce per conto dell’account del database di ogni utente.

Quando viene visualizzata la vista, le singole autorizzazioni del database dell’utente limitano la visualizzazione: Jane vede solo i dati delle vendite relativi alla West Coast, Henry vede solo i dati relativi alla East Coast.

**Nota:**Tableau Bridge non supporta la rappresentazione SQL tramite SQL iniziale.