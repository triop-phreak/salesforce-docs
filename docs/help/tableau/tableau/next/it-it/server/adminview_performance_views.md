---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0cad950805c4ed3e13c97b9f359bde50e94de336ce454f229801677cdb3ae8ad
title: Prestazioni delle viste
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/adminview_performance_views.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/adminview_performance_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ef59aa82b3602c033d466b6fa56d192dd34c20e3a6d98bf82902992027194e3
description: Use the Performance of Views admin view to see view load times and concurrent session counts.
---
[Passa al contenuto principale](#main-content)

# Prestazioni delle viste

**Nota:** questa vista è disponibile solo per gli amministratori del server. Per accedere alle viste del server nelle distribuzioni multi-sito, fai clic sul menu del sito e seleziona **Gestisci tutti i siti**. Per informazioni su come passare alle viste amministrative, consulta [Viste amministrative](https://help.tableau.com/v0.0/server/it-it/adminview.htm) .

La vista amministrativa Prestazioni delle viste consente di mostrare il tempo necessario per il caricamento delle viste e il numero di sessioni eseguite contemporaneamente sul server.

**Importante:** se stai eseguendo l’upgrade da una versione precedente di Tableau Server alla versione 2025.1.x o successiva, tieni presente che la modalità di calcolo della visualizzazione della vista può comportare un apparente aumento significativo dei tempi di caricamento. Questo non rispecchia una modifica effettiva nelle prestazioni della vista, ma dipende dalla diversa modalità di visualizzazione del grafico.

![Un grafico di serie temporali mostra i tempi di caricamento delle viste nell'ultima settimana, un grafico a barre illustra i conteggi delle sessioni e un grafico a barre orizzontale delinea le singole viste.](/tableau/next/it-it/server/it-it/Img/adminview_performance_of_views.png)

Puoi confrontare le punte nel numero di sessioni con picchi in tempi di caricamento lenti per identificare i momenti del giorno in cui il traffico utente elevato rallenta il server. Inoltre, puoi esaminare le singole viste del tempo di caricamento per capire quali viste impiegano più tempo per caricarsi. Per informazioni su come ottimizzare il server, vedi [Eseguire l’ottimizzazione per il traffico utenti](https://help.tableau.com/v0.0/server/it-it/perf_optimize_user_traffic.htm).

Alcune viste potrebbero richiedere molto tempo per caricarsi, indipendentemente dal momento in cui vengono visualizzate. Puoi identificare quali cartelle di lavoro devono essere ottimizzate con la vista amministrativa Stat per tempi di carico. Di seguito sono riportati alcuni modi semplici per ottimizzare le cartelle di lavoro:

- Visualizza meno informazioni in ogni vista.
- Separa le viste.
- Riduci il numero di filtri.
- Usa le estrazioni dati.