---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2883bb1119c8b005accbb667d505887d0c6b20a9fa2fe3e494688f1d6dc8b4b3
title: Incorporare le immagini delle viste di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/embed_ex_img.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/embed_ex_img.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5048f0bd2919b3acfd71f809aac7deb2e375f1a27173c1fd3bb006fe6ad8ae26
description: Embed a non-interactive image of a Tableau Server view into a webpage.
products:
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Incorporare le immagini delle viste di Tableau Server

Oltre a incorporare una vista in un tag `<script>` o `<iframe>` è anche possibile incorporare la vista come immagine. Quando incorpora un’immagine, la vista non è interattiva, ma ogni volta che la pagina viene ricaricata completamente questa si aggiorna, visualizzando i dati più recenti.

**Nota:** questo approccio funziona solo se gli utenti che accedono all’immagine incorporata dispongono di una sessione di browser Web attiva con Tableau Server e hanno effettuato automaticamente l’accesso utilizzando Active Directory.

1. Passa alla pagina in cui desideri incorporare l’immagine.
2. Modifica la pagina e aggiungi un tag `<img>` in cui l’origine è l’URL che si ottiene quando fai clic su Condividi su una vista, quindi fai clic su Copia collegamento. Ad esempio:
    
    <img src="http://tableauserver/views/Date-Time/DateCalcs.png" 
    width="900" height="700">