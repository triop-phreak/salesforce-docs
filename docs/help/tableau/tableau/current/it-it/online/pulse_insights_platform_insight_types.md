---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f75dbd8e76c271088718c3b6c15c6962866139b83b4b9c956f66920f716c02d4
title: Piattaforma per le informazioni dettagliate e tipi di informazioni dettagliate in Tableau Pulse
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/pulse_insights_platform_insight_types.md
canonical_url: https://help.tableau.com/current/online/it-it/pulse_insights_platform_insight_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6bcdd61f7b3d2f593f315563f4cb9ad5a8501a370047fe238b93d192d70383d
description: Understand the insight types detected by Tableau Pulse.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Piattaforma per le informazioni dettagliate e tipi di informazioni dettagliate in Tableau Pulse

Quando crei una metrica in Tableau Pulse, ottieni automaticamente le informazioni dettagliate rilevate da Tableau Pulse per ciascuna metrica. La piattaforma Tableau Pulse per le informazioni dettagliate rileva driver, tendenze, elementi che contribuiscono e outlier per le metriche. Segnala e descrive in modo proattivo le informazioni dettagliate importanti utilizzando il linguaggio naturale e spiegazioni visive. Le informazioni dettagliate principali per ogni metrica vengono visualizzate con la metrica.

Tableau Pulse inoltre fa emergere domande per le informazioni dettagliate rilevate per una metrica. Questa esperienza guidata di domande e risposte rivela progressivamente le informazioni dettagliate nel contesto della metrica. Quando fai clic sulle domande suggerite sui dati, le risposte vengono presentate in grafici che includono informazioni dettagliate sui dati sottostanti.

Per maggiori informazioni, consulta [Tableau Pulse: risposte proattive alle domande aziendali più comuni con informazioni dettagliate automatizzate (in inglese)](https://www.tableau.com/it-it/blog/tableau-pulse-automated-business-insights) e [Come Tableau Pulse affronta l’NLP con domande e risposte per dare potere a tutti (in inglese)](https://www.tableau.com/it-it/blog/how-tableau-pulse-approaches-nlp-with-qa).

## Tipi di informazioni dettagliate rilevate da Tableau Pulse

Le domande che gli utenti in genere pongono sulle metriche possono essere raggruppate in modelli di analisi ben noti: descrittivo, diagnostico, predittivo e prescrittivo.

- Domande descrittive: cosa è successo alla metrica?
- Domande diagnostiche: perché è successo?
- Domande predittive: cosa accadrà dopo?
- Domande prescrittive: quali azioni dovrei intraprendere?

La piattaforma Tableau Pulse per le informazioni dettagliate mira ad aiutare gli utenti a rispondere alle domande descrittive di base che hanno sulle metriche, come:

- Quanto è cambiato il valore di una metrica rispetto all’ultimo periodo o allo stesso periodo dell’anno scorso?
- Qual è l’andamento di una metrica nel tempo?
- Quali membri di una dimensione contribuiscono maggiormente al valore di una metrica?
- Quali altre dimensioni stanno orientando il valore di una metrica in una direzione favorevole?

Le informazioni dettagliate di Tableau Pulse possono segnalare agli utenti le modifiche nascoste o le anomalie nelle metriche di Tableau Pulse, in modo da facilitare la diagnostica dei problemi. Ad esempio:

- Il valore della metrica è più alto o più basso del normale?
- Il valore della metrica è insolitamente concentrato in poche entità di una dimensione?
- L’andamento della metrica è cambiato di recente?
- Sono presenti record o outlier insolitamente grandi che influiscono sul valore della metrica?

## Tipi di informazioni dettagliate in Tableau Pulse

In Tableau Pulse vengono utilizzati i seguenti tipi di informazioni dettagliate:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><tbody class="table--plain"><tr><td><b>Tipo di informazioni dettagliate</b></td><td><b>Descrizione</b></td><td><b>Configurabile?</b></td></tr><tr><td><p>Modifica periodo su periodo</p></td><td><p>Mostra come è cambiata una metrica tra due periodi.</p><p>Queste informazioni dettagliate vengono visualizzate nell’ambito di ogni metrica.</p></td><td><p>Sempre attivo per impostazione predefinita</p><p>Tableau Pulse considera le informazioni dettagliate Modifica periodo su periodo per i riepiloghi delle informazioni dettagliate.</p></td></tr><tr><td>Metriche correlate (è richiesta l'edizione in licenza di Tableau+)</td><td>Mostra una relazione tra due metriche in base ai candidati considerati per la correlazione.</td><td>Può essere attivato o disattivato nella scheda Informazioni dettagliate nelle impostazioni della definizione di metrica. Richiede la selezione di un massimo di cinque possibili candidati di correlazione da confrontare con una singola definizione di metrica. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#configure-insights" target="_blank" class="xref">Configurare le informazioni dettagliate</a>.</td></tr><tr><td><p>Outlier a livello di record</p></td><td><p>Mostra valori estremamente alti o bassi per una metrica, nel contesto dei valori a livello di riga della metrica in un periodo di tempo.</p></td><td><p>Può essere attivato o disattivato nella scheda Informazioni dettagliate nelle impostazioni della definizione di metrica. Richiede la selezione di un campo identificatore del record. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#configure-insights" target="_blank" class="xref">Configurare le informazioni dettagliate</a>.</p></td></tr><tr><td><p>Previsione (è richiesta l'edizione in licenza di Tableau+)</p></td><td><p>Mostra i valori previsti per una metrica per il resto del periodo, insieme a un intervallo di confidenza di previsione. Le previsioni vengono calcolate sulla base dei dati delle metriche storiche e vengono visualizzate nel grafico di panoramica per una metrica solo se Tableau Pulse è sicuro della previsione. L'attendibilità delle previsioni è influenzata dalla qualità dei dati, dalla varianza, dall'attualità e dal numero di periodi di date da prevedere. Puoi visualizzare una previsione con un livello di confidenza basso utilizzando il pulsante Chiedi nella pagina di esplorazione delle informazioni dettagliate di una metrica.</p></td><td><p>Può essere attivato o disattivato nella scheda Informazioni dettagliate nelle impostazioni della definizione di metrica.</p></td></tr><tr><td><p>Tendenza attuale</p></td><td><p>Mostra le tendenze attuali per comunicare il tasso di variazione, la direzione e le fluttuazioni del valore della metrica.</p></td><td><p>Può essere attivato o disattivato nella scheda Informazioni dettagliate nelle impostazioni della definizione di metrica.</p></td></tr><tr><td><p>Avviso di cambiamento di tendenza</p></td><td><p>Mostra le nuove tendenze che variano in modo significativo dalla tendenza attuale. Queste informazioni dettagliate comunicano il tasso di variazione, la direzione e le fluttuazioni del valore della metrica.</p></td><td><p>Può essere attivato o disattivato nella scheda Informazioni dettagliate nelle impostazioni della definizione di metrica.</p></td></tr><tr><td><p>Valori imprevisti</p></td><td><p>Mostra quando il valore di una metrica per un determinato intervallo di tempo è superiore o inferiore all’intervallo previsto in base alle osservazioni storiche della metrica.</p></td><td><p>Può essere attivato o disattivato nella scheda Informazioni dettagliate nelle impostazioni della definizione di metrica.</p><p>Disattiva queste informazioni dettagliate per nascondere la descrizione testuale e l’intervallo previsto (banda ombreggiata in blu nel grafico) per le informazioni dettagliate Valori imprevisti.</p><p>Tableau Pulse considera le informazioni dettagliate Valori imprevisti per i riepiloghi delle informazioni dettagliate.</p></td></tr><tr><td><p>Suddivisione di obiettivi e soglie</p></td><td><p>Mostra l’avanzamento verso l'obiettivo o la soglia nel grafico di scomposizione di una metrica.</p></td><td><p>Può essere attivato o disattivato nella scheda Informazioni dettagliate nelle impostazioni della definizione di metrica.</p></td></tr><tr><td><p>Ritmo verso l’obiettivo (è richiesta l’edizione in licenza di Tableau+)</p></td><td><p>Mostra se una metrica con un’aggregazione Somma o Conteggio è in linea con il raggiungimento del proprio obiettivo entro la fine del periodo. Richiede che le informazioni dettagliate di Previsione siano attivate.</p></td><td><p>Può essere attivato o disattivato nella scheda Informazioni dettagliate nelle impostazioni della definizione di metrica. Se disattivi le informazioni dettagliate di Previsione, verranno disattivate anche quelle di Ritmo verso l’obiettivo.</p></td></tr><tr><td><p>Principali driver</p></td><td><p>Mostra i valori per i membri della dimensione che hanno subito maggiori modifiche nella stessa direzione della modifica osservata nella metrica.</p></td><td><p>Può essere attivato o disattivato nella scheda Informazioni dettagliate nelle impostazioni della definizione di metrica.</p></td></tr><tr><td><p>Principali detrattori</p></td><td><p>Mostra i valori per i membri della dimensione che hanno subito maggiori modifiche nella direzione opposta rispetto alla modifica osservata nella metrica.</p></td><td><p>Può essere attivato o disattivato nella scheda Informazioni dettagliate nelle impostazioni della definizione di metrica.</p></td></tr><tr><td><p>Avviso contributo concentrato (monopoli rischiosi)</p></td><td><p>Mostra quando un numero limitato di membri della dimensione costituisce la maggioranza (almeno il 50%) del contributo a una metrica.</p></td><td><p>Può essere attivato o disattivato nella scheda Informazioni dettagliate nelle impostazioni della definizione di metrica.</p></td></tr><tr><td><p>Elementi che contribuiscono di più</p></td><td><p>Mostra i valori più alti in una dimensione per una metrica in un determinato intervallo di tempo.</p><p>Un elemento che contribuisce di più è un membro della dimensione che si colloca nei primi N in termini di contributo al valore della metrica con ambito, aggregato in un intervallo di tempo specificato.</p></td><td><p>Sempre attivo per impostazione predefinita</p><p>Tableau Pulse utilizza le informazioni dettagliate degli elementi che contribuiscono di più nelle metriche per le ripartizioni.</p></td></tr><tr><td><p>Elementi che contribuiscono di meno</p></td><td><p>Mostra i valori più bassi in una dimensione per una metrica in un determinato intervallo di tempo.</p><p>Un elemento che contribuisce di meno è un membro della dimensione che si colloca negli ultimi N in termini di contributo al valore della metrica con ambito, aggregato in un intervallo di tempo specificato.</p></td><td><p>Può essere attivato o disattivato nella scheda Informazioni dettagliate nelle impostazioni della definizione di metrica.</p></td></tr></tbody></table>

## In che modo Tableau Pulse genera e mantiene informazioni dettagliate attendibili

Ecco alcuni modi in cui la piattaforma per le informazioni dettagliate genera informazioni aziendali automatizzate su cui gli utenti possono fare affidamento:

- Il servizio Informazioni dettagliate di Tableau Pulse inizia utilizzando modelli statistici standardizzati e deterministici per rilevare fatti relativi alle metriche la cui accuratezza è garantita. Questi fatti operano come verità fondamentali durante la generazione delle informazioni dettagliate.
- Tutte le informazioni dettagliate generate sono limitate al contesto di sicurezza dei dati (ad esempio le impostazioni per la sicurezza a livello di riga) dell’utente che ha effettuato la richiesta. Questo approccio garantisce che gli utenti possano visualizzare solo i dati per cui sono autorizzati.
- Gli analisti possono abilitare o disabilitare il rilevamento di informazioni dettagliate diverse per una metrica, in modo da poter controllare ciò che viene fornito agli utenti.

Ecco come Tableau Pulse riunisce tutto: il servizio statistico della piattaforma per le informazioni dettagliate utilizza il contesto analitico della metrica seguita o visualizzata per eseguire analisi statistiche automatiche che generano fatti sulla metrica. Questi fatti rispondono alle diverse domande utilizzando il contesto di sicurezza dei dati dell’utente.

I riepiloghi delle informazioni dettagliate vengono generati utilizzando un linguaggio naturale basato su verità statistiche. I fatti più rilevanti vengono elaborati da IA in Tableau. Questi fatti vengono utilizzati come verità fondamentali per contestualizzare la generazione del linguaggio. I fatti risultanti generati vengono raggruppati e visualizzati in diverse funzionalità in Tableau Pulse come riepiloghi delle informazioni dettagliate quando IA in Tableau è attivato per un sito.

## In che modo la piattaforma per le informazioni dettagliate determina la pertinenza

Per ridurre il rumore, Tableau Pulse mostra solo le informazioni dettagliate più rilevanti e utili ed evita di visualizzare i risultati caratterizzati da rumore o spuri. La piattaforma per le informazioni dettagliate considera i seguenti fattori per garantire che le informazioni dettagliate visualizzate dagli utenti siano pertinenti e utili:

- **Il contesto analitico per le informazioni dettagliate si basa sulla definizione della metrica di Tableau Pulse**. A differenza di altre soluzioni che cercano informazioni dettagliate in tutte le colonne dei dati, la piattaforma per le informazioni dettagliate limita la propria analisi alle misure e alle dimensioni a cui fa riferimento la definizione della metrica, come specificato dagli analisti. Inoltre, durante la generazione delle informazioni dettagliate viene preso in considerazione solo il contesto filtrato della metrica che l’utente che sta visualizzando o seguendo.
- **Le informazioni dettagliate sono classificate in base all’impatto sulla metrica**. A ogni fatto rilevato dalla piattaforma per le informazioni dettagliate viene assegnato un punteggio in base all’impatto che ha sul valore della metrica. Vengono restituiti per primi solo i fatti ritenuti statisticamente più influenti sul valore della metrica.
- **Il feedback personalizza ulteriormente le informazioni dettagliate**. Gli utenti possono fornire feedback di tipo “Mi piace” o “Non mi piace” per le informazioni dettagliate visualizzate, in modo da indicare se sono utili o meno. La piattaforma per le informazioni dettagliate apprende da questo feedback per personalizzare ulteriormente i tipi di informazioni dettagliate mostrati all’utente.
    
    **Nota**: quando l’impostazione del sito della classificazione personalizzata delle informazioni dettagliate è attivata per il tuo sito Tableau, gli utenti possono fornire un feedback positivo o negativo sulle informazioni dettagliate. Questa Impostazione è attivata per impostazione predefinita. Per ulteriori informazioni, consulta [Disattivare la classificazione personalizzata delle informazioni dettagliate](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#PersonalizedInsightRankingSet).

Se applicati in combinazione, questi fattori garantiscono che tra tutte le informazioni rilevate per una metrica, solo quelle ritenute più utili vengano mostrate agli utenti in Tableau Pulse.

## In che modo IA in Tableau evidenzia le informazioni dettagliate in Tableau Pulse

Quando le impostazioni del sito IA in Tableau richiesto sono attivate, Tableau Pulse presenta informazioni dettagliate nei riepiloghi in linguaggio naturale e in un’esperienza di esplorazione conversazionale dei dati.

### I riepiloghi delle informazioni dettagliate evidenziano le metriche di interesse

Quando i riepiloghi delle informazioni dettagliate sono attivati e tu segui due o più metriche, Tableau Pulse fornisce una panoramica per aiutarti a visualizzare le informazioni dettagliate più recenti sulle tue metriche. Questo riepilogo delle informazioni dettagliate viene visualizzato nella parte superiore dei riepiloghi e nella home page di Tableau Pulse. Per informazioni sull’attivazione dei riepiloghi delle informazioni dettagliate, consulta [Attivare i riepiloghi delle informazioni dettagliate sulle metriche](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#pulse-insight-summaries).

Tableau Pulse esamina le metriche che segui e sfrutta IA in Tableau per riepilogare le modifiche più significative. Modifica periodo su periodo e Valori imprevisti sono i tipi di informazioni dettagliate considerati per i riepiloghi delle informazioni dettagliate.

I riepiloghi delle informazioni dettagliate utilizzano un modello linguistico di grandi dimensioni per fornire una panoramica personalizzata in un linguaggio semplice. IA in Tableau si basa su Einstein Trust Layer, che consente esperienze affidabili, etiche e aperte basate sull’intelligenza artificiale senza compromettere la sicurezza e la privacy dei dati. Per maggiori informazioni, consulta [IA in Tableau per Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#tableau-ai) e [L’intelligenza artificiale generativa di Einstein per Tableau](https://help.tableau.com/current/tableau/it-it/about_tableau_gai.htm).

### Tableau Agent in Pulse presenta informazioni dettagliate pertinenti per gruppi di metriche

Quando Tableau Agent in Pulse è attivato, viene visualizzato nella home page di Tableau Pulse, raggruppando le metriche per origine dati, definizione o intervallo di tempo. Dopo aver selezionato una domanda, passerai a un pagina dove troverai informazioni chiave, visualizzazioni pertinenti, riferimenti alle fonti e domande di follow-up suggerite. Poiché la funzionalità si basa su IA in Tableau, puoi porre domande con parole tue e otterrai risposte in linguaggio naturale sui tuoi dati.

Tableau Agent in Pulse è una funzionalità di Tableau+ che deve essere attivata nelle impostazioni del sito Tableau Cloud. Per maggiori informazioni, consulta [Fare domande e scoprire informazioni dettagliate in Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_ask_discover_qa.htm) e [Attivare Tableau Agent in Pulse](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#tableau-enhancedQA-discover).