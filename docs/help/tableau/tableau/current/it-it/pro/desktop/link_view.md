---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ab1c8c06dc2a774f2577e4c371817381542356be076f77533469647aafe283a3
title: Collegamento a un PNG, PDF o CSV di una vista
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/link_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/link_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: efa746a7e2640b428a0f5adf42f0d8f2d33e546d1e3caa8b87ac7dc9083e4d6c
description: Link to PNG, PDF, or CSV versions of a view for sites that don't support embedding.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Collegamento a un PNG, PDF o CSV di una vista

**Nota:** per eseguire il download in questi formati anziché collegarli, consulta [Scaricare viste e cartelle di lavoro](https://help.tableau.com/current/pro/desktop/it-it/export.htm). In alternativa, se utilizzi Tableau Desktop, consulta [Esportare le viste](https://help.tableau.com/current/pro/desktop/it-it/save_export_image.htm) ed [Esportare i dati](https://help.tableau.com/current/pro/desktop/it-it/save_export_data.htm).

Se lavori con un sito Web o un’applicazione che non supporta le [viste di Tableau interattive integrate](https://help.tableau.com/current/pro/desktop/it-it/embed.htm), puoi collegare le versioni PNG o PDF.

Se hai familiarità con gli script, puoi anche utilizzare i collegamenti per convertire automaticamente più viste in PNG, PDF o persino CSV. I file risultanti possono essere condivisi con gli utenti che non dispongono di account Tableau Cloud o Tableau Server, incorporati nelle presentazioni o archiviati per riferimento futuro.

Quando ti colleghi a uno di questi formati, i dati più recenti sono sempre disponibili sul server. Tieni tuttavia presente che i CVS di dashboard vengono collegati a un solo foglio, ovvero quello il cui titolo è il primo in ordine alfabetico.

1. Con la guida di un proprietario del contenuto Tableau o di un amministratore del sito, verifica che i destinatari dispongano dell’[autorizzazione per accedere al contenuto](https://help.tableau.com/current/online/it-it/permissions.htm). Se utilizzi uno script per elaborare più file, solo tu avrai bisogno dell’accesso.
    - Per i collegamenti ai file PNG e PDF, gli utenti necessitano dell’autorizzazione Scarica immagine/PDF.
    - Per i collegamenti a CVS, gli utenti necessitano dell’autorizzazione Scarica i dati di riepilogo.
2. Sostituisci la fine dell’URL del browser di una vista con l’estensione del file appropriata.
    
    Ad esempio, modifica `http://<servername>/#/views/<workbook>/sheet**?:iid=7**` in `http://<servername>/#/views/<workbook>/sheet**.png**`
3. Se vuoi filtrare una vista, aggiungi un punto interrogativo dopo l’estensione del file, seguito dai [parametri URL](https://help.tableau.com/current/pro/desktop/it-it/embed_structure.htm#Adding) che riflettono la struttura dei dati della vista.
    
    Ad esempio, modifica `http://<servername>/#/views/<workbook>/sheet.png` in `http://<servername>/#/views/<workbook>/sheet.png**?Region=South&Department=Sales**`