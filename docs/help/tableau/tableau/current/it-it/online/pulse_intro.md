---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6d9786d3bfc3914067dd8d3d423d7a1de61c16fe25ef053221396bfbd49794b
title: Note sulla versione di Tableau Pulse
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/pulse_intro.md
canonical_url: https://help.tableau.com/current/online/it-it/pulse_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51d68e9089267ef466623684a8e6def6a50c0c9a19b3e2cdc873c14ba329db86
description: Release notes for Tableau Pulse.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Note sulla versione di Tableau Pulse

Scopri le novità delle versioni recenti di Tableau Pulse.Per informazioni generali su Tableau Pulse, consulta [Informazioni su Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_about.htm).Le note sulla versione in questa pagina si riferiscono specificamente a Tableau Pulse.Per altre funzionalità di Tableau Cloud, consulta [Note sulla versione di Tableau Cloud](https://help.tableau.com/current/online/it-it/whatsnew_online.htm).

## Note sulla versione

### Elementi aggiunti il 23 ottobre 2026

#### Chiedere a Tableau Agent in Pulse informazioni su qualsiasi data nei tuoi dati (è richiesto Tableau+ o Prova l’IA)

Che tu chieda informazioni relative a tre giorni fa o a tre anni fa, Tableau Agent in Pulse filtra i dati per rispondere alla tua domanda senza richiedere un calendario personalizzato o un confronto.Puoi analizzare qualsiasi data presente nell’origine dati e qualsiasi data di confronto.In precedenza, potevi porre domande solo su periodi di tempo per cui erano disponibili filtri di metrica Periodo fino ad oggi, Periodo completo e Finestra mobile.

Tableau Agent in Pulse utilizza informazioni dettagliate pre-calcolate per rispondere alle tue domande su queste date. Puoi quindi avere la certezza che le informazioni dettagliate sono basate sulla stessa analisi statistica alla base di altre informazioni dettagliate di Tableau Pulse.Tuttavia, Tableau Agent in Pulse si collega a un’origine della metrica per le informazioni dettagliate solo se è possibile generare una metrica per tale periodo di tempo e questo è possibile se il periodo di tempo è allineato con i filtri disponibili per Periodo fino a oggi, Periodo completo o Finestra mobile.

Per sapere come accedere a Tableau Agent in Pulse, consulta [Porre domande con Tableau Agent in Pulse](https://help.tableau.com/current/online/it-it/pulse_ask_discover_qa.htm#quick-query).

![Tableau Agent in Pulse che confronta la quota di mercato di agosto e settembre con quella di giugno e luglio](/tableau/current/it-it/online/it-it/Img/pulse_agent_specific_time_period.png)

### Elementi aggiunti l’8 ottobre 2026

#### Aggiungere collegamenti ai membri della dimensione per una metrica

Per aiutare chi visualizza le metriche a ottenere maggiori informazioni o a intraprendere azioni, puoi aggiungere collegamenti ai grafici a barre che mostrano la scomposizione o le informazioni dettagliate relative alle metriche.Puoi aggiungere collegamenti alle dimensioni visualizzate in questi grafici nella fase Informazioni dettagliate quando crei o modifichi una definizione di metrica.I collegamenti che definisci possono includere dimensioni sotto forma di variabili per creare collegamenti dinamici specifici per i singoli membri della dimensione.Ad esempio, se disponi di flussi di lavoro univoci per diversi territori di prodotto, puoi inserire una variabile per indirizzare gli utenti che visualizzano le metriche al flusso di lavoro corretto per ciascun territorio.Per maggiori informazioni, consulta [Aggiungere collegamenti a dimensione](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#dimension-links).

Quando passi il puntatore del mouse su una barra di un grafico, puoi vedere se a tale membro della dimensione sono associati collegamenti.Fai clic sulla barra per accedere ai collegamenti.Se non sono presenti collegamenti per un membro della dimensione, facendo clic sulla barra accedi a una metrica filtrata in base a quel membro della dimensione.Se per un membro della dimensione sono disponibili collegamenti, sopra i collegamenti viene visualizzata un’opzione che consente di passare alla metrica filtrata.

![Collegamento a Feedback CSAT sul membro Burger per la dimensione Categoria menu](/tableau/current/it-it/online/it-it/Img/pulse_insight_link.png)

#### Ottenere un quadro completo delle tue metriche in Slack

Non devi uscire da Slack per esaminare le metriche e utilizzarle insieme ad altri utenti.Ora, quando condividi un collegamento a una metrica in Slack, quel collegamento si apre per mostrare la metrica completa, incluse le informazioni dettagliate principali ed eventuali avvisi.Seleziona la metrica per aprire ulteriori dettagli e la cronologia delle conversazioni.Nella scheda Conversazioni puoi vedere tutti i thread pubblici in cui è stato condiviso il collegamento alla metrica. In questo modo puoi rimanere aggiornato e rendere trasparenti le discussioni sui dati per tutti i membri della tua organizzazione.Per maggiori informazioni, consulta [Condividere le metriche in Slack](https://help.tableau.com/current/online/it-it/pulse_explore_metrics.htm#slack-share).

![Metrica Quota di mercato espansa in Slack con il riquadro dei dettagli aperto per mostrare i filtri, il valore, il confronto, lo stato, gli avvisi e le informazioni dettagliate](/tableau/current/it-it/online/it-it/Img/pulse_slack_unfurling.png)

### Elementi aggiunti il 26 agosto 2026

#### Ricevere riepiloghi e avvisi per le metriche in Microsoft Teams

Tableau Pulse ti consente di monitorare i dati nel tuo flusso di lavoro.Ora puoi ricevere importanti aggiornamenti sulle tue metriche in Microsoft Teams.I riepiloghi e gli avvisi di Tableau Pulse vengono visualizzati nei tuoi messaggi, quindi non devi aprire l’app per controllare l’andamento delle tue metriche.Per informazioni sull’app Tableau per Microsoft Teams, consulta [Accedere ai contenuti di Tableau in Microsoft 365](https://help.tableau.com/current/online/it-it/teams_explore.htm).

![Riepilogo di Tableau Pulse inviato come messaggio di Microsoft Teams con 3 metriche sulle vendite](/tableau/current/it-it/online/it-it/Img/pulse_teams_digest.png)

Per ricevere riepiloghi e avvisi in Microsoft Teams, devi utilizzare l’app Tableau almeno una volta e seguire almeno una metrica.Questi riepiloghi vengono inviati in base alle preferenze impostate nel sito Web di Tableau Pulse.Se desideri impostare una frequenza diversa per la ricezione dei riepiloghi, ricevere solo le metriche preferite nei riepiloghi o disattivare gli avvisi per metriche specifiche, seleziona Gestisci riepilogo per accedere al sito Web di Tableau Pulse e aggiornare le preferenze.Per maggiori informazioni, consulta [Gestire il riepilogo di Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_explore_metrics.htm#manage-digest) e [Disattivare gli avvisi per una metrica](https://help.tableau.com/current/online/it-it/pulse_alerts.htm#turn-off).

#### Organizzare le metriche con i tag

Ora puoi aggiungere fino a 10 tag a una definizione di metrica quando configuri la definizione di base.Per sapere come fare, consulta [Configurare la definizione di base](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#create).I tag che aggiungi vengono visualizzati nella definizione e nelle metriche basate su tale definizione.Con questi tag puoi ordinare le metriche e filtrare le definizioni di metrica.

Per ordinare le metriche, nella scheda Seguiti della home page di Tableau Pulse seleziona il menu Ordina per, quindi seleziona Tag.

![Metriche nella home page di Tableau Pulse ordinate in base al tag Sales Leaders](/tableau/current/it-it/online/it-it/Img/pulse_sort_tags.png)

I tag vengono visualizzati anche come filtri nella scheda Esplora le metriche nella home page di Tableau Pulse.Per filtrare le definizioni di metrica in base al tag, seleziona uno dei tag sopra l’elenco delle definizioni.

![Elenco di definizioni di metrica filtrate in base al tag Sales Leaders](/tableau/current/it-it/online/it-it/Img/pulse_browse_tags.png)

#### Chiedere a Tableau Agent in Pulse informazioni sui membri della dimensione superiori o inferiori (è richiesto Tableau+ o Prova l’IA)

Vuoi sapere quali prodotti vendono di più o quali account sono in difficoltà?Chiedi a Tableau Agent in Pulse informazioni sugli elementi che contribuiscono di più o di meno, sui detrattori o sui driver per una dimensione.Se per quella dimensione ci sono obiettivi o soglie che possono essere scomposti, puoi chiedere come si stanno comportando i membri della dimensione rispetto all’obiettivo o alla soglia.

Per impostazione predefinita, se non specifici un numero, Tableau Agent in Pulse restituisce i primi o gli ultimi 7 membri della dimensione.Puoi ottenere informazioni su un massimo di 50 membri della dimensione specificando il numero nella domanda.Per sapere come accedere a Tableau Agent in Pulse, consulta [Porre domande con Tableau Agent in Pulse](https://help.tableau.com/current/online/it-it/pulse_ask_discover_qa.htm#quick-query).

![Grafico a barre che mostra i primi 20 agenti di vendita per quota di mercato](/tableau/current/it-it/online/it-it/Img/pulse_discover_top_n.png)

#### Avviare una conversazione con Tableau Agent in Pulse da un riepilogo e-mail (è richiesto Tableau+ o Prova l’IA)

Esamina le metriche nel riepilogo e-mail selezionando le domande visualizzate accanto ai nomi dei gruppi di metriche.Queste domande consentono di aprire Tableau Agent in Pulse, dove puoi continuare la conversazione per scoprire ulteriori informazioni dettagliate su quel gruppo di metriche.Affinché queste domande vengano visualizzate nel tuo riepilogo e-mail, le metriche devono essere ordinate in base all’origine dati o alla definizione di metrica.

![Riepilogo e-mail con la domanda What’s driving these changes?Ask Tableau Agent in Pulse (Quali sono i fattori che determinano questi cambiamenti? Chiedi a Tableau Agent in Pulse).](/tableau/current/it-it/online/it-it/Img/tableau_email_digest_hook.png)

### Elementi aggiunti il 2 luglio 2026

#### Visualizzare le metriche in modalità scura

Tableau Pulse ora utilizza il tema che hai impostato per Tableau Cloud.Puoi impostare il tema nella pagina delle impostazioni dell’account Tableau Cloud.

1. Per impostare il tema, vai alla home page di Tableau Cloud.Se stai visualizzando Tableau Pulse, per tornare a Tableau Cloud seleziona l’icona a forma di freccia accanto al titolo di Tableau Pulse nell’intestazione.
2. Seleziona l’icona del tuo profilo nell’angolo superiore destro.
3. Seleziona Impostazioni account.
4. In Accessibilità per Tema, seleziona Scuro.
5. Seleziona Salva modifiche.

![Home page di Tableau Pulse che mostra le metriche in modalità scura](/tableau/current/it-it/online/it-it/Img/pulse_dark_mode.png)

#### Ottenere risposte migliorate con un upgrade di Tableau Agent in Pulse (Domande e risposte avanzate)

Tableau Agent in Pulse (precedentemente noto come Domande e risposte avanzate o Scopri) si basa ora su GPT-5.2.Questo modello linguistico di grandi dimensioni aggiornato consente a Tableau Agent in Pulse di gestire dati più complessi con maggiore precisione quando risponde alle tue domande.Per maggiori informazioni su Tableau Agent in Pulse, consulta [Fare domande e scoprire informazioni dettagliate in Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_ask_discover_qa.htm).

Il modello GPT-5.2 è stato scelto perché è il più adatto a fornire risposte affidabili per Tableau Agent in Pulse.Tieni presente che questo modello non analizza i tuoi dati.Al contrario, attinge da informazioni dettagliate precalcolate radicate nell’analisi statistica eseguita da Tableau per rispondere alle domande sulle tue metriche.

#### Scoprire chi ha modificato una definizione di metrica

La nuova etichetta Ultima modifica da mostra l’utente che ha modificato più di recente una definizione di metrica.Questa etichetta viene visualizzata nella scheda Esplora le metriche della home page, nella pagina che elenca le metriche in base a una definizione e nelle informazioni sui metadati per una metrica.

![Colonna Ultima modifica da nell’elenco delle definizioni di metrica](/tableau/current/it-it/online/it-it/Img/pulse_last_modified_browse.png)

![Ultima modifica nei metadati dei dettagli delle metriche](/tableau/current/it-it/online/it-it/Img/pulse_last_modified_details.png)

### Elementi aggiunti il 18 giugno 2026

#### Provare gratuitamente Tableau Agent in Pulse (Domande e risposte avanzate) nel tuo sito Tableau esistente

Se sei un amministratore del sito Tableau, ora puoi attivare una versione di prova di Tableau Agent in Pulse (Domande e risposte avanzate) con l’impostazione del sito Prova l’IA.Prova l’IA è l’unico modo per testare le funzionalità di intelligenza artificiale in un sito Tableau esistente.Avviare la versione di prova è semplice come attivare l’impostazione in Tableau Cloud, e non richiede di configurare un’organizzazione Salesforce.La versione di prova ha una durata di 60 giorni e puoi limitare l’accesso a Tableau Agent in Pulse (Domande e risposte avanzate) a gruppi di utenti specifici o renderlo disponibile a tutti gli utenti di un sito.Per maggiori informazioni, consulta [Provare Tableau Agent in Pulse](https://help.tableau.com/current/online/it-it/tableau_gai_trial.htm).

#### Limitare l’accesso a Tableau Agent in Pulse (Domande e risposte avanzate)

In qualità di amministratore del sito Tableau, quando attivi Tableau Agent in Pulse (Domande e risposte avanzate), puoi limitare l’accesso a gruppi di utenti specifici.Questa impostazione consente a un sottoinsieme di utenti di esplorare facilmente Tableau Agent in Pulse prima che tu lo renda accessibile a tutti gli utenti di un sito.Per informazioni su come regolare le impostazioni del sito, consulta [Attivare Tableau Agent in Pulse](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#tableau-enhancedQA-discover).

**Nota:** Domande e risposte avanzate (Scopri) è stato rinominato in Tableau Agent in Pulse.La funzionalità rimane la stessa.È cambiato solo il nome.Vedrai la modifica del nome nelle prossime versioni.

### Elementi aggiunti il 4 giugno 2026

#### Creare metriche riferite a momenti specifici per tenere traccia degli snapshot dei dati

La nuova impostazione Temporalità in una definizione di metrica prevede due opzioni: Nel tempo e Ultimo punto nel tempo.Questa impostazione controlla se il valore di una metrica è cumulativo sull’intero periodo o è uno snapshot dei dati alla data più recente.Per informazioni su come configurare la definizione di una metrica principale, consulta [Definire il valore della metrica](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#Define).

![Impostazione Temporalità nella definizione della metrica principale](/tableau/current/it-it/online/it-it/Img/pulse_point_in_time_setting.png)

Quando imposti la temporalità sull’ultimo punto nel tempo, il valore della metrica è l’aggregazione dei dati alla data più recente del periodo.Nel caso in cui i punti sul grafico della metrica rappresentino più di un giorno, il valore per ogni punto sul grafico è relativo alla data più recente del periodo rappresentato dal punto.Questa impostazione è utile per i dati per i quali non ha senso un valore cumulativo di metrica per l’intero periodo di tempo, come i dati di inventario.Sulle metriche di questo tipo viene visualizzato un badge “Ultimo punto nel tempo”.

![Badge del punto nel tempo nella pagina dei dettagli della metrica](/tableau/current/it-it/online/it-it/Img/pulse_point_in_time_badge.png)

Nel tempo è l’impostazione predefinita per la temporalità.Il valore per le metriche con temporalità Nel tempo è cumulativo per l’intero periodo di tempo e ogni punto nel grafico di una metrica non cumulativa è il valore aggregato per il periodo coperto da tale punto.Prima dell’introduzione dell’impostazione Temporalità, tutte le metriche avevano una temporalità nel tempo, a meno che non utilizzassi l’editor avanzato per calcolare una metrica punto nel tempo.

### Elementi aggiunti il 14 aprile 2026

#### Monitorare le metriche di Pulse dalla schermata Home

Per tenere d’occhio le tue metriche di Pulse preferite, aggiungi il widget Tableau alla schermata Home.Per fare in modo che il widget mostri le metriche di Pulse, dovrai aggiungere le metriche come preferite e regolare le impostazioni dell’app per consentire al widget di accedere ai tuoi dati.Per informazioni su come configurare le impostazioni e selezionare le metriche per il widget, consulta [Configurare il widget di Tableau per mostrare le metriche nella schermata Home](https://help.tableau.com/current/mobile/mobile-user/it-it/tableau_mobile_interact.htm#widget).

![Widget che mostra le metriche per il tempo di conversazione e l’attesa](/tableau/current/it-it/online/it-it/Img/pulse_mobile_widget.png)

### Elementi aggiunti il 26 marzo 2026

#### Filtrare le metriche di Pulse nelle dashboard

L’oggetto Pulse consente di aggiungere metriche alle dashboard insieme alle visualizzazioni.Ora puoi configurare l’oggetto Pulse in modo che risponda quando selezioni un filtro di input nella dashboard.Affinché l’oggetto Pulse risponda a un filtro, questo deve essere una dimensione della stessa origine dati a cui si connette la definizione di metrica e tale dimensione deve essere un filtro della metrica regolabile nella definizione di metrica.Per informazioni sulla configurazione dell’oggetto Pulse e sul funzionamento dei filtri con l’oggetto Pulse, consulta [Aggiungere metriche a una dashboard](https://help.tableau.com/current/online/it-it/pulse_dashboard.htm#dashboard-object).

![Opzione di filtro per gli oggetti dashboard di Pulse](/tableau/current/it-it/online/it-it/Img/pulse_dashboard_object_filters.png)

#### Visualizzare le metriche di Pulse nella sottoscrizione alla dashboard ed esportare immagini

Se ricevi una sottoscrizione alla dashboard contenente un’immagine o se esporti un’immagine di una dashboard, le metriche di Pulse vengono ora incluse nell’immagine della dashboard.Tieni presente che le esportazioni delle dashboard in formato PDF e PowerPoint non supportano ancora le metriche di Pulse.Per informazioni sulla sottoscrizione a una dashboard, consulta [Creare una sottoscrizione a una vista o cartella di lavoro](https://help.tableau.com/current/online/it-it/subscribe_user.htm).

![Metriche delle vendite di Pulse in un’immagine della sottoscrizione e-mail](/tableau/current/it-it/online/it-it/Img/pulse_dashboard_subscription.png)

### Elementi aggiunti il 12 marzo 2026

#### Ottenere una panoramica delle metriche con riepiloghi e-mail semplificati

Il nuovo layout dei riepiloghi e-mail di Tableau Pulse è utile per tenere rapidamente sotto controllo le tue metriche.Grazie al design compatto consente di visualizzare sullo schermo le informazioni chiave relative a un maggior numero di metriche.Per assicurarti di ricevere i riepiloghi e-mail, consulta [Gestire il riepilogo di Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_explore_metrics.htm#manage-digest).

![Un elenco compatto di metriche in un riepilogo e-mail](/tableau/current/it-it/online/it-it/Img/pulse_digest_redesign.png)

#### Approfondire le informazioni dettagliate su Domande e risposte avanzate con le visualizzazioni inline (è richiesta l’edizione in licenza di Tableau+)

Quando Domande e risposte avanzate risponde alla tua domanda, fornisce una sintesi delle informazioni dettagliate che include citazioni per ogni origine delle informazioni dettagliate.Tale sintesi è ora corredata da una visualizzazione inline proveniente dall’origine più critica delle informazioni dettagliate.In precedenza, era necessario fare clic sulle singole citazioni per visualizzare l’origine delle informazioni dettagliate.Se sono presenti più origini di informazioni dettagliate, puoi comunque fare clic sui numeri delle citazioni per visualizzare le altre origini e le relative visualizzazioni.Per informazioni sull’utilizzo di Domande e risposte avanzate, consulta [Esplorare gruppi di metriche con Tableau Agent in Pulse](https://help.tableau.com/current/online/it-it/pulse_ask_discover_qa.htm#Explore).

![Un grafico a barre inline che illustra le informazioni dettagliate sul fatturato totale](/tableau/current/it-it/online/it-it/Img/pulse_inline_viz.png)

### Elementi aggiunti il 6 febbraio 2026

#### Approfondire i dati con la massima facilità dalla home page di Tableau Pulse (è richiesta l’edizione in licenza di Tableau+)

Il nuovo pulsante Scopri con IA nella home page di Tableau Pulse ti consente di accedere rapidamente all’esperienza Domande e risposte avanzate.Domande e risposte avanzate, una funzionalità nota anche come Scopri, è un modo conversazionale basato sull’IA per analizzare i dati.Poni una domanda utilizzando il linguaggio naturale e Domande e risposte avanzate esaminerà le metriche di un gruppo per scoprire informazioni dettagliate.Perché il pulsante Analizza con l’IA venga visualizzato nella tua home page, le metriche devono essere ordinate in base all’origine dati o alla definizione.Per maggiori informazioni su Domande e risposte avanzate, consulta [Esplorare gruppi di metriche con Tableau Agent in Pulse](https://help.tableau.com/current/online/it-it/pulse_ask_discover_qa.htm#Explore).

![Pulsante Analizza con l’IA sopra un gruppo di metriche](/tableau/current/it-it/online/it-it/Img/pulse_discover_quick_query.png)

### Elementi aggiunti il 29 gennaio 2026

#### Disattivare gli avvisi per una metrica

Quando una metrica che stai seguendo passa a un intervallo di soglia sfavorevole o mostra una nuova tendenza sfavorevole, ricevi un avviso.Se non desideri ricevere avvisi per una metrica specifica, disattiva gli avvisi per tale metrica.Per disattivare gli avvisi, seleziona il menu Azioni (⋮ o ⋯) per la metrica interessata, quindi seleziona Disattiva avvisi.

![Opzione di menu Disattiva avvisi per una metrica](/tableau/current/it-it/online/it-it/Img/pulse_turn_off_alert.png)

Per visualizzare l’elenco delle metriche per cui hai disattivato gli avvisi, seleziona l’icona utente nell’angolo in alto a destra di qualsiasi pagina di Tableau Pulse.Seleziona Preferenze, quindi seleziona la scheda Avvisi.Se decidi di ricevere nuovamente gli avvisi, fai clic su una metrica di questo elenco per aprirla, seleziona il menu Azioni, quindi seleziona Attiva avvisi.

![Elenco di metriche con avvisi disattivati](/tableau/current/it-it/online/it-it/Img/pulse_alert_preferences.png)

#### Assegnare un nome personalizzato a un obiettivo o a una soglia

Se l’etichetta predefinita “obiettivo” o “soglia” non rappresenta i dati della tua organizzazione, puoi immettere un’etichetta personalizzata da mostrare a chi visualizza le metriche.Puoi impostare un’etichetta predefinita sia per gli obiettivi e le soglie origine dati che per gli obiettivi e le soglie manuali.Per informazioni sull’impostazione di obiettivi e soglie, consulta [Configurare gli obiettivi e le soglie origine dati](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#ds-goal) e [Impostare obiettivi e soglie manuali con Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_goals.htm).

![Opzione Etichetta obiettivo personalizzato](/tableau/current/it-it/online/it-it/Img/pulse_custom_goal_label.png)

Questa etichetta personalizzata viene visualizzata sull’indicatore di avanzamento dell’obiettivo o della soglia, nel grafico della metrica e nelle informazioni dettagliate.Ad esempio, un obiettivo con l’etichetta personalizzata “target” indica l’importo raggiunto del target.

![Etichetta personalizzata che mostra l’indicatore dell’importo raggiunto per l’obiettivo](/tableau/current/it-it/online/it-it/Img/pulse_custom_goal_progress.png)

#### Ottenere informazioni sulle metriche correlate con Domande e risposte avanzate (è richiesta l’edizione in licenza di Tableau+)

Ora puoi chiedere a Domande e risposte avanzate informazioni sulle somiglianze tra le metriche.La funzionalità Domande e risposte avanzate fornisce informazioni dettagliate sulla solidità e sulla direzione della correlazione, indicando se è positiva o negativa.Per accedere a domande e risposte avanzate, seleziona il pulsante Chiedi su una metrica, quindi seleziona una domanda di Domande e risposte avanzate.In alternativa, nella home page di Pulse seleziona una delle domande di Domande e risposte avanzate per un gruppo di metriche.

![Il riepilogo delle informazioni dettagliate sulle metriche correlate mostra la relazione tra COGS e il prezzo unitario dei materiali](/tableau/current/it-it/online/it-it/Img/pulse_discover_correlation.png)

Domande e risposte avanzate cerca le correlazioni solo per le definizioni di metrica per cui sono stati identificati candidati di correlazione.Perché la funzionalità Domande e risposte avanzate spieghi una correlazione, il coefficiente di correlazione deve essere almeno pari allo 0,7 e la correlazione deve verificarsi entro il periodo di tempo specifico per il quale richiedi questa informazione.Per informazioni sulla configurazione di candidati di correlazione, consulta [Configurare le informazioni dettagliate](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#configure-insights).

### Elementi aggiunti l’8 gennaio 2026

#### Monitorare se una metrica è in linea con il raggiungimento dell’obiettivo (è richiesta l’edizione in licenza di Tableau+)

Per le metriche per cui è stato impostato un obiettivo, ora puoi verificare se è previsto che la metrica raggiunga il proprio obiettivo entro la fine del periodo corrente.Lo stato relativo al raggiungimento o meno dell’obiettivo per una metrica viene visualizzato accanto all’avanzamento dell’obiettivo e tale stato è contraddistinto dal colore verde o rosso della linea della previsione nel grafico.Se non vuoi che queste informazioni vengano visualizzate per una metrica, disattiva il tipo di informazioni dettagliate Ritmo verso l’obiettivo nella definizione di metrica.Per maggiori informazioni, consulta [Configurare le informazioni dettagliate](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#configure-insights).

![Informazioni dettagliate di Ritmo verso l’obiettivo che mostrano un obiettivo in linea per il trimestre](/tableau/current/it-it/online/it-it/Img/pulse_pace_to_goal.png)

#### Tenere traccia delle metriche preferite

Se sono presenti metriche chiave che desideri monitorare, seleziona l’icona a forma di stella per aggiungerle ai preferiti.Per aggiungere una metrica come preferita, devi seguirla.

![Icona Preferita, a forma di stella, per una metrica](/tableau/current/it-it/online/it-it/Img/pulse_favorite_metric.png)

Puoi filtrare le metriche visualizzate nella home page di Tableau Pulse in modo da visualizzare solo i preferiti.Puoi anche modificare le tue preferenze per i riepiloghi in modo da mostrare solo le metriche preferite nelle e-mail e nei riepiloghi di Slack.Tieni presente che se imposti i riepiloghi in modo da mostrare solo i preferiti, riceverai comunque avvisi per tutte le metriche che segui.Per informazioni sull’impostazione delle preferenze dei riepiloghi, consulta [Gestire il riepilogo di Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_explore_metrics.htm#manage-digest).

![Opzioni Filtra per Tutte o Filtra per Preferiti per le metriche](/tableau/current/it-it/online/it-it/Img/pulse_favorite_filter.png)

### Elementi aggiunti il 18 dicembre 2025

#### Convalidare il tuo calendario personalizzato

Quando configuri un calendario personalizzato in una definizione di metrica, Tableau Pulse convalida i dati per assicurarsi che siano specificati nel formato corretto.Se il calendario personalizzato non supera questa convalida, viene visualizzato un messaggio di errore che consente di risolvere i problemi relativi al calendario.L’errore visualizzato è il primo errore rilevato da Tableau Pulse.Per informazioni sulla convalida dei campi del tuo calendario personalizzato in Tableau Pulse, consulta [Requisiti per i calendari personalizzati](https://help.tableau.com/current/online/it-it/pulse_data_source_requirements.htm#ds-requirement-calendar).

![Messaggio di errore del calendario personalizzato per un mese già in uso](/tableau/current/it-it/online/it-it/Img/pulse_custom_calendar_validation.png)

### Elementi aggiunti il 20 novembre 2025

#### Ricevere notifiche sui dispositivi mobili per modifiche importanti alle tue metriche

Tableau Mobile ora ti invia avvisi sotto forma di notifiche push quando rileva modifiche sfavorevoli alle metriche che segui,ad esempio quando una metrica passa a un intervallo di soglia sfavorevole e quando viene rilevata una nuova tendenza sfavorevole.Tocca un avviso per ulteriori informazioni su queste modifiche ai dati.

![Notifica su dispositivo mobile per una tendenza sfavorevole](/tableau/current/it-it/online/it-it/Img/pulse_mobile_push_notification.png)

Per ricevere le notifiche push, devi attivare le notifiche per l’app Tableau sul tuo dispositivo.Se hai attivato le notifiche, riceverai queste notifiche anche se l’app Tableau Mobile è chiusa.Se hai un dispositivo Android, quando installi l’app Tableau queste notifiche sono disattivate per impostazione predefinita.

##### Attivare le notifiche su Android

1. Sul tuo dispositivo Android, passa a Settings (Impostazioni) > Notifications (Notifiche) > App notifications (Notifiche app).
2. Dal menu, seleziona All apps (Tutte le app).
3. Seleziona Tableau.
4. Nelle categorie di notifica, seleziona Show unused categories (Mostra categorie inutilizzate).
5. Seleziona Other (Altro).
6. Assicurati che l’interruttore Tableau Pulse sia attivato.

##### Attivare le notifiche su iOS

1. Sul tuo dispositivo iOS, passa a Settings (Impostazioni) > Notifications (Notifiche).
2. Seleziona Tableau.
3. Assicurati che l’interruttore Allow Notifications (Consenti notifiche) sia attivato.

#### Ottenere informazioni dettagliate da Domande e risposte avanzate su obiettivi e soglie (è richiesta l’edizione in licenza di Tableau+)

Se una metrica ha un obiettivo o una soglia, Domande e risposte avanzate ora dispone di tale contesto e fornisce informazioni dettagliate sulle prestazioni dei dati rispetto all’obiettivo o alla soglia.Per accedere a domande e risposte avanzate, seleziona il pulsante Chiedi su una metrica, quindi seleziona una domanda di Domande e risposte avanzate.In alternativa, nella home page di Tableau Pulse seleziona una delle domande di Domande e risposte avanzate per un gruppo di metriche.

![Informazioni dettagliate sulla probabilità di raggiungere l’obiettivo](/tableau/current/it-it/online/it-it/Img/pulse_discover_goal.png)

#### Controllare obiettivi e soglie nella home page di Tableau Pulse

Le schede delle metriche mostrate nella scheda Seguiti della home page ora mostrano informazioni su obiettivi e soglie.A colpo d’occhio, puoi vedere le prestazioni di tutte le tue metriche sia rispetto al periodo precedente che rispetto agli obiettivi o alle soglie.

![Obiettivo per il trimestre visualizzato nella scheda di una metrica](/tableau/current/it-it/online/it-it/Img/pulse_home_card_goal.png)

#### Passare all’origine dati connessa per una metrica

Le metriche e le definizioni di metrica ora sono collegate all’origine dati a cui sono connesse, consentendoti di aprire facilmente tale origine dati in Tableau Cloud.

- In una definizione di metrica, passa alla fase di definizione di base, quindi seleziona il nome dell’origine dati.
    
    ![Collegamento all’origine dati in una definizione di metrica](/tableau/current/it-it/online/it-it/Img/pulse_definition_data_source_link.png)
- In una metrica, seleziona l’icona delle informazioni per visualizzare i metadati della metrica, quindi seleziona il nome dell’origine dati.
    
    ![Collegamento all’origine dati nella metrica](/tableau/current/it-it/online/it-it/Img/pulse_metric_data_source_link.png)

### Elementi aggiunti il 6 novembre 2025

#### Visualizzare una legenda descrittiva nei grafici

Il grafico della panoramica di una metrica ora mostra una legenda che identifica ciascuno degli elementi presenti nel grafico.La legenda è utile per individuare quali dati nel grafico sono completi, quali sono ancora in corso e quali corrispondono a una previsione, nonché eventuali obiettivi o soglie.

![Legenda del grafico con i valori completati e in corso e la previsione](/tableau/current/it-it/online/it-it/Img/pulse_legend.png)

#### Filtrare i dati con le funzioni utente nelle definizioni avanzate

Quando crei una definizione di metrica utilizzando l’editor avanzato, ora puoi aggiungere funzioni utente che filtrano i dati per utenti o gruppi specifici.Queste funzioni rappresentano un’utile alternativa se non disponi della sicurezza a livello di riga sull’origine dati a cui è collegata la definizione di metrica.Per maggiori informazioni sulla scrittura delle funzioni utente, consulta [Funzioni utente](https://help.tableau.com/current/pro/desktop/it-it/functions_functions_user.htm).

### Elementi aggiunti il 23 ottobre 2025

#### Controlla i canali in cui gli utenti possono ricevere i riepiloghi

In qualità di amministratore di Tableau Cloud, ora puoi disattivare la possibilità per gli utenti di ricevere riepiloghi e avvisi di Tableau Pulse tramite e-mail e Slack.Quando un canale viene disattivato, viene visualizzato un messaggio che informa gli utenti di tale condizione nelle preferenze di Tableau Pulse.Per maggiori informazioni, consulta [Configurare i riepiloghi](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#digest-time).

![Impostazione del sito per i canali digest](/tableau/current/it-it/online/it-it/Img/pulse_channel_setting.png)

#### Impostare il giorno in cui generare i riepiloghi

Come amministratore di Tableau Cloud, ora puoi impostare il giorno della settimana e il giorno del mese in cui vengono generati i riepiloghi settimanali e mensili.Tableau Pulse inizia a generare i riepiloghi all'ora di inizio designata in questi giorni.Per maggiori informazioni, consulta [Configurare i riepiloghi](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#digest-time).

![Impostazione del sito per la pianificazione dei riepiloghi](/tableau/current/it-it/online/it-it/Img/pulse_schedule_setting.png)

### Elementi aggiunti il 3 ottobre 2025

#### Controllare le previsioni per una metrica

Il grafico della panoramica di una metrica ora mostra una previsione dell'andamento previsto della metrica per il resto del periodo.Le previsioni sono disponibili per i siti con un'edizione in licenza di Tableau+ e vengono visualizzate solo nelle metriche con intervalli di tempo da inizio periodo.Se Tableau Pulse non è sicuro di una previsione, questa non viene visualizzata nel grafico della panoramica, ma puoi comunque utilizzare il pulsante Chiedi per visualizzare la previsione.Se non vuoi che una metrica mostri una previsione, disattiva il tipo di informazioni dettagliate di previsione nella definizione di metrica.Per maggiori informazioni sul tipo di informazione dettagliata di previsione, consulta [Tipi di informazioni dettagliate in Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_insights_platform_insight_types.htm#InsightTypesList).

![Previsione metrica per la fine del mese](/tableau/current/it-it/online/it-it/Img/pulse_forecast.png)

#### Clonare una definizione di metrica esistente

Inizia a creare una definizione di metrica clonando una definizione esistente.Quando cloni una definizione, viene trasferita tutta la configurazione della definizione originale, ad eccezione della fase di governance.La clonazione è particolarmente utile se devi impostare definizioni per misure diverse dalla stessa origine dati.Per salvare una definizione clonata, è necessario modificare uno o più filtri di misura, aggregazione, dimensione temporale o metrica regolabili in modo che la definizione clonata non sia identica alla definizione originale.Per maggiori informazioni, consulta [Clonare una definizione di metrica](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#clone).

![Pulsante Clona definizione](/tableau/current/it-it/online/it-it/Img/pulse_clone_definition.png)

#### Porre domande sui periodi di tempo progressivi con Domande e risposte avanzate

Ora puoi porre domande su cosa è successo ai tuoi dati negli ultimi 7, 14, 30, 60 o 90 giorni.In Domande e risposte avanzate verrà fornita una risposta che analizza quel periodo preciso, usando lo stesso filtro della finestra della data che puoi applicare alle metriche.Per accedere a domande e risposte avanzate, seleziona il pulsante Chiedi su una metrica, quindi seleziona una domanda di Domande e risposte avanzate.In alternativa, nella home page di Pulse seleziona una delle domande di Domande e risposte avanzate per un gruppo di metriche.Domande e risposte avanzate richiede un'edizione in licenza di Tableau+.

![Risultati di Domande e risposte avanzate per il periodo di tempo degli ultimi 14 giorni](/tableau/current/it-it/online/it-it/Img/pulse_discover_last_14_days.png)

### Elementi aggiunti il 11 settembre 2025

#### Impostare un offset data che si adatti dinamicamente ai tuoi dati

Per le metriche che coprono un intervallo di tempo da inizio periodo a oggi, il valore mostrato per una metrica è per la data odierna.Se l'origine dati per la metrica non contiene dati per oggi, il valore della metrica è null.Imposta un offset data dinamico nella definizione di metrica in modo che la metrica mostri il valore per una data nel passato anziché NULL.Con un offset dinamico, Tableau Pulse regola la serie temporale di una metrica in modo da terminare con la data più recente che contiene dati.Per maggiori informazioni, consulta [Impostare un offset data](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#date-offset).

![Impostazione del tempo di offset dinamico](/tableau/current/it-it/online/it-it/Img/pulse_dynamic_offset.png)

#### Riepilogo di Scopri più facile da leggere

Domande e risposte avanzate (Scopri) ora utilizza la formattazione intelligente del markdown per generare riepiloghi di informazioni dettagliate di facile lettura.I riepiloghi delle informazioni dettagliate generati dall'intelligenza artificiale sono strutturati automaticamente con intestazioni, elenchi puntati e riepiloghi, semplificando la scansione e la comprensione rapida delle informazioni dettagliate.

**Nota:** i controlli di formattazione personalizzati non sono attualmente supportati per le istruzioni dettagliate in Scopri.

![Riepilogo delle informazioni dettagliate di Scopri](/tableau/current/it-it/online/it-it/Img/pulse_discover_formatted_briefs.png)

### Elementi aggiunti il 28 agosto 2025

#### Mostra più elementi che contribuiscono nel grafico di scomposizione

Ti interessa sapere in che modo i diversi membri della dimensione contribuiscono a una metrica?Seleziona Mostra altro per elencare più elementi che contribuiscono nel grafico di scomposizione.Il grafico di scomposizione mostra 7 elementi che contribuiscono all'inizio e altri 7 vengono mostrati ogni volta che selezioni Mostra altro, fino a 50 elementi che contribuiscono in totale.

![Mostra il pulsante Altri elementi che contribuiscono](/tableau/current/it-it/online/it-it/Img/pulse_show_more.png)

#### Impostare l'intervallo di tempo di una metrica su una finestra temporale progressiva

Una finestra progressiva mostra i dati più recenti di 7, 14, 30, 60 o 90 giorni.Puoi anche selezionare una finestra che mostri i dati per 1 anno in mesi e che termini con il mese completo più recente.Il periodo di confronto per queste metriche segue la stessa finestra progressiva.

Per regolare l'intervallo di tempo, seleziona l'opzione Filtro su una metrica.Quando imposti questo filtro, crei una nuova metrica, se non ne esiste già una con tali filtri.Assicurati di seguire la metrica filtrata per tenerne traccia.I follower non vengono trasferiti dalla metrica precedente.

![Opzioni della finestra temporale progressiva](/tableau/current/it-it/online/it-it/Img/pulse_rolling_window.gif)

#### Utilizzare l'intelligenza artificiale generativa per porre domande quando si esplora una metrica (Tableau+)

Per qualsiasi metrica, puoi fare clic su Chiedi per porre domande utilizzando la ricerca semantica o approfondire con l'intelligenza artificiale generativa.Nella stessa interfaccia, usa Domande e risposte per trovare rapidamente informazioni attendibili oppure usa Domande e risposte avanzate (Scopri) per un'esplorazione più colloquiale e guidata da LLM nello stesso contesto.

![Domande di intelligenza artificiale generativa su una metrica](/tableau/current/it-it/online/it-it/Img/pulse_insight_ask_discover.png)

Da qualsiasi pagina dei dettagli delle metriche in Tableau Pulse, in Scopri le principali informazioni dettagliate, fai clic sul pulsante Chiedi.Immetti una domanda nella prima barra di ricerca per eseguire la ricerca semantica sulle informazioni dettagliate rilevate.Dai risultati di ricerca, fai clic su una domanda con l'icona della scintilla per utilizzare Domande e risposte avanzate con l'esplorazione guidata da LLM.Nella pagina Scopri che si apre, poni domande di follow-up sulla stessa metrica o sulle metriche correlate che segui, il tutto nello stesso flusso conversazionale.

Puoi porre domande sulle metriche che condividono la stessa origine dati.La risposta del modello LLM può variare in base ai dati disponibili e alla copertura delle informazioni dettagliate.Disponibile solo in Tableau+.

#### Il routing delle richieste al LLM con geolocalizzazione ora è supportato nell'esperienza di Domande e risposte avanzate (Scopri) e nei riepiloghi delle informazioni dettagliate

Domande e risposte avanzate (Scopri) in Tableau Pulse ora supporta il routing al LLM con geolocalizzazione tramite il gateway Einstein GPT utilizzando Azure Open AI.(È necessario Tableau+ o Einstein 1).Le richieste al LLM vengono instradate alla regione supportata più vicina in base all'organizzazione Salesforce, migliorando la latenza e supportando i requisiti di residenza dei dati.Le richieste di Scopri vengono effettuate utilizzando l'ID organizzazione Salesforce, che consente di mascherare e instradare i controlli quando viene utilizzato il diritto necessario.Anche i riepiloghi delle informazioni dettagliate in Tableau Pulse, che utilizzano gli ID organizzazione gestiti da Tableau, supportano query LLM con geolocalizzazione.

Non è richiesta alcuna configurazione manuale o selezione della regione oltre ai diritti necessari.Il mascheramento può essere controllato quando è associato a un diritto a pagamento.

Se l'area più vicina non è disponibile o è sovraccarica, il traffico torna automaticamente alla posizione di Azure OpenAI negli Stati Uniti.Il fallback da qualsiasi regione OpenAI di Azure indirizza sempre alla regione Azure OpenAI degli Stati Uniti, mai direttamente a OpenAI.Per maggiori informazioni, consulta [Geo-Aware LLM Request Routing on the Einstein Generative AI Platform](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm).

L'impostazione di fallback non può essere disabilitata.Solo i clienti di Tableau+ hanno accesso al log di controllo per vedere quando si verifica il fallback e possono ottenere i dati degli eventi di fallback dai log di controllo.

### Elementi aggiunti il 14 agosto 2025

#### Scoprire in che modo le metriche correlate sono simili o dissimili alle informazioni dettagliate Metriche correlate

Metriche correlate è un nuovo tipo di informazioni dettagliate in grado di rispondere a domande come "In che modo la soddisfazione del cliente è correlata al tempo di attesa?"Tableau Pulse ora può mostrare in che modo una metrica è simile o dissimile da un'altra metrica che è stata contrassegnata come candidata per la valutazione.

![Grafico di metrica che mostra la correlazione](/tableau/current/it-it/online/it-it/Img/pulse_insight_correlated_metric.png)

Quando modifichi una definizione di metrica, puoi scegliere fino a cinque candidati che Tableau Pulse deve prendere in considerazione per la correlazione con la metrica.Questi candidati sono definizioni di metrica che si considerano correlate alla metrica e che si prevede si muovano in modi simili o molto diversi.

![Opzioni per selezionare i candidati per la correlazione](/tableau/current/it-it/online/it-it/Img/pulse_insight_correlated_metric_candidates.png)

Per maggiori informazioni sulla configurazione di Metriche correlate, consulta [Configurare le informazioni dettagliate](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#configure-insights).

#### Restare aggiornati su informazioni dettagliate e avvisi di Tableau Pulse nell'app Tableau per Microsoft Teams

Altre funzionalità di Tableau Pulse sono ora disponibili nell'app Tableau.

- Riepilogo delle informazioni dettagliate: controlla il riepilogo delle informazioni dettagliate nella home page di Tableau Pulse per avere una panoramica delle modifiche significative apportate ai dati.
- Avvisi: visualizza gli avvisi per modifiche sfavorevoli alle metriche che segui.
- Informazioni dettagliate sulle metriche nella lingua preferita: le informazioni dettagliate mostrate per le singole metriche riflettono automaticamente la lingua impostata per Microsoft Teams.Tieni presente che il riepilogo delle informazioni dettagliate utilizza la lingua impostata per l'app Tableau, che è un'impostazione separata dall'impostazione della lingua di Microsoft Teams.

![Tableau Pulse nell'app Microsoft Teams](/tableau/current/it-it/online/it-it/Img/pulse_teams_app.png)

Per informazioni sull'app Tableau per Microsoft Teams, consulta [Guida alla configurazione: app Tableau per Microsoft Teams](https://github.com/tableau/tableau-app-msft-teams).

### Elementi aggiunti il 7 agosto 2025

#### Mostrare obiettivi o soglie nel grafico di scomposizione delle metriche

Nella scheda Ripartizione di una metrica puoi modificare i dettagli del grafico per mostrare i dati relativi a obiettivi o soglie.Questa opzione viene visualizzata solo se è impostato un obiettivo o una soglia dell'origine dati nella definizione di una metrica.Puoi disattivare questa opzione modificando le informazioni dettagliate Ripartizione obiettivi e soglie nelle impostazioni delle informazioni dettagliate per una definizione di metrica.Per informazioni sulla regolazione delle informazioni dettagliate, consulta [Configurare le informazioni dettagliate](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#configure-insights).Per maggiori informazioni sui dettagli delle metriche, consulta [Esplorare le metriche in dettaglio, regolare l’intervallo di tempo o applicare filtri](https://help.tableau.com/current/online/it-it/pulse_explore_metrics.htm#explore-detail).

![Opzioni per i dettagli del grafico](/tableau/current/it-it/online/it-it/Img/pulse_chart_detail.png)

#### Ricevere avvisi Slack fuori ciclo

Se non hai pianificato la ricezione di un riepilogo di Slack in un giorno in cui Tableau Pulse identifica un avviso, ora ricevi un messaggio Slack con tale avviso.Tableau Pulse controlla le metriche che segui ogni 24 ore per vedere se hanno superato un intervallo di soglie sfavorevole o se c'è una nuova tendenza sfavorevole per i dati.Nei giorni in cui ricevi un riepilogo Slack, l'avviso viene visualizzato nella parte superiore del riepilogo anziché come messaggio separato.Per maggiori informazioni sugli avvisi, consulta [Ricevere avvisi di Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_alerts.htm).

![Avviso di Tableau Pulse in Slack](/tableau/current/it-it/online/it-it/Img/pulse_slack_alert.png)

### Elementi aggiunti il 24 luglio 2025

#### Ricevere avvisi relativi alle soglie

Quando una metrica che stai seguendo entra in un intervallo di soglia sfavorevole, ricevi una notifica tramite e-mail, Slack e Tableau Mobile e un avviso viene visualizzato sul sito di Tableau Pulse.Per maggiori informazioni, consulta [Ricevere avvisi di Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_alerts.htm).

![Avviso soglia superata](/tableau/current/it-it/online/it-it/Img/pulse_threshold_crossed_alert.png)

#### Impostare un intervallo di soglia sfavorevole

Definisci se una metrica deve rimanere al di sopra o al di sotto di una soglia.Puoi impostare un intervallo sfavorevole sia per le soglie dell'origine dati che per le soglie manuali.Quando il valore aggregato di una metrica entra nell'intervallo sfavorevole, Tableau Pulse genera un avviso di soglia.Per maggiori informazioni, consulta [Configurare gli obiettivi e le soglie origine dati](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#ds-goal) e [Creare un obiettivo o una soglia manuale](https://help.tableau.com/current/online/it-it/pulse_goals.htm#create-goal).

![Impostazione dell'intervallo di soglia sfavorevole](/tableau/current/it-it/online/it-it/Img/pulse_threshold_unfavorable_range.png)

#### Ricercare e ordinare le definizioni delle metriche

Nella scheda Esplora le metriche seleziona l'icona di ricerca per cercare nell'elenco delle definizioni di metrica.Seleziona le intestazioni di colonna Certificato, Definizione di metrica o Metriche per ordinare in base a queste colonne.

![Ricerca definizioni di metrica](/tableau/current/it-it/online/it-it/Img/pulse_search_definitions.png)

### Elementi aggiunti il 10 luglio 2025

#### Scoprire informazioni dettagliate su più metriche con l’analisi tra metriche

Il servizio Domande e risposte avanzate (Scopri) ora supporta l’analisi tra metriche, che consente di confrontare metriche affiancate e far emergere modelli significativi.Può evidenziare gli elementi che contribuiscono condivisi, rilevare quando le tendenze si spostano insieme o in direzioni opposte, contrassegnare le entità che risultano outlier in più metriche e identificare le metriche combinate che sono al di sopra o al di sotto degli intervalli previsti, il tutto in un’unica risposta in linguaggio naturale.Per maggiori informazioni, consulta [Fare domande e scoprire informazioni dettagliate in Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_ask_discover_qa.htm).

### Elementi aggiunti il 5 giugno 2025

#### Rimanere aggiornati con le e-mail di avviso fuori ciclo

Tableau Pulse ora invia un'e-mail se identifica avvisi in un giorno in cui non è pianificata la ricezione di un riepilogo.In precedenza, gli avvisi venivano inviati solo come parte dei riepiloghi.Se la frequenza dei riepiloghi è stata impostata su settimanale o mensile, non si ricevono notifiche via e-mail sugli avvisi trovati nei giorni in cui non viene visualizzato un riepilogo.Per maggiori informazioni, consulta [Ricevere avvisi di Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_alerts.htm).

![E-mail di avviso di Tableau Pulse](/tableau/current/it-it/online/it-it/Img/pulse_alert_email.png)

### Elementi aggiunti il 22 maggio 2025

#### Configurare le soglie per le metriche

Misura le prestazioni di una metrica rispetto a un valore di soglia impostando un'origine dati o una soglia manuale.Le soglie origine dati sono valori dinamici impostati su una definizione di metrica.Le soglie manuali sono un singolo valore statico impostato su una singola metrica.Chiunque visualizzi una metrica vede il valore di soglia.Per maggiori informazioni, consulta [Configurare gli obiettivi e le soglie origine dati](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#ds-goal) e [Impostare obiettivi e soglie manuali con Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_goals.htm).

![Soglia impostata su una metrica](/tableau/current/it-it/online/it-it/Img/pulse_threshold.png)

### Elementi aggiunti il 7 maggio 2025

#### Impostare un calendario personalizzato

Se il calendario gregoriano standard non è adatto ai dati della tua organizzazione, imposta un calendario personalizzato.Ora hai la flessibilità di configurare calendari come un calendario 4-5-4 per la vendita al dettaglio.Tableau Pulse aggrega i dati delle metriche per diversi intervalli di tempo e periodi di confronto in base al calendario personalizzato.Per maggiori informazioni, consulta [Impostare un calendario personalizzato](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#custom-calendar).

![Impostazioni del calendario personalizzate](/tableau/current/it-it/online/it-it/Img/pulse_custom_calendar.png)

#### Porre domande basate sui membri della dimensione in Domande e risposte avanzate (Scopri)

Consenti agli utenti di seguire liberamente la loro curiosità, esplorando diverse regioni, segmenti o periodi di tempo, il tutto mediante il linguaggio naturale in Domande e risposte avanzate (Scopri).Scopri ora può gestire domande che filtrano le metriche in base ai valori delle dimensioni (regione, prodotto, segmento) o confrontare i membri della dimensione (confronto tra ovest e est) per individuare modelli significativi.

Ad esempio, puoi chiedere "Mostra vendite per la California" o "Confronta APAC ed EMEA" per espandere automaticamente la tua esplorazione all'insieme completo di metriche compatibili.Per maggiori informazioni, consulta [Fare domande e scoprire informazioni dettagliate in Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_ask_discover_qa.htm#top).

![La pagina Scopri con una domanda sui membri della dimensione per definire l'ambito del contesto](/tableau/current/it-it/online/it-it/Img/pulse_discover_dimension_question.png)

#### Porre domande e ottenere risposte nella lingua preferita con Domande e risposte avanzate (Scopri)

La funzionalità Domande e risposte avanzate (Scopri) ora supporta domande e risposte multilingue, in linea con le lingue supportate da Tableau Cloud.Le domande suggerite, le domande di follow-up e i riepiloghi delle informazioni dettagliate si adattano all’impostazione della lingua del sito.Scopri rileva la lingua di input quando poni domande e restituisce risposte LLM in quella lingua, anche se è diversa dalla lingua del sito o dei dati.I nomi e i filtri delle metriche rimangono sempre nella lingua originale in cui sono stati creati per maggiore chiarezza e coerenza.Per maggiori informazioni, consulta [Supporto multilingue per domande e risposte in Tableau Agent in Pulse](https://help.tableau.com/current/online/it-it/pulse_ask_discover_qa.htm#Multilin).

![Pagina Scopri di domande e risposte avanzate con riepilogo delle informazioni dettagliate e domande in spagnolo](/tableau/current/it-it/online/it-it/Img/pulse_discover_multilingual.png)

### Elementi aggiunti il 24 aprile 2025

#### Certificare le definizioni delle metriche

Informa gli altri che una definizione di metrica è attendibile e consigliata certificandola.Viene visualizzato un badge di certificazione sulle metriche basate su definizioni certificate.Questo badge aiuta gli utenti a sentirsi sicuri di affidarsi a tali metriche per prendere decisioni aziendali.

Certifichi una definizione di metrica nella nuova fase di governance che fa parte della modifica o della creazione delle definizioni.Anche le impostazioni di autorizzazione esistenti per le definizioni di metrica sono state spostate nella fase di governance.Per maggiori informazioni, consulta [Configurare la governance](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#configure-governance).

![Interruttore definizione certificata](/tableau/current/it-it/online/it-it/Img/pulse_certified_definition.png)

### Elementi aggiunti il 10 aprile 2025

#### Personalizzare le metriche nel riepilogo delle informazioni dettagliate

Quando segui una metrica, le modifiche significative possono essere visualizzate nel riepilogo delle informazioni dettagliate nella parte superiore della home page di Tableau Pulse e nei riepiloghi in Slack e nelle e-mail.Ora puoi personalizzare ulteriormente questi riepiloghi disattivando le metriche.Quando disattivi l’audio di una metrica, le informazioni dettagliate su quella specifica metrica vengono rimosse dal riepilogo senza smettere di seguire la metrica.Per maggiori informazioni, consulta [Personalizzare la home page e i riepiloghi](https://help.tableau.com/current/online/it-it/pulse_explore_metrics.htm#Grouping).

### Elementi aggiunti il 27 marzo 2025

#### Impostare una data di confronto personalizzata per le metriche

Per le metriche filtrate per oggi o ieri, un confronto personalizzato sostituisce il confronto con il giorno precedente o lo stesso giorno di un anno fa.Questa opzione di confronto consente di confrontare ogni anno i dati relativi a eventi che non cadono nella stessa data.Per maggiori informazioni, consulta [Impostare un confronto giornaliero personalizzato](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#custom-daily).

![Confronto giornaliero personalizzato e impostazioni della data di riferimento](/tableau/current/it-it/online/it-it/Img/pulse_custom_comparison.png)

#### Scegliere il numero di posizioni decimali per i valori delle metriche

Se i dati devono essere formattati con un numero costante di posizioni decimali, puoi scegliere il numero esatto, da 0 a 5.Per impostazione predefinita, Tableau Pulse determina automaticamente il numero di posizioni decimali da visualizzare, mentre i valori più grandi mostrano meno posizioni decimali.Per maggiori informazioni, consulta [Definire le opzioni della metrica](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#options).

![Opzioni di posizione decimale da 0 a 5](/tableau/current/it-it/online/it-it/Img/pulse_decimal_places.png)

Elementi aggiunti il 13 marzo 2025

#### Scoprire più informazioni dettagliate con Domande e risposte avanzate (Tableau +)

La funzionalità di Domande e risposte avanzate (Scopri) semplifica l’esplorazione di informazioni dettagliate su gruppi di metriche aziendali critiche e consente quindi di approfondire i dati nella pagina Scopri.Quando le metriche in Tableau Pulse vengono raggruppate per origine dati, definizione o intervallo di tempo, Scopri utilizza algoritmi statistici per esaminare le metriche raggruppate e trovare informazioni dettagliate pertinenti, interessanti e adatte per l’analisi.

![Pagina Scopri in Tableau Pulse con un riepilogo delle informazioni dettagliate, origini delle metriche e una nuova domanda immessa da un utente](/tableau/current/it-it/online/it-it/Img/pulse_discover_intro.png)

L'esperienza di Domande e risposte avanzate fornisce informazioni chiave intuitive, visualizzazioni pertinenti, riferimenti alle fonti e suggerimenti per domande di follow-up per aiutarti ad approfondire.Poiché la funzionalità si basa su IA in Tableau, puoi porre domande con parole tue e otterrai risposte pertinenti e in linguaggio naturale sui tuoi dati.

La funzionalità di Domande e risposte avanzate (Scopri) è disponibile come funzionalità premium di Tableau Pulse sia sul Web che su dispositivi mobili.La funzionalità di Domande e risposte avanzate (Scopri) deve essere attivata nelle impostazioni del sito Tableau Cloud e richiede una connessione a un’organizzazione Salesforce per cui sia configurata l’intelligenza artificiale generativa Einstein per l’organizzazione Salesforce selezionata.Per maggiori informazioni, consulta [Fare domande e scoprire informazioni dettagliate in Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_ask_discover_qa.htm) e [Attivare Tableau Agent in Pulse](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#tableau-enhancedQA-discover).

#### Corrispondenze semantiche migliori in qualsiasi lingua per Domande e risposte della funzione Chiedi

Attivando questa impostazione si migliora la corrispondenza semantica per qualsiasi lingua quando si utilizza Domande e risposte della funzione Chiedi.Quando questa impostazione è attiva, il testo delle domande e delle informazioni dettagliate viene inviato a OpenAI come parte della corrispondenza semantica.Tutte le chiamate a OpenAI passano attraverso [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5).Per ulteriori informazioni, consulta [Attivare corrispondenze semantiche migliori per Domande e risposte della funzione Chiedi in Tableau](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#tableau-better-semantic-match-ask)

#### Ricevere avvisi relativi a nuove tendenze sfavorevoli

Se Tableau Pulse rileva una nuova tendenza sfavorevole nei dati per una metrica che segui, riceverai un avviso relativo a tale tendenza nella tua e-mail e nei riepiloghi di Slack.Se utilizzi Tableau Mobile, riceverai una notifica anche sul tuo dispositivo mobile.Per maggiori informazioni, consulta [Ricevere avvisi di Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_alerts.htm).

![Avviso di Tableau Mobile Pulse relativo a una nuova tendenza sfavorevole](/tableau/current/it-it/online/it-it/Img/pulse_mobile_alert.png)

#### Controllare chi può creare definizioni di metriche da una origine dati

Le origini dati dispongono di una nuova funzionalità di autorizzazione Crea definizioni di metrica.Grazie a questa funzionalità, ora puoi controllare separatamente chi può creare definizioni di metriche da un'origine dati e chi può visualizzare le metriche che utilizzano tale origine dati.Per maggiori informazioni, consulta [Autorizzazioni per la creazione di definizioni di metriche](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#permissions-create-definition).

![Autorizzazione origine dati per Crea definizioni di metrica](/tableau/current/it-it/online/it-it/Img/pulse_data_source_permission.png)

#### Regolare l’ora in cui Tableau Pulse inizia a generare riepiloghi

Gli amministratori del sito Tableau possono impostare l'ora in cui Tableau Pulse inizia a generare e-mail e riepiloghi Slack.In questo modo, se i dati vengono aggiornati in un momento specifico, i riepiloghi rifletteranno i dati più recenti.Per maggiori informazioni, consulta [Configurare i riepiloghi](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#digest-time).

![Impostazione del sito per l'ora di inizio del riepilogo](/tableau/current/it-it/online/it-it/Img/pulse_digest_site_setting.png)

#### Impostare il tipo di aggregazione per gli obiettivi origine dati

Ora puoi scegliere la modalità di aggregazione dei dati di Tableau Pulse per un obiettivo origine dati.Le misure possono essere aggregate come somma, media, mediana, massimo o minimo e le dimensioni possono essere aggregate come conteggio o conteggio valori univoci per produrre una misura.In precedenza, tutti gli obiettivi origini dati venivano aggregati come somma.Inoltre, ora è possibile impostare obiettivi origine dati per definizioni di metriche che utilizzano qualsiasi aggregazione.In precedenza, era possibile creare obiettivi origine dati solo per definizioni di metriche in cui la misura era aggregata come somma o conteggio.Per maggiori informazioni, consulta [Configurare gli obiettivi e le soglie origine dati](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#ds-goal).

![Selettore di aggregazione degli obiettivi origine dati](/tableau/current/it-it/online/it-it/Img/pulse_ds_goal_aggregation.png)

#### Creare un obiettivo origine dati avanzato

L'editor avanzato consente di creare obiettivi origini dati utilizzando il familiare ambiente di creazione di visualizzazioni di Tableau.È possibile utilizzare l'editor avanzato per creare obiettivi basati sui campi calcolati.Per maggiori informazioni, consulta [Configurare gli obiettivi e le soglie origine dati](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#ds-goal).

![Opzione obiettivo avanzato origine dati](/tableau/current/it-it/online/it-it/Img/pulse_ds_goal_advanced.png)

Elementi aggiunti a gennaio 2025

#### Obiettivi origine dati di Tableau Pulse

Quando crei o modifichi una definizione di metrica, puoi impostare un obiettivo che utilizza un campo dell'origine dati per specificare i propri valori.Questo obiettivo appare nelle metriche in base alla definizione e viene sommato in base all'intervallo di tempo di una metrica.Per ulteriori informazioni, consulta [Configurare gli obiettivi e le soglie origine dati](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#ds-goal) e [Requisiti dell’origine dati per le definizioni di metrica](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#ds-requirement-goals).

#### Tableau Pulse disponibile in 14 lingue

Tableau Pulse ora riflette la lingua e le impostazioni locali definite dall'utente su Tableau Cloud e la lingua impostata per il dispositivo su Tableau Mobile.Tableau supporta inglese (Stati Uniti), inglese (Regno Unito), olandese, francese (Francia), francese (Canada), tedesco, italiano, spagnolo, portoghese brasiliano, svedese, giapponese, coreano, cinese tradizionale, cinese semplificato e tailandese.Per maggiori informazioni, consulta [Specifiche tecniche per Tableau Cloud](https://www.tableau.com/it-it/products/techspecs).

#### Collegamenti di Tableau Pulse a contenuti correlati

Quando crei o modifichi una definizione di metrica, puoi aggiungere collegamenti a contenuti correlati.Questi collegamenti verranno visualizzati su ciascuna pagina Esplorazione delle informazioni dettagliate delle metriche.Si consiglia di includere collegamenti a dashboard, canali Slack o flussi di lavoro correlati per aiutare altri a monitorare i dati.Per maggiori informazioni, consulta [Configurare la definizione di base](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#create).

#### Nuovo stile del bordo di Tableau Pulse per l'oggetto dashboard

Quando incorpori una metrica in una dashboard, puoi selezionare l'opzione Stile Tableau Pulse in modo che l'oggetto dashboard assomigli alle schede delle metriche con angoli arrotondati in Tableau Pulse.Senza questa opzione di stile, le metriche in una dashboard sono simili ad altri oggetti dashboard senza bordo.Per maggiori informazioni, consulta [Aggiungere metriche alle dashboard e creare metriche dalle dashboard](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#dashboard-object).

Elementi aggiunti a dicembre 2024

#### Disattivare l'informazione dettagliata Valori imprevisti in Tableau Pulse

Nelle impostazioni di definizione delle metriche (scheda Informazioni), puoi disattivare l'informazione dettagliata Valori imprevisti per nascondere la descrizione del testo e l'intervallo previsto (banda ombreggiata in blu nel grafico).Per maggiori informazioni, consulta [Tipi di informazioni dettagliate in Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_insights_platform_insight_types.htm#InsightTypesList).

Elementi aggiunti a novembre 2024

#### Impostazione della classificazione personalizzata delle informazioni dettagliate in Tableau Pulse

Gli amministratori possono attivare o disattivare la classificazione delle informazioni personalizzate in Tableau Pulse nelle impostazioni del sito, indipendentemente dall'impostazione per la distribuzione di Tableau Pulse.Per ulteriori informazioni, consulta [Disattivare la classificazione personalizzata delle informazioni dettagliate](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#PersonalizedInsightRankingSet).

Elementi aggiunti a settembre 2024

#### Impostazione della valuta in Tableau Pulse

Quando imposti la definizione in modo da utilizzare il formato numerico della valuta, ora puoi impostare la valuta della nazione da utilizzare e Tableau Pulse visualizzerà quel simbolo di valuta e quel formato numerico.

### Elementi aggiunti ad agosto 2024

#### Oggetto dashboard di Tableau Pulse

Ora puoi aggiungere un oggetto metrica Pulse alle tue dashboard.Quando aggiungi questo oggetto, puoi scegliere tra metriche che sono collegate alle stesse origini dati pubblicate utilizzate dalla cartella di lavoro.Per maggiori informazioni, consulta [Aggiungere metriche alle dashboard e creare metriche dalle dashboard](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#dashboard-object).

#### Raggruppamento e ordinamento di Tableau Pulse

Personalizza la home page e i riepiloghi di Tableau Pulse raggruppando e ordinando le metriche.Ora puoi ordinare le metriche in base alla data dell'ultima osservazione oppure raggruppa le metriche che condividono una definizione di metrica o un'origine dati.Per maggiori informazioni, consulta [Personalizzare la home page e i riepiloghi](https://help.tableau.com/current/online/it-it/pulse_explore_metrics.htm#Grouping).

#### Obiettivi di Tableau Pulse

Crea un obiettivo in Tableau Pulse per monitorare i progressi di una metrica verso quell'obiettivo.Dopo aver creato un obiettivo, vedrai i tuoi progressi verso quell'obiettivo nei riepiloghi di Tableau Pulse e nella home page di Tableau Pulse.Per maggiori informazioni, consulta [Impostare obiettivi e soglie manuali con Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_goals.htm).

#### Tableau Pulse ha migliorato l'esperienza Chiedi per esplorare le informazioni dettagliate

Poni più domande su una metrica per ottenere suggerimenti su informazioni dettagliate basate sulla stessa definizione della metrica.Ora puoi inserire domande che regolano la granularità temporale e applicare filtri dimensionali per la vista della metrica corrente.Ad esempio, “Vendite in California la scorsa settimana”, “Zoom sulla tecnologia” o “Che è successo ieri?”Per ulteriori informazioni, consulta [How Tableau Pulse Approaches NLP with Q&A to Empower Everyone](https://www.tableau.com/it-it/blog/how-tableau-pulse-approaches-nlp-with-qa).

#### App Tableau Pulse per Salesforce

L'app Pulse per Salesforce collega la tua organizzazione Salesforce a Tableau, crea metriche basate sui tuoi dati Salesforce e le visualizza in Salesforce.Per maggiori informazioni, consulta [Impostare l'app Pulse per Salesforce](https://help.tableau.com/current/online/it-it/pulse_salesforce.htm).

Elementi aggiunti a luglio 2024

#### Granularità temporale minima in Tableau Pulse

Ora puoi impostare una granularità temporale minima per la definizione di una metrica, che limita gli intervalli di tempo che gli utenti possono selezionare quando filtrano per creare metriche.Ciò impedisce agli utenti di selezionare intervalli di tempo che darebbero origine a un grafico vuoto, poiché non esistono dati per tale granularità.Per maggiori informazioni, consulta [Definire il valore della metrica](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#Define).

#### Inizio della settimana di Tableau Pulse in base all’origine dati

Se l'origine dati a cui si collega una metrica ha un giorno di inizio della settimana diverso da quello predefinito (domenica), la metrica riflette quel giorno di inizio.Quel giorno appare come il primo giorno della settimana nei grafici delle metriche e nelle informazioni dettagliate che riguardano i valori settimanali.

#### Restrizione in Tableau Pulse della modifica della definizione delle metriche

Puoi limitare chi può modificare o eliminare una definizione di metrica in modo che solo utenti e gruppi specifici possano accedervi.Per maggiori informazioni, consulta [Limitare la modifica per le definizioni e gli obiettivi e le soglie manuali](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#edit-permissions).

#### Tipo di informazione dettagliata sugli outlier a livello di record di Tableau Pulse

È ora disponibile un nuovo tipo di informazioni dettagliate, gli outlier a livello di record, per aiutarti a individuare facilmente gli outlier nei tuoi dati che incidono sui valori delle metriche.Questo tipo di informazioni dettagliate mostra valori estremamente alti o bassi per una metrica, nel contesto dei valori a livello di riga della metrica in un periodo di tempo.Per maggiori informazioni, consulta [Tipi di informazioni dettagliate in Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_insights_platform_insight_types.htm#InsightTypesList).

#### Impostazione delle informazioni dettagliate sugli outlier in Tableau Pulse

Attiva o disattiva il tipo di informazioni dettagliate sugli outlier a livello di record per controllare se Tableau Pulse cerca valori estremamente alti o bassi nei tuoi dati.Per maggiori informazioni, consulta [Configurare le informazioni dettagliate](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#configure-insights).

Elementi aggiunti a giugno 2024

#### Offset data in Tableau Pulse

Ora puoi aggiungere un offset data alla definizione di metrica per modificare il punto finale della serie temporale da “Oggi” a un determinato numero di giorni nel passato.Per maggiori informazioni, consulta [Definire il valore della metrica](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#Define).

#### Miglioramenti dei filtri della metrica regolabili di Tableau Pulse

Le opzioni di filtro della metrica che è possibile selezionare ora mostrano solo i valori pertinenti quando sono stati applicati filtri di definizione a una definizione di metrica.Ad esempio, se per una definizione di metrica è impostato un filtro di definizione che limita i dati a una determinata area geografica, solo le città in tale area geografica appariranno come opzioni per i filtri della metrica regolabili.

#### Classificazione personalizzata delle informazioni dettagliate in Tableau Pulse

Migliora la tua esperienza con le informazioni dettagliate comunicando a Tableau Pulse quali ritieni più utili.Il tuo feedback “Mi piace” e “Non mi piace” sulle informazioni dettagliate influenza quali vengono visualizzate per prime.

#### Grafici di Tableau Pulse in Slack

Quando controlli il riepilogo di Tableau Pulse in Slack, ora verrà visualizzato un grafico sparkline che mostra i dati relativi al periodo.

Elementi aggiunti a marzo 2024

#### Miglioramento dei suggerimenti sulle metriche per le dashboard in Tableau Pulse

Quando esplori le metriche consigliate per le dashboard, Tableau ora mostra suggerimenti più pertinenti e informativi.Inoltre, i campi calcolati dell’origine dati ora vengono visualizzati nei suggerimenti.

#### Campi preaggregati di Tableau Pulse nelle definizioni di metrica

Quando crei una definizione, ora puoi selezionare un campo preaggregato nell’origine dati e utilizzarlo come misura.

#### Visualizzazione dei filtri applicati per le metriche in Tableau Pulse

Quando visiti la pagina Esplorazione delle informazioni dettagliate per una metrica, gli specifici filtri applicati alla metrica ora sono elencati sopra il grafico.

#### Miglioramento delle opzioni di navigazione in Tableau Pulse

L’icona di Tableau Pulse (nell’angolo superiore sinistro della pagina Esplorazione delle informazioni dettagliate) ora include opzioni a discesa per accedere alla home page di Tableau Cloud e alle metriche seguite.

#### Domande ad hoc per le informazioni dettagliate in Tableau Pulse

Nell’esperienza guidata per le informazioni dettagliate, fai clic sul pulsante Chiedi e immetti le tue domande relative alle informazioni dettagliate emerse per una metrica.Riceverai suggerimenti con corrispondenza semantica per ulteriori informazioni dettagliate.Per ulteriori informazioni, consulta [How Tableau Pulse Approaches NLP with Q&A to Empower Everyone](https://www.tableau.com/it-it/blog/how-tableau-pulse-approaches-nlp-with-qa).

Elementi aggiunti a febbraio 2024

#### Possibilità di seguire le metriche in Tableau Pulse

Puoi modificare i valori del filtro e seguire metriche diverse in base alla stessa definizione.Quando segui una metrica, il periodo di tempo e le selezioni dei filtri vengono mantenuti nella home page di Tableau Pulse e nei riepiloghi.Per maggiori informazioni, consulta [Seguire le metriche](https://help.tableau.com/current/online/it-it/pulse_explore_metrics.htm#follow).

#### Informazioni dettagliate guidate in Tableau Pulse

Tableau Pulse propone un percorso per esplorare i tuoi dati facendo emergere domande per ogni informazione dettagliata rilevata per una metrica.Quando fai clic sulle domande suggerite sui dati, le risposte vengono presentate in grafici intuitivi che includono informazioni dettagliate sui dati sottostanti.Per maggiori informazioni, consulta [Esplorare le metriche in dettaglio, regolare l’intervallo di tempo o applicare filtri](https://help.tableau.com/current/online/it-it/pulse_explore_metrics.htm#explore-detail).

#### Piattaforma per informazioni dettagliate di Tableau Pulse

La piattaforma per le informazioni dettagliate rileva automaticamente driver, tendenze, contributori e outlier per le metriche.Segnala e descrive in modo proattivo le informazioni dettagliate importanti utilizzando il linguaggio naturale e spiegazioni visive.Per maggiori informazioni, consulta [Piattaforma per le informazioni dettagliate e tipi di informazioni dettagliate in Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_insights_platform_insight_types.htm).

#### Riepiloghi delle informazioni dettagliate in Tableau Pulse

Tableau Pulse esamina le metriche che segui e sfrutta IA in Tableau per riepilogare le informazioni dettagliate più significative.I riepiloghi delle informazioni dettagliate utilizzano un modello linguistico di grandi dimensioni (LLM) per fornire una panoramica personalizzata in un linguaggio semplice.IA in Tableau si basa su Einstein Trust Layer, il che significa che consente esperienze affidabili, etiche e aperte basate sull’intelligenza artificiale senza compromettere la sicurezza e la privacy dei dati.Per maggiori informazioni, consulta [I riepiloghi delle informazioni dettagliate evidenziano le metriche di interesse](https://help.tableau.com/current/online/it-it/pulse_insights_platform_insight_types.htm#insight-summaries).

#### Livello delle metriche di Tableau Pulse

Il livello delle metriche fornisce un’unica fonte di verità per i dati.Crea definizioni di metrica per specificare i metadati principali su cui si basano le metriche, quindi regola i filtri e le opzioni temporali per creare metriche per diversi gruppi di follower.Per maggiori informazioni, consulta [Creare metriche con Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm).

#### Metriche consigliate di Tableau Pulse per le dashboard

Inizia a creare metriche selezionando le metriche consigliate visualizzate per le dashboard di Tableau.Per maggiori informazioni, consulta [Aggiungere metriche alle dashboard e creare metriche dalle dashboard](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#recommended-metrics).

#### Impostazione per la distribuzione di Tableau Pulse

Scegli se distribuire Tableau Pulse per un singolo gruppo di utenti o per tutti gli utenti del tuo sito Tableau.Per maggiori informazioni, consulta [Distribuire Tableau Pulse per il sito](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#site-setting).

#### Impostazione per i riepiloghi delle informazioni dettagliate in Tableau Pulse

I riepiloghi delle informazioni dettagliate possono essere attivati o disattivati indipendentemente dall’impostazione del sito utilizzata per distribuire Tableau Pulse.Per maggiori informazioni, consulta [IA in Tableau per Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#tableau-ai).

#### Supporto per il calendario fiscale in Tableau Pulse

Tableau Pulse rispecchia ora i calendari fiscali che sono stati impostati su un’origine dati o su campi specifici di un’origine dati.Per maggiori informazioni, consulta [Come funzionano i calendari fiscali con le metriche](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#fiscal).

#### Admin Insights in Tableau Pulse

I metadati di Tableau Pulse sono stati aggiunti alle origini dati Contenuto del sito, Utenti e Sottoscrizioni per Admin Insights.Gli amministratori possono utilizzare queste origini dati per informazioni sulle definizioni e sulle metriche di un sito.Per maggiori informazioni, consulta [Utilizzare Admin Insights per creare viste personalizzate](https://help.tableau.com/current/online/it-it/adminview_insights.htm).

#### Confronto temporale primario in Tableau Pulse

Ora puoi impostare un confronto temporale primario in una definizione di metrica. Tutte le metriche basate sulla definizione utilizzeranno tale confronto nei digest e nelle informazioni dettagliate.Per maggiori informazioni, consulta [Definire il valore della metrica](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#Define).