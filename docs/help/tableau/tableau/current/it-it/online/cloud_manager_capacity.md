---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b28b9787e72707236f3dd3e94d318f7c5d9b1cf00ab370ac5e1e9418e0d9cbb
title: Capacità gestita in Tableau Cloud Manager
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/cloud_manager_capacity.md
canonical_url: https://help.tableau.com/current/online/it-it/cloud_manager_capacity.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c74056a4a90769d1c256cdcecca02b173a291183889a03cca754f107b9ee7cf
description: Manage site capacity on the tenant, like extract and flow concurrency, in Tableau Cloud Manager.
---
[Passa al contenuto principale](#main-content)

# Capacità gestita in Tableau Cloud Manager

La gestione della capacità è una raccolta di funzionalità disponibili nella pagina Capacità di Tableau Cloud Manager (TCM).La gestione della capacità in TCM offre agli amministratori cloud maggiore visibilità e controllo sulla modalità di distribuzione delle risorse tra i siti di un tenant.

![Immagine della pagina Capacità di TCM.](/tableau/current/it-it/online/it-it/Img/tcm_ccm_homepage.png)

A partire da maggio 2026 (Tableau 2026.1), per capacità si intende una combinazione di limiti fissi del sito e di limiti del sito configurabili a livello di tenant.Alcune funzionalità sono consolidate in limiti a livello di tenant, denominati limiti cloud, che costituiscono un pool di capacità condiviso.In qualità di amministratore cloud, puoi attingere da questo pool per allocare capacità ai siti che ne hanno più bisogno.

In TCM è possibile gestire i seguenti tipi di capacità:

- [Concorrenza delle estrazioni](#extracts)
- [API di estrazione](#extract_apis)
- [Concorrenza delle sottoscrizioni](#subscriptions)
- [API di pubblicazione](#publish_apis)
- [Concorrenza dei flussi](#flows)
- [API del servizio VizQL Data](#vds_apis)
- [Visualizzazioni](#visualizations) (se concesso in licenza con il modello basato sulla capacità)
- [Riepiloghi di Pulse](#pulse_digests) (se concesso in licenza con il modello basato sulla capacità)

**Note:**

- Il tipo di capacità che puoi gestire in TCM è soggetto a modifiche che seguono l’evoluzione della nostra infrastruttura.
- La capacità può aumentare in base all’edizione Tableau Cloud, al numero di licenze Creator oppure abilitando il modello di licenza basato sulla capacità per utenti Viewer.

In questo argomento vengono illustrate le capacità a livello di tenant configurabili e allocabili tra i siti del tenant tramite TCM.Per le capacità con limiti fissi, l’ottimizzazione per tali limiti e i suggerimenti per la risoluzione dei problemi, consulta [Capacità impostata a livello di sito](https://help.tableau.com/current/online/it-it/cloud_manager_capacity_site.htm).

### Vantaggi della gestione della capacità in TCM

La gestione della capacità in TCM offre i seguenti vantaggi:

- **Visibilità proattiva.**Consulta Limiti di capacità a livello di tenant e di sito.Utilizza i dati di consumo e le evidenziazioni per intervenire tempestivamente quando i siti si avvicinano o raggiungono i limiti per ridurre l’impatto sugli utenti.
- **Flessibilità nella ridistribuzione delle risorse.**Sposta la capacità a livello di tenant tra i siti in base all’utilizzo e alle esigenze aziendali.
- **Amministrazione centralizzata.**Gestisci l’allocazione a livello di tenant in TCM.Non è necessario essere un amministratore del sito in un sito specifico per visualizzare o regolare la capacità.
- **Assistenza alla crescita.**Riserva capacità per nuovi siti, picchi stagionali o altri periodi caratterizzati da una domanda elevata.

## Capacità in TCM

Nella pagina Capacità vengono visualizzate tre categorie di informazioni:

- **Limiti cloud:** costituiscono il pool di capacità per i siti in un tenant.I valori di capacità rappresentano la capacità massima disponibile.
- **Limiti predefiniti del sito:** costituiscono la capacità allocata a tutti i nuovi siti e ai siti per i quali i limiti non sono stati personalizzati.
- **Allocazione e utilizzo delle risorse:** dashboard per monitorare l’allocazione e il consumo delle risorse tra i siti del tenant.Il consumo è rappresentato dall’utilizzo simultaneo o dall’utilizzo soggetto a limitazione del numero di richieste, a seconda del tipo di capacità e viene evidenziato da indicatori visivi quando i limiti raggiungono determinate soglie.Per maggiori informazioni, consulta [Metriche di capacità in Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/cloud_manager_capacity_metrics.htm).

**Nota:** la capacità di utilizzo soggetto a limitazione del numero di richieste in TCM viene misurata su base oraria, ad eccezione dei riepiloghi di Pulse (se disponibili), che vengono misurati su base giornaliera.

### Concorrenza delle estrazioni

Un tenant viene fornito con una capacità designata per i processi di aggiornamento delle estrazioni.La capacità di estrazione corrisponde al il numero di processi simultanei di aggiornamento delle estrazioni che un sito nel tenant può eseguire contemporaneamente.

A seconda delle risorse di sistema disponibili, il tempo di attesa (ovvero il tempo prima dell’avvio di un processo) viene regolato in modo da avviare un processo entro 15 minuti dall’orario di inizio pianificato.

I processi considerati per la capacità di estrazione includono:

- Aggiornamenti pianificati
- Aggiornamenti manuali
- Creazione di estrazioni
- Determinate chiamate API o da riga di comando che attivano aggiornamenti, inclusa l’aggiunta incrementale di dati

Per i limiti relativi al runtime e alle dimensioni della memoria dei processi di aggiornamento delle estrazioni, consulta [Estrazioni: processi giornalieri, runtime e utilizzo della memoria](https://help.tableau.com/current/online/it-it/cloud_manager_capacity_site.htm#extracts).

**Nota:** gli aggiornamenti di Tableau Bridge delle estrazioni incorporate e delle connessioni virtuali influiscono sulla capacità di concorrenza delle estrazioni di un sito.Per maggiori informazioni sui tipi di capacità interessati da Tableau Bridge, consulta [Capacità del sito Bridge](https://help.tableau.com/current/online/it-it/to_bridge_site_capacity.htm)

### API di estrazione

Un tenant viene fornito con una capacità designata per le chiamate API di aggiornamento delle estrazioni.La capacità dell’API di estrazione corrisponde al numero di chiamate che possono essere effettuate su un sito nell’arco di un’ora.

Le chiamate considerate per la capacità dell’API di estrazione includono:

- **API REST di Tableau:**[Esegui attività di aggiornamento dell’estrazione](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api_ref.htm#run_extract_refresh_task), [Aggiorna ora origine dati](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source_now) e [Aggiorna ora cartella di lavoro](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_workbook_now)
- **tabcmd:**[refreshextracts](https://help.tableau.com/current/online/it-it/tabcmd_cmd.htm#refreshextracts-workbookname-or-datasourcename)
- [Libreria Tableau Client (Python)](https://tableau.github.io/server-client-python/docs/)**:** chiamate per avviare processi di aggiornamento delle estrazioni

**Nota:** se il numero di chiamate supera la capacità delle chiamate descritta in precedenza per le chiamate API o da riga di comando, viene visualizzato uno dei seguenti errori: _Sconosciuto 429_ o _ApiCallError: 429000: troppe richieste – Troppe richieste per <tipo di processo> "api.rest.refresh\_extracts".Riprova dopo 146 secondi_.

### Concorrenza delle sottoscrizioni

Un tenant viene fornito con una capacità designata per i processi di sottoscrizione.La capacità per le sottoscrizioni corrisponde al numero di processi simultanei di sottoscrizione che un sito può eseguire contemporaneamente.

A seconda delle risorse di sistema disponibili, il tempo di attesa (ovvero il tempo prima dell’avvio di un processo) viene regolato in modo da avviare un processo entro 15 minuti dall’orario di inizio pianificato.

I processi considerati per la capacità per le sottoscrizioni includono la generazione di e-mail da sottoscrizioni create direttamente tramite Tableau Cloud o chiamate API che generano sottoscrizioni e-mail.

Per i limiti relativi al runtime dei processi di sottoscrizione e alle dimensioni delle e-mail, consulta [Sottoscrizioni: runtime e dimensione delle e-mail](https://help.tableau.com/current/online/it-it/cloud_manager_capacity_site.htm#subscriptions).

### API di pubblicazione

Un tenant viene fornito con una capacità designata per le chiamate API di pubblicazione per avviare processi di pubblicazione e aggiornamento.

Le chiamate considerate per la capacità dell’API di pubblicazione includono:

- **API REST di Tableau:**[Pubblica cartella di lavoro](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#publish_workbook), [Pubblica origine dati](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#publish_data_source), [Aggiorna cartella di lavoro](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_workbook), [Aggiorna origine dati](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source), [Esecuzioni dei flussi di Tableau Prep](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm)
- **tabcmd:**[publish](https://help.tableau.com/current/online/it-it/tabcmd_cmd.htm#publish-filenametwbx-filenametdsx-or-filenamehyper)
- [Libreria Tableau Client (Python):](https://tableau.github.io/server-client-python/docs/) chiamate che avviano processi di pubblicazione o aggiornamento per cartelle di lavoro e origini dati

### Concorrenza dei flussi

La capacità per i flussi viene misurata in blocchi di risorse.Ogni blocco di risorse rappresenta il numero di processi di flussi simultanei che possono essere eseguiti contemporaneamente.

Un sito ha una capacità predefinita di 1 processo di flussi simultanei, equivalente a un blocco di risorse.

A seconda delle risorse di sistema disponibili, il tempo di attesa (ovvero il tempo prima dell’avvio di un processo) viene regolato in modo da avviare un processo entro 15 minuti dall’orario di inizio pianificato.

**Note:**

- La gestione della capacità in TCM visualizza sia l’utilizzo della concorrenza che i limiti configurabili.La capacità relativa all’utilizzo della concorrenza dei flussi include _tutti_ i processi di flussi su un sito (sia i blocchi di risorse predefiniti per i siti sia i blocchi di risorse acquistati per il tenant).Tuttavia, il valore di Limite concorrenza flussi aggiuntiva include solo i blocchi risorse acquistati e la capacità che può essere spostata tra i siti.
- Il blocco di risorse predefinito per un sito non può essere visualizzato o spostato tra siti in TCM.

Per i limiti relativi alla frequenza delle richieste degli utenti, al runtime dei processi di flusso e all’utilizzo della memoria, consulta [Flussi: richieste degli utenti, giornalieri, runtime e utilizzo della memoria](https://help.tableau.com/current/online/it-it/cloud_manager_capacity_site.htm#flows).

### API del servizio VizQL Data

Un tenant viene fornito con una capacità designata per le chiamate all’[API del servizio VizQL Data (VDS)](https://help.tableau.com/current/api/vizql-data-service/it-it/index.html).La capacità dell’API VDS corrisponde al numero di chiamate API VDS che possono essere effettuate in loco nell’arco di un’ora.

**Note:**

- Se la tua organizzazione utilizza licenze basate sull’utilizzo (UBL), questa capacità non verrà indicata in TCM.Questo perché l’account è gestito in base all’utilizzo, non a un limite di capacità configurabile.
- Se la tua organizzazione utilizza licenze basate sulla capacità, la capacità dell’API VDS è determinata dalla capacità per le visualizzazioni.

### Visualizzazioni

La capacità per le visualizzazioni in TCM, disponibile tramite il modello di licenza basato sulla capacità, corrisponde al numero di richieste a livello di tenant che possono essere eseguite su un sito durante un periodo orario per caricare dashboard e viste, aggiornare i dati delle viste, effettuare chiamate alle [API del servizio VizQL Data (VDS)](https://help.tableau.com/current/api/vizql-data-service/it-it/index.html), esplorare le metriche di Pulse ed effettuare chiamate alle [API di Pulse](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api_ref_pulse.htm).

**Note:**

- Anche se con un modello di licenza basato sulla capacità viene fornito un pool di richieste flessibile a livello di tenant tra i vari siti, ogni utente è comunque soggetto a un massimo di 600 richieste all’ora.La frequenza delle richieste degli utenti è fissa a livello di sito e non è configurabile in TCM.
- Se non è stato abilitato un modello di licenza basato sulla capacità, la capacità per le visualizzazioni è fissa a livello di sito e non è configurabile in TCM.Per maggiori informazioni, consulta [Visualizzazioni: timeout, frequenza delle richieste, utilizzo della memoria](https://help.tableau.com/current/online/it-it/cloud_manager_capacity_site.htm#visualizations).
- Se non è stato abilitato un modello di licenza basato sulla capacità, la capacità delle API VDS viene monitorata come tipo di capacità autonomo.Per maggiori informazioni, consulta [API del servizio VizQL Data](#vds_apis).

### Riepiloghi di Pulse

La capacità per i riepiloghi di Pulse in TCM, disponibile tramite il modello di licenza basato sulla capacità, corrisponde al numero di riepiloghi pianificati che possono essere generati e inviati su un sito in un periodo di 24 ore.

**Nota:** per i riepiloghi di Pulse non sono previsti limiti di capacità nei modelli di utilizzo basato sui ruoli.

## Gestire la capacità

Fai clic sul pulsante freccia a discesa di seguito per espandere le singole sezioni.

### Modifiche introdotte dalla gestione della capacità

Fai clic sul pulsante freccia a discesa per espandere la sezione e visualizzare le modifiche introdotte dalla gestione della capacità in TCM.

#### Modifiche all’allocazione dei siti

Prima della gestione della capacità, per i siti era previsto un insieme fisso di limiti di capacità.

A partire da maggio 2026 (Tableau 2026.1), alcuni limiti di capacità vengono consolidati in limiti a livello di tenant (detti anche limiti cloud), offrendo agli amministratori cloud la flessibilità di allocare la capacità tra i siti del tenant o di mantenere la capacità fino a quando non è necessaria per siti nuovi o esistenti.

#### Modifiche alla concorrenza delle estrazioni

Prima della gestione della capacità, i siti con Advanced Management Add-on o concessi in licenza con l’edizione Tableau+ o Enterprise venivano creati con 25 aggiornamenti delle estrazione simultanei.

A partire da maggio 2026 (Tableau 2026.1), tutti i nuovi siti vengono sottoposti a provisioning con un limite predefinito di 10 aggiornamenti delle estrazioni simultanei.Gli amministratori cloud possono modificare questo valore predefinito.

#### Modifiche alla concorrenza dei flussi

Prima della gestione della capacità, il provisioning automatico dei blocchi di risorse dei flussi veniva eseguito per i siti.

A partire da maggio 2026 (Tableau 2026.1), i blocchi di risorse dei flussi vengono allocati a livello di tenant.Gli amministratori cloud possono allocare i blocchi di risorse acquistati al sito in cui sono necessari.

**Note:**

- La pagina Capacità consente di configurare solo i limiti dei blocchi di risorse acquistati.
- Ogni sito riceve un unico blocco di risorse che non può essere spostato in altri siti nel tenant.

#### Aggiunta del modello di licenza

Per aumentare la capacità per Tableau Cloud, puoi abilitare il modello di licenza basato sulla capacità introdotto a luglio 2026 (Tableau 2026.2).Il modello di licenza basato sulla capacità, ovvero Blocchi Viewer basati sulla capacità, sostituisce la capacità predefinita dell’edizione per i seguenti tipi di capacità: estrazioni, API di estrazione, API di pubblicazione e sottoscrizioni.Con il nuovo modello, ottieni anche la capacità per i riepiloghi di Pulse pianificati e capacità aggiuntiva per le visualizzazioni.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tipo di capacità</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Basata sull’utilizzo</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Basata sulla capacità</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Estrazioni</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b> fino a 15 processi per tenant</p><p><b>Enterprise:</b> fino a 25 processi con 1 processo aggiuntivo ogni 10 licenze Creator per tenant</p><p><b>Cloud+, Tableau+:</b> fino a 50 processi con 1 processo aggiuntivo ogni 5 licenze Creator per tenant</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15 processi simultanei per tenant</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">API di estrazione</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b> 120 chiamate all’ora</p><p><b>Enterprise:</b> 240 chiamate con 1 chiamata aggiuntiva per ogni licenza Creator all’ora per tenant</p><p><b>Cloud+, Tableau+:</b> 480 chiamate con 2 chiamate aggiuntive per ogni licenza Creator all’ora per tenant</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1.000 chiamate all’ora per tenant</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flussi</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b> 1 blocco di risorse per sito</p><p><b>Enterprise, Cloud+, Tableau+:</b> a seconda dei blocchi di risorse acquistati per tenant</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">n/d</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">API di pubblicazione</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b> 800 chiamate all’ora per tenant</p><p><b>Enterprise:</b> 1200 chiamate con 1 chiamata aggiuntiva ogni 2 licenze Creator all’ora per tenant</p><p><b>Cloud+, Tableau+:</b> 2.400 chiamate con 1 chiamata aggiuntiva per ogni licenza Creator all’ora per tenant</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1.000 chiamate all’ora per tenant</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Riepiloghi di Pulse</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">n/d</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1.000 chiamate al giorno per tenant</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sottoscrizioni</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b> fino a 20 processi simultanei per tenant</p><p><b>Enterprise:</b> fino a 25 processi simultanei con 1 processo aggiuntivo ogni 10 licenze Creator per tenant</p><p><b>Cloud+, Tableau+:</b> fino a 50 processi simultanei con 1 processo aggiuntivo ogni 5 licenze Creator per tenant</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">25 processi simultanei per tenant</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualizzazioni</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Fino a 600 chiamate all’ora per utente per sito</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Fino a 600 chiamate per utente per sito</p><p>300 chiamate all’ora per tenant</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">API del servizio VizQL Data</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">100 chiamate per ogni 1 licenza Creator ogni ora per tenant</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">n/d</td></tr></tbody></table>

### Domande frequenti

Fai clic sulla freccia a discesa per espandere la sezione e visualizzare le domande frequenti sulla gestione della capacità.

#### Esistono ancora dei limiti per il sito?

Sì, le capacità visualizzate nella pagina Capacità sono gestite a livello di tenant.Questo significa che i limiti del sito non potranno mai superare la capacità disponibile per il tenant.Le capacità non visualizzate nella pagina Capacità continuano a essere specifiche del sito e non possono essere riallocate ad altri siti nel tenant.

#### Quali capacità posso gestire?

Puoi gestire le seguenti capacità in TCM:

- Concorrenza delle estrazioni
- Concorrenza delle sottoscrizioni
- Chiamate API di estrazione
- Concorrenza dei flussi
- Chiamate API di pubblicazione
- Chiamate al servizio VizQL Data
- Visualizzazioni (se concesso in licenza con il modello basato sulla capacità)
- Riepiloghi di Pulse (se concesso in licenza con il modello basato sulla capacità)

#### Cosa posso fare nella pagina Capacità?

- Visualizzare le limitazioni di capacità del tenant
- Visualizzare la capacità allocata ai siti nel tenant
- Gestire e riallocare i limiti tra i siti del tenant
- Accedere a informazioni dettagliate e consigli sull’utilizzo della capacità tra i siti nel tenant

#### Posso allocare capacità a siti in cui non sono amministratore del sito?

Sì, l’allocazione della capacità viene gestita a livello di tenant in Tableau Cloud Manager (TCM).Devi essere un amministratore cloud per visualizzare e allocare la capacità in qualsiasi sito del tenant, indipendentemente dal fatto che tu sia un amministratore del sito di un sito specifico.

#### Come vengono determinati i limiti?

I limiti di capacità vengono calcolati in base all’edizione di Tableau e al numero di licenze Creator.A partire da luglio 2026, le quote di capacità possono essere calcolate anche in base al modello di licenza basato sulla capacità.

#### Cosa succede se non dispongo di capacità sufficiente per creare un nuovo sito?

Se la capacità disponibile non è sufficiente per creare un nuovo sito con i limiti del sito predefiniti che hai definito, il sito verrà creato con limiti di capacità minima definiti da Tableau.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Tipo di capacità</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Limite di capacità minima</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concorrenza delle estrazioni</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API di estrazione</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concorrenza delle sottoscrizioni</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API di pubblicazione&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concorrenza dei flussi</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API del servizio VizQL Data</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualizzazioni (se concesso in licenza con il modello basato sulla capacità)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Riepiloghi di Pulse (se concesso in licenza con il modello basato sulla capacità)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Se un tenant non dispone di capacità minima sufficiente, verrà visualizzato un errore di creazione del sito.Per maggiori informazioni, consulta la sezione [Risolvere i problemi di gestione della capacità](#troubleshoot) di seguito.

#### Cosa succede quando la capacità per le visualizzazioni viene superata?

Quando un sito supera la capacità disponibile per le visualizzazioni, in TCM vengono visualizzati indicatori che ti avvisano quando l’utilizzo supera le soglie di avviso e critiche.

Inoltre, tutti gli amministratori cloud riceveranno a soglie specifiche notifiche e-mail che segnalano i relativi limiti.È previsto un massimo di un’e-mail all’ora per ogni limite raggiunto per ogni sito.

Sia gli indicatori che le notifiche e-mail sono progettati per offrire visibilità proattiva sulla capacità che è stata superata.Queste notifiche sono state progettate per aiutare gli amministratori cloud a monitorare le tendenze di utilizzo intenso, senza influire sull’operatività dei siti e sull’accesso utente.

### Personalizzare i limiti dei siti

A ogni sito del tenant vengono allocati limiti di capacità.Puoi riallocare o modificare i limiti di capacità in base alle esigenze di capacità di ciascun sito.

1. Accedi a [Tableau Cloud Manager](https://cloudmanager.tableau.com/) come amministratore cloud.
2. Nel riquadro di navigazione a sinistra passa alla pagina Capacità.
3. Nella pagina Capacità fai clic sul pulsante Personalizza limiti sito.
4. In Tipo di capacità per un sito specifico, immetti un nuovo limite di capacità o fai clic sulla freccia verso l’alto o verso il basso per regolare il limite di capacità.
    
    **Nota:** il valore immesso non può superare i limiti disponibili per quel particolare tipo di capacità.

![Immagine della pagina di configurazione “Personalizza limiti sito” nella pagina Capacità di TCM.](/tableau/current/it-it/online/it-it/Img/tcm_ccm_customize_limits.png)

### Modificare i limiti di capacità predefiniti

A ogni nuovo sito creato nel tenant vengono assegnati limiti di capacità predefiniti.Puoi modificare questi limiti.

**Nota:** i nuovi siti vengono creati con una capacità minima se non è disponibile una capacità predefinita sufficiente per il sito.Senza capacità minima, la creazione del sito non riuscirà e verrà restituito un errore finché l’amministratore cloud non renderà disponibile capacità spostandola dai siti esistenti.Per maggiori informazioni, consulta [Aggiungere, rinominare, eliminare o attivare siti](https://help.tableau.com/current/online/it-it/cloud_manager_sites.htm).

1. Accedi a [Tableau Cloud Manager](https://cloudmanager.tableau.com/) come amministratore cloud.
2. Nel riquadro di navigazione a sinistra passa alla pagina Capacità.
3. Nella pagina Capacità fai clic sul pulsante Modifica i limiti predefiniti del sito.
4. In Tipo di capacità, immetti un nuovo limite di capacità.

![Immagine della pagina di configurazione “Modifica i limiti predefiniti del sito” nella pagina Capacità di TCM.](/tableau/current/it-it/online/it-it/Img/tcm_ccm_default_limits.png)

## Monitorare la gestione della capacità

Puoi utilizzare i log eventi di [Log attività](https://help.tableau.com/current/online/it-it/activity_log_overview.htm) per monitorare le modifiche all’allocazione della capacità.Ad esempio, puoi eseguire una query sui seguenti tipi di eventi:

- `[site_capacity_change](https://help.tableau.com/current/online/it-it/activity_log_tenant_schema.htm#site-capacity-change)`
- `[site_capacity_default_change](https://help.tableau.com/current/online/it-it/activity_log_tenant_schema.htm#site-capacity-default-change)`

## Risolvere i problemi di gestione della capacità

Utilizza le informazioni di questa sezione per risolvere i problemi che potrebbero verificarsi con la gestione della capacità in TCM.

### Impossibile aggiungere un nuovo sito

Quando aggiungi un sito al tenant, visualizzi l’errore seguente:

_“Impossibile creare il sito perché la capacità disponibile è insufficiente. Modifica i limiti predefiniti o personalizza i limiti cloud e riprova”._

Questo problema può verificarsi quando la capacità minima disponibile non è sufficiente per creare il nuovo sito. Ogni sito nel tenant richiede un’allocazione minima di capacità per l’esecuzione. Per risolvere questo problema, esamina la tabella per i limiti di capacità minima (definiti da Tableau) e rendi disponibile più capacità per il nuovo sito.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Tipo di capacità</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Limite di capacità minima</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concorrenza delle estrazioni</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API di estrazione</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concorrenza delle sottoscrizioni</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API di pubblicazione&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concorrenza dei flussi</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API del servizio VizQL Data</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualizzazioni (se concesso in licenza con il modello basato sulla capacità)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Riepiloghi di Pulse (se concesso in licenza con il modello basato sulla capacità)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Per rendere disponibile più capacità, prendi in considerazione di spostare della capacità da altri siti per rendere disponibile più capacità non allocata.

1. Accedi a [Tableau Cloud Manager](https://cloudmanager.tableau.com/) come amministratore cloud.
2. Nel riquadro di navigazione a sinistra passa alla pagina Capacità.
3. Nella pagina Capacità fai clic sul pulsante Personalizza limiti sito.
4. Identifica i tipi di sito e di capacità da cui puoi ottenere capacità da rendere disponibile.
5. Immetti un valore o seleziona il pulsante FRECCIA GIÙ accanto al tipo di capacità per ridurre il limite di capacità.
6. Al termine, fai clic su Salva.

Dopo aver reso disponibile una parte della capacità personalizzando i limiti di capacità, aggiungi di nuovo il nuovo sito. Per maggiori informazioni sull’aggiunta di siti, consulta [Aggiungere, rinominare, eliminare o attivare siti](https://help.tableau.com/current/online/it-it/cloud_manager_sites.htm).

### Messaggio Riduci limiti sito

Quando la dashboard di gestione della capacità nella pagina Capacità visualizza un indicatore rosso (errore) e nella colonna Suggerimento viene visualizzato un messaggio “Riduci limiti sito”, i limiti aggregati del sito superano i limiti per il tenant, noti anche come limiti cloud.

![](/tableau/current/it-it/online/it-it/Img/tcm_ccm_troubleshoot_reduce_site_limits_message.png)

Questo problema è in genere causato dalla modifica del numero di licenze Creator e deve essere risolto immediatamente per evitare problemi di conformità.Per risolvere questo problema, puoi spostare la capacità per i siti che superano il limite riallocando la capacità mediante la procedura descritta in [Capacità gestita in Tableau Cloud Manager](#customize).

![Immagine della pagina Personalizza limiti sito che mostra più siti la cui capacità non è conforme.](/tableau/current/it-it/online/it-it/Img/tcm_ccm_troubleshoot_reduce_limits.png)

**Nota:** se, dopo la personalizzazione dei limiti, le allocazioni totali del sito continuano a superare i limiti del tenant, ti verrà richiesto di ridurre le capacità ai limiti minimi.Dopo aver accettato i limiti minimi, potrai regolare la capacità per i siti entro i limiti disponibili a livello di tenant tornando alla pagina Personalizza limiti sito.

![Immagine della finestra di dialogo Reimpostazione ai limiti minimi per i siti.](/tableau/current/it-it/online/it-it/Img/tcm_ccm_troubleshoot_reset_limits.png)

### Errori dell’API di aggiornamento delle capacità

Quando utilizzi il metodo dell’API REST di [aggiornamento delle capacità](https://help.tableau.com/current/api/cloud-manager/it-it/reference/index.html#tag/Capacity-Methods/operation/updateCapacities) per riallocare i limiti a livello di programmazione, potresti riscontrare errori di aggiornamento se la richiesta tenta di allocare una capacità superiore a quella disponibile o inferiore al limite minimo definito da Tableau.

L’API può restituire i seguenti codici e messaggi di errore:

- **207**
    - `errorCode: "POLICY_STORE_INVALID_SITE_LIMIT"`, `message: "Site limit for <siteId> <x> is below minimum <y>"`
    - `errorCode: "POLICY_STORE_SITES_LIMIT_OVERFLOW"`, `message: "Total site limits (<x>) exceeds cloud limit (<y>) for capacity: <capacity_name>"`
- **400**
    - `errorCode: "VALIDATION_ERROR"`, `message: "The following site IDs are suspended and cannot be updated: <siteId1>, <siteId2>, ...`

**Per risolvere gli errori di aggiornamento 207:**

1. Esamina la risposta di errore per identificare quali tipi di capacità hanno superato i limiti.
2. Verifica i limiti disponibili a livello di tenant nella pagina TCM Capacità prima di effettuare chiamate API.
3. Assicurati che le allocazioni del sito non superino i limiti del tenant.

**Per risolvere gli errori di aggiornamento 400:**

- Assicurati di aggiornare le capacità per un sito attivo.Gli aggiornamenti della capacità per un sito con uno stato sospeso non sono supportati.

### Numero eccessivo di notifiche e-mail

Ricevi molte notifiche e-mail di tipo “Azione richiesta: la capacità di visualizzazione al 150% supera il limite per “<nome\_sito>””.

Se un sito supera la capacità di visualizzazione, vengono inviate notifiche e-mail quando l’utilizzo supera specifici limiti di soglia.Queste notifiche sono limitate a un’e-mail all’ora, per soglia raggiunta e per sito.Se ricevi queste notifiche troppo spesso, valuta la possibilità di riallocare la capacità tra i siti o di acquistare Blocchi Viewer basati sulla capacità aggiuntivi per supportare meglio l’utilizzo delle visualizzazioni.

Per riallocare la capacità, consulta [Personalizzare i limiti dei siti](#custom).Per acquistare Blocchi Viewer basati sulla capacità, contatta il responsabile del tuo account Tableau (se disponibile).