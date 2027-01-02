---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75c4aaf85878d215ae03cabec39023a1508549b1bc128759aea95f42b03db75e
title: Metriche di capacità in Tableau Cloud Manager
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/cloud_manager_capacity_metrics.md
canonical_url: https://help.tableau.com/current/online/it-it/cloud_manager_capacity_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b908ea37cc55262a40a79f95b87072b97c933c7f30c927e3965c4eb535afa42
description: Monitor capacity metrics in Tableau Cloud Manager to see how site capacity resources are consumed over time.
---
[Passa al contenuto principale](#main-content)

# Metriche di capacità in Tableau Cloud Manager

Le metriche di capacità in Tableau Cloud Manager (TCM) offrono agli amministratori cloud la visibilità sul consumo delle risorse di capacità del sito nel tempo. Consentono di identificare quando un sito si sta avvicinando ai limiti, comprendere se l’utilizzo elevato sia un modello ricorrente o un evento isolato e decidere se è necessario riallocare la capacità.

Puoi esaminare e monitorare le metriche di capacità in due posizioni in TCM:

- **Pagina Capacità:** mostra i dati di consumo delle ultime 24 ore per tutti i siti del tenant.
- **Pagina Metriche capacità:** mostra dati più dettagliati relativi alla tendenza nelle ultime 24 e 48 ore per un sito specifico, incluse metriche di concorrenza aggiuntive.

## Metriche di capacità nella pagina Capacità

La pagina Capacità mostra una panoramica generale dell’allocazione e del consumo delle risorse in tutti i siti del tenant. I dati mostrati si riferiscono alle ultime 24 ore.

La dashboard di gestione della capacità nella pagina Capacità mostra quanta della capacità disponibile è allocata a ogni sito e quanta ne viene attualmente consumata. Ogni riga del sito mostra i valori di utilizzo unitamente al relativo limite configurato per ogni tipo di capacità. Il consumo viene evidenziato con indicatori gialli o arancioni quando raggiunge le soglie definite da Tableau.

Per maggiori informazioni su questi indicatori, consulta la sezione [Indicatori di avviso, stato critico ed errore](#indicators) di seguito.

## Metriche di capacità nella pagina Metriche di capacità

La pagina Metriche di capacità mostra dati più dettagliati relativi al consumo per un sito specifico, riguardanti le ultime 24 e 48 ore. Questo periodo di tempo aggiuntivo consente di distinguere tra picchi isolati e una potenziale tendenza.

Per accedere alla pagina Metriche di capacità:

1. Accedi a [Tableau Cloud Manager](https://cloudmanager.tableau.com/) come amministratore cloud.
2. Nel riquadro di navigazione a sinistra passa alla pagina Capacità.
3. Dalla dashboard di gestione della capacità fai clic sul sito per il quale desideri esaminare le metriche.
    
    ![Immagine della pagina Metriche capacità in TCM.](/tableau/current/it-it/online/it-it/Img/tcm_ccm_homepage_metrics.png)

**Nota:** puoi utilizzare vari strumenti di amministrazione e log attività, oltre ai dati delle metriche di capacità, per correlare attività specifiche sul sito con il consumo complessivo della capacità del sito. Questo tipo di informazioni è disponibile per la concorrenza delle estrazioni, delle sottoscrizioni e dei flussi.

Le metriche seguenti sono disponibili a seconda del tipo di capacità.

### Metriche di capacità per la concorrenza

Le metriche di capacità per la concorrenza si applicano ai processi in background: concorrenza degli aggiornamenti delle estrazioni, concorrenza delle sottoscrizioni e concorrenza dei flussi. Misurano la durata della capacità completamente utilizzata per i processi simultanei di un sito.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Metriche di capacità</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Descrizioni</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Che cosa indica</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Concorrenza massima sostenuta</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Percentuale massima di tempo, nell’arco di un’ora, in cui la capacità di concorrenza è stata completamente utilizzata.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Evidenzia un picco di consumo o una capacità insufficiente.<p><b>Importante:</b> un valore di concorrenza massima sostenuta superiore allo 0% indica che a un certo punto è stata raggiunta la capacità di concorrenza massima. Percentuali più elevate indicano che il consumo massimo si è verificato in modo prolungato, il che può influire sui tempi di completamento delle attività e sulla capacità di fornire dati aggiornati agli utenti.</p><p><b>Esempio</b><br>Supponiamo che per il sito siano stati impostati 500 processi di sottoscrizione da eseguire il lunedì alle 9. Poiché tutte le 500 sottoscrizioni vengono inviate per l’esecuzione contemporaneamente, viene raggiunta la concorrenza massima. Ogni volta che viene inviata una sottoscrizione, questa viene sostituita da una nuova, mantenendo il limite di concorrenza completamente utilizzato per 30 minuti consecutivi. Dopo 30 minuti, la concorrenza massima non viene più utilizzata e le sottoscrizioni rimanenti vengono completate. Quando controlli le metriche di capacità per le sottoscrizioni, vedi una matrica di capacità pari al 50% perché per 30 minuti su 60 all’interno di una determinata finestra oraria la concorrenza delle sottoscrizioni è stata completamente utilizzata.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Concorrenza mediana sostenuta</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Valore mediano della percentuale di tempo, nell’arco di un’ora, in cui la capacità di concorrenza è stata completamente utilizzata.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Omette gli outlier e rispecchia il carico tipico sul sistema. Utilizza questa metrica per capire se una concorrenza elevata è normale o costituisce un’eccezione.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-weight: bold;">Concorrenza media sostenuta</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Valore medio della percentuale di tempo, nell’arco di un’ora, in cui la capacità di concorrenza è stata completamente utilizzata.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">È sensibile agli outlier e rispecchia la tendenza di carico generale sul sistema. Confrontala con la mediana per identificare se i picchi distorcono la media.</td></tr></tbody></table>

### Metriche di utilizzo

Le metriche di capacità relative all’utilizzo si applicano a tipi di capacità soggetti a limitazione del numero di richieste: API di estrazione, API di pubblicazione e API del servizio VizQL Data (VDS). Misurano la quantità utilizzata di chiamate API a disposizione in un’ora.

Nel modello di licenze basato sulla capacità, le metriche di capacità relative all’utilizzo includono le visualizzazioni (incluse le chiamate API VDS) e i riepiloghi di Pulse. Le metriche di capacità per le visualizzazioni misurano la quantità utilizzata di chiamate a disposizione in un’ora. Le metriche di capacità per i riepiloghi di Pulse misurano la quantità di chiamate giornaliere che è stata utilizzata.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Metriche di capacità</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Descrizioni</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Che cosa indica</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>Utilizzo massimo della capacità</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Percentuale massima di capacità utilizzata nell’arco di un’ora.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Evidenzia percentuali di chiamata elevate o capacità insufficiente. Valori elevati possono indicare che le chiamate rischiano di non riuscire.</td></tr></tbody></table>

## Indicatori di avviso, stato critico ed errore

Le pagine Capacità e Metriche capacità utilizzano le evidenziazioni per aiutarti a identificare rapidamente i siti e le capacità che richiedono attenzione. Gli intervalli di soglia che attivano un indicatore variano a seconda dei tipi di capacità per concorrenza e utilizzo.

**Nota:** gli indicatori di avviso, stato critico ed errore nella pagina Capacità si riferiscono alle ultime 24 ore. Gli indicatori nella pagina Metriche capacità vengono visualizzati solo nella scheda 24 ore precedenti e non nella scheda 48 ore precedenti della metrica di capacità.

### Indicatore giallo: avviso

![Immagine dell’indicatore giallo (avviso).](/tableau/current/it-it/online/it-it/Img/tcm_ccm_indicator_yellow.png)

- **Tipo di capacità per la concorrenza:** viene visualizzato un indicatore giallo (avviso) quando l’utilizzo di un sito per un tipo di capacità raggiunge il 50%-75% della saturazione sostenuta. Si tratta di un primo segnale che il sito è sottoposto a un carico significativo.
- **Tipo di capacità per l’utilizzo:** viene visualizzato un indicatore giallo (avviso) quando il consumo di un sito per un tipo di capacità raggiunge l’85%-99% del limite allocato. Si tratta di un primo segnale che il sito sta effettuando un volume elevato di chiamate e si sta avvicinando alla limitazione del numero di richieste.

Quando vengono visualizzati questi indicatori, consulta la sezione [Quando vengono visualizzati indicatori di avviso, stato critico o errore](#indicators_next_steps) di seguito.

### Indicatore arancione: stato critico

![Immagine dell’indicatore arancione (stato critico).](/tableau/current/it-it/online/it-it/Img/tcm_ccm_indicator_orange.png)

- **Tipo di capacità per la concorrenza:** viene visualizzato un indicatore arancione (stato critico) quando l’utilizzo di un sito per un tipo di capacità raggiunge il 76%-100% della saturazione sostenuta. A questo livello, è probabile che si verifichino ritardi nei processi in background e che gli utenti corrano un rischio elevato di ricevere dati non aggiornati.
- **Tipo di capacità per l’utilizzo:** viene visualizzato un indicatore arancione (stato critico) quando il consumo di un sito raggiunge il 100% del limite allocato. Questo significa che il sito ha completamente esaurito la capacità disponibile per quel tipo. In questo caso, le chiamate potrebbero essere ritardate o non riuscire, causando interruzioni per gli utenti.

Quando vengono visualizzati questi indicatori, è vivamente consigliato consultare la sezione [Quando vengono visualizzati indicatori di avviso, stato critico o errore](#indicators_next_steps) di seguito.

### Indicatore rosso: errore

![Immagine dell’indicatore rosso (errore).](/tableau/current/it-it/online/it-it/Img/tcm_ccm_indicator_red.png)

- **Tutti i tipi di capacità:** viene visualizzato un indicatore rosso (errore) quando i limiti aggregati del sito superano i limiti per il tenant. Questo può verificarsi in caso di modifiche alla quantità di licenze Creator, causando problemi di conformità. Questo problema deve essere risolto immediatamente riallocando la capacità. Per maggiori informazioni, consulta [Messaggio Riduci limiti sito](https://help.tableau.com/current/online/it-it/cloud_manager_capacity.htm#troubleshoot_reduce_limits).

### Quando vengono visualizzati indicatori di avviso, stato critico o errore

Quando visualizzi evidenziazioni gialle, arancioni o rosse nella dashboard di gestione della capacità, controlla la colonna Suggerimenti.

I siti con la dicitura Esamina limiti sito sono quelli candidati per la riallocazione della capacità. Quando riallochi la capacità, tieni presente quanto segue:

- Fai clic sul nome del sito per aprire la pagina Metriche capacità per una visualizzazione più dettagliata.
- Per il sito specifico, fai clic sul menu Azioni e seleziona Personalizza limiti sito. Per maggiori informazioni, consulta [Capacità gestita in Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/cloud_manager_capacity.htm#allocate).

Per i siti con la dicitura Riduci limiti sito, è necessario ridurre i limiti di capacità evidenziati. Per maggiori informazioni, consulta [Capacità gestita in Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/cloud_manager_capacity.htm#reduce_limits). Per ridurre i limiti di capacità, consulta [Capacità gestita in Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/cloud_manager_capacity.htm#allocate).