---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23c9c487d64f0fced54543c648a63e2eff97d1c73be3531cc8ac50a7e844bbef
title: Utilizzo dei contenuti di Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/blueprint/bp_server_content_utilization.md
canonical_url: https://help.tableau.com/current/blueprint/it-it/bp_server_content_utilization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7dac34620a4efdce864deafce4e9f6a969fcf46847acbee621eed1c0829c785
description: Blueprint guidance on interpreting content utilization beyond traffic to views for business decisions.
---
[Passa al contenuto principale](#main-content)

# Utilizzo dei contenuti di Tableau

> [!TIP]
> 
> Questo contenuto fa parte di Tableau Blueprint, un framework di valutazione della maturità che ti consente di approfondire e migliorare l’utilizzo dei dati nella tua organizzazione per aumentarne un impatto. Per iniziare il tuo percorso, esegui la [valutazione](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment) (in inglese).

L’utilizzo corrisponde all’uso effettivo delle visualizzazioni dei dati per prendere decisioni aziendali, ma non è possibile avere una visione completa semplicemente con il Traffico verso le viste. Quando si visualizzano questi dati, occorre inserirli nel contesto della dimensione prevista del pubblico di destinazione, documentata nella scheda Casi d’uso del [Pianificatore Tableau Blueprint](https://mkt.tableau.com/TableauBlueprintPlanner_it-IT.xlsx). Le distribuzioni di Tableau Server utilizzeranno il repository di Tableau Server per [creare viste personalizzate](https://help.tableau.com/current/server/it-it/adminview_postgres.htm) con [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights). Gli amministratori del sito Tableau Cloud hanno accesso a origini dati curate chiamate [Admin Insights](https://help.tableau.com/current/online/it-it/adminview_insights.htm).

Ad esempio, se un’origine dati pubblicata ha un pubblico di 500 utenti destinati a utilizzarla almeno una volta al giorno, ci si aspetterà che la dashboard “Traffico verso le viste” mostri circa 10.000 visualizzazioni in un mese (20 giorni lavorativi x 500 utenti). Se però 250 persone visualizzano la dashboard 2 volte al giorno, il coinvolgimento è del 50%, e questo è il punto di partenza per capire se le informazioni sono pertinenti, se ci sono lacune nelle competenze o se metà del pubblico di destinazione non sa nemmeno dell’esistenza di questa dashboard che l’aiuterebbe a svolgere il proprio lavoro.

Per i contenuti pubblicati in Tableau Server, i singoli creatori possono vedere come vengono utilizzati i loro contenuti nelle informazioni del grafico sparkline passando il mouse sull’anteprima della cartella di lavoro o selezionando “Chi ha visualizzato questa vista” nel menu. In Tableau Cloud si può vedere chi ha consultato una visualizzazione utilizzando l’origine dati TS Events di Admin Insights. Per ulteriori informazioni su Admin Insights di Tableau Cloud, consulta la sezione [Esplorare le origini dati](https://help.tableau.com/current/online/it-it/adminview_insights.htm#explore-the-data-sources).

![Informazioni che mostrano l'utilizzo del contenuto.](/tableau/current/it-it/blueprint/it-it/Img/bp_server_content_utilization_272x170.png) ![L'opzione di menu Chi ha visualizzato questa vista per visualizzare l'utilizzo del contenuto.](/tableau/current/it-it/blueprint/it-it/Img/bp_server_content_utilization_1_257x164.png)

Utilizzo dei contenuti

1. Qual è il traffico generato dalle viste all’interno di un sito o di un progetto? (Ogni mese) - Capire la tendenza di utilizzo di un sito e di un progetto ti aiuterà a interpretare la crescita o a stabilire se ulteriori attività della community possono contribuire a informare gli utenti a proposito dei contenuti disponibili. Qui sotto puoi vedere che il traffico del progetto, in rosso, è diminuito drasticamente mentre gli altri colori nella parte inferiore rimangono piatti. Utilizza TS Events in Tableau Server Insights e in Admin Insights di Tableau Cloud.

![Un grafico a linee mostra il traffico generato dalle viste per progetto nell'arco di sei mesi.](/tableau/current/it-it/blueprint/it-it/Img/bp_server_content_utilization_2.png)

1. Qual è il traffico generato dalle viste negli ultimi 180 giorni rispetto agli ultimi 30 giorni? (Ogni mese) - Le visualizzazioni con un traffico basso devono essere esaminate e archiviate in base alla soglia di attività entro un determinato periodo. Se i contenuti vengono pubblicati ma non vengono visualizzati, consumano risorse di sistema e rendono potenzialmente più difficile l’individuazione di contenuti più pertinenti da parte degli utenti. Nell’esempio seguente, negli ultimi 30 giorni sono state aperte solo tre dashboard (arancione). Utilizza TS Content in Tableau Server Insights. Nota: Admin Insights di Tableau Cloud include 90 giorni di dati. Per Tableau Cloud è necessario misurare le viste che sono state aperte negli ultimi 90 giorni rispetto a quelle aperte negli ultimi 30 giorni utilizzando TS Events.

![Un grafico a barre orizzontale mostra il numero di viste negli ultimi 180 e 30 giorni.](/tableau/current/it-it/blueprint/it-it/Img/bp_server_content_utilization_3.png)

1. Quali sono le dimensioni del pubblico di destinazione di una cartella di lavoro rispetto agli eventi di accesso? (Ogni mese) - Quando si individuano dei casi d’uso per nuovi contenuti, è necessario stimare le dimensioni del pubblico per una specifica cartella di lavoro. Confrontando il numero di consumatori con il numero di eventi di accesso si potrà capire qual è l’impatto dei contenuti. I contenuti in basso a sinistra (pubblico basso/traffico basso) devono essere esaminati e rimossi, se non sono più utili. Utilizza TS Events in Tableau Server Insights e in Admin Insights di Tableau Cloud.

![Grafico a bolle che visualizza la relazione tra pubblico e viste.](/tableau/current/it-it/blueprint/it-it/Img/bp_server_content_utilization_4_318x255.png)

1. Quali sono le dimensioni del pubblico di destinazione di un’origine dati rispetto agli eventi di accesso? (Ogni mese) - Analogamente all’esempio precedente, quando si individuano dei casi d’uso per nuovi contenuti, è necessario stimare le dimensioni del pubblico per una specifica origine dati. Confrontando il numero di consumatori con il numero di eventi di accesso si potrà capire qual è l’impatto dei contenuti. I contenuti in basso a sinistra (pubblico basso/traffico basso) devono essere esaminati e rimossi, se non sono più utili. Utilizza TS Events in Tableau Server Insights e in Admin Insights di Tableau Cloud.

![Un grafico a bolle rappresenta visivamente la connessione tra pubblico e accesso all’origine dati.](/tableau/current/it-it/blueprint/it-it/Img/bp_server_content_utilization_5_304x284.png)

1. Chi crea/possiede i contenuti? (Ogni mese) - Gli utenti che creano e condividono contenuti mettono in pratica la visione dell’analisi moderna della tua organizzazione. Per capire chi pubblica contenuti in Tableau, esamina il progetto, la cartella di lavoro e i proprietari delle origini dati certificate e non certificate. Utilizza TS Users in Tableau Server Insights e in Admin Insights di Tableau Cloud.

![Un grafico a barre mostra il numero di progetti di proprietà, cartelle di lavoro, origini dati certificate e origini dati per ciascun utente.](/tableau/current/it-it/blueprint/it-it/Img/bp_server_content_utilization_6.png)