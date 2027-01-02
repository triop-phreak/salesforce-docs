---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d60b14cf7141523460780d017b5a80c4ff29aea8c7e2806cecdd69365814cdc4
title: Statistiche utilizzo spazio
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/adminview_space.md
canonical_url: https://help.tableau.com/current/server/it-it/adminview_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8dc86bd81728730ba7f2badcf0013961fc833f4e335a7764e9f7ff71cdf37136
description: Use the Stats for Space Usage view to identify which content uses the most disk space by user and project.
---
[Passa al contenuto principale](#main-content)

# Statistiche utilizzo spazio

La vista Statistiche utilizzo spazio è utile per identificare quali contenuti di Tableau occupano la maggior parte dello spazio su disco nel server. L’utilizzo dello spazio su disco viene visualizzato per utente, per progetto e per dimensione dei contenuti di Tableau (cartella di lavoro, origine dati, output di flusso o connessione virtuale) ed è arrotondato per difetto al numero più vicino.

Tieni presente che le connessioni virtuali richiedono Data Management. Consulta [Informazioni su Data Management](https://help.tableau.com/current/server/it-it/dm_overview.htm) per i dettagli.

Per aprire questa vista, fai clic su Stato del sito nella barra di navigazione a sinistra, quindi, in Dashboard, fai clic su Statistiche per l’utilizzo dello spazio.

![Un grafico a barre nella vista amministratore mostra l'utilizzo dello spazio su un sito, classificato per utente, progetto, cartella di lavoro e origine dati.](/tableau/current/it-it/server/it-it/Img/adminview_space.png)

Utilizza il filtro Dimensioni min per controllare quali contenuti di Tableau vengono visualizzati, in base alla quantità di spazio utilizzata.

Tre grafici a barre forniscono informazioni sull’utilizzo dello spazio su Tableau Server:

- Quali utenti usano più spazio: mostra gli utenti che possiedono le origini dati e le cartelle di lavoro che utilizzano più spazio. Fai clic su un nome utente per filtrare i due grafici successivi per quell’utente. Fai clic sulla barra dell’origine dati o sulla barra della cartella di lavoro di un utente per filtrare i due grafici successivi per quel tipo di oggetto. Fai clic sull’utente o sulla barra selezionata per cancellare la selezione.
- Quali progetti utilizzano più spazio: mostra i progetti con le origini dati e le cartelle di lavoro che utilizzano più spazio. Se un utente o un tipo di oggetto è selezionato nel grafico Quali utenti usano più spazio, verranno visualizzate le informazioni specifiche della selezione.
- Quali cartelle di lavoro, origini dati, flussi e connessioni virtuali utilizzano più spazio: mostra quali contenuti di Tableau utilizzano più spazio. Le barre sono codificate a colori in base al tempo trascorso dall’ultimo aggiornamento.

Sposta il cursore su una barra per visualizzare i dettagli dell’utilizzo:

![Gli utenti sono organizzati in base al sito e il rispettivo utilizzo dello spazio è rappresentato in un grafico a barre nella vista amministratore.](/tableau/current/it-it/server/it-it/Img/adminview_space_usage02.png)

Fai clic su una barra per selezionarla e aggiornare le altre aree della vista in base a tale selezione.