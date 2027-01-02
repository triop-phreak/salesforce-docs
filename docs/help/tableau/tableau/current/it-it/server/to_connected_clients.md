---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 02b941ca5f3970dd81de757142a6d70ba3f713ec999667f0206718424ca61b7c
title: Accesso diretto ai siti dai client collegati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/to_connected_clients.md
canonical_url: https://help.tableau.com/current/server/it-it/to_connected_clients.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bcb5aaffe4d8f58f2e1e066d3259cb8562f248761540080c661bc69bc4e151e4
description: Manage direct access to sites from connected Tableau clients.
---
[Passa al contenuto principale](#main-content)

# Accesso ai siti dai client collegati

Per impostazione predefinita, Tableau Server consente agli utenti di accedere a un sito direttamente da un _client_ Tableau. Consente l’accesso dopo che l’utente ha fornito le credenziali al primo accesso dal client. Un client in questo caso è un’applicazione o un servizio Tableau che può scambiare informazioni con Tableau Server. Esempi di client Tableau includono Tableau Desktop, Tableau Prep Builder e Tableau Mobile.

Tableau Server stabilisce un _client connesso_ creando un token di aggiornamento sicuro che identifica in modo univoco un utente quando l’utente accede dal client.