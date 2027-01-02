---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5a99b00a92825111434ffaeb34bfb4b52ea487d754539bd767890f246a3cf90
title: Ricevere avvisi di Tableau Pulse
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/pulse_alerts.md
canonical_url: https://help.tableau.com/current/online/it-it/pulse_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a090afb25e87b2e8a22f804ae26415faf04eb475ddce01bc245265aadf763ae3
description: Get Tableau Pulse alerts when important changes happen to metrics that you follow.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Ricevere avvisi di Tableau Pulse

Tableau Pulse ti avvisa quando una metrica che segui attraversa un intervallo di soglia sfavorevole o ha una nuova tendenza sfavorevole. Questi avvisi vengono visualizzati nella tua e-mail e nei riepiloghi di Slack e inviati come notifiche sui dispositivi mobili, in modo che tu non perda modifiche importanti ai tuoi dati. Se la frequenza dei riepiloghi è stata impostata su settimanale o mensile, Tableau Pulse invia una notifica tramite e-mail e un messaggio Slack contenenti eventuali avvisi rilevati nei giorni in cui non si riceve un riepilogo.

## Come Tableau Pulse identifica gli avvisi

Una volta ogni 24 ore, Tableau Pulse verifica la presenza di avvisi. Questo controllo avviene contemporaneamente alla generazione da parte di Tableau Pulse delle e-mail e dei riepiloghi di Slack. Se viene individuato un avviso relativo a una soglia o una tendenza, nel riepilogo di quel giorno viene incluso un avviso. Se non è prevista la ricezione di un riepilogo quel giorno, Tableau Pulse invia un'e-mail di avviso e un messaggio di Slack. Queste e-mail fuori ciclo vengono inviate alla stessa ora del giorno in cui vengono normalmente inviati i riepiloghi. Per le successive 24 ore viene inoltre visualizzato un badge di avviso nella scheda della metrica interessata e nella pagina Esplorazione delle informazioni dettagliate di tale metrica, fino alla successiva verifica da parte di Tableau Pulse della presenza di avvisi.

### Avvisi di soglia superata

Per le metriche per cui è definito un intervallo di soglie sfavorevole, Tableau Pulse ti avvisa quando il valore aggregato della metrica attraversa l'intervallo sfavorevole. Il valore della metrica aggregata è il valore per l'intero intervallo di tempo che si riferisce all'ambito della metrica, ad esempio la somma di una misura per il mese. Questo valore aggregato viene visualizzato nella parte superiore della scheda della metrica e nella pagina Esplorazione delle informazioni dettagliate. Alcune metriche hanno grafici che mostrano valori non cumulativi. Se uno dei valori non cumulativi supera l'intervallo di soglia sfavorevole, non viene attivato un avviso, a meno che tale modifica non causi l'ingresso del valore aggregato nell'intervallo sfavorevole.

Tableau Pulse ti avvisa solo quando la metrica attraversa inizialmente l'intervallo sfavorevole. Non continuerai a ricevere notifiche finché il valore rimane nell'intervallo sfavorevole. Tuttavia, se il valore aggregato torna in un intervallo favorevole e quindi attraversa di nuovo un intervallo di soglia sfavorevole, riceverai un altro avviso.

### Avvisi di cambiamento di tendenza

La piattaforma per le informazioni dettagliate di Tableau Pulse monitora le metriche per rilevare modifiche significative apportate ai dati. L’avviso di cambiamento di tendenza è uno dei tipi di informazioni dettagliate cercate dalla piattaforma per informazioni dettagliate. Per maggiori informazioni sulle informazioni dettagliate di Tableau Pulse, consulta [Piattaforma per le informazioni dettagliate e tipi di informazioni dettagliate in Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_insights_platform_insight_types.htm).

Viene attivato un avviso di cambiamento di tendenza se è presente una nuova tendenza sfavorevole per una metrica.

- Perché sia considerata nuova, una tendenza deve variare in modo significativo dalla tendenza attuale. Questo cambiamento potrebbe essere l’accentuazione, l’appiattimento o l’inversione della tendenza precedente.
- Per determinare se il valore in aumento o in diminuzione è sfavorevole, è necessario impostare un sentiment nella definizione della metrica.
- Il cambiamento di tendenza deve essere riscontrato in almeno tre periodi. Un cambiamento riscontrato in un solo giorno da una direzione favorevole a una sfavorevole non costituisce una tendenza.

Tableau Pulse ti avvisa solo il giorno in cui la tendenza viene identificata inizialmente. Non riceverai altri avvisi finché non si verificano nuovi cambiamenti della stessa tendenza. Quando identifica le tendenze, la piattaforma per informazioni dettagliate tiene conto dei modelli presenti nei dati. Pertanto non ricevi avvisi per le variazioni stagionali previste.

Nella pagina di una metrica seleziona il badge di cambiamento della tendenza, quindi seleziona Vai a informazioni dettagliate per visualizzare i dettagli sulla tendenza.

![Badge di cambiamento della tendenza](/tableau/current/it-it/online/it-it/Img/pulse_trend_change_badge.png)

Esplora il grafico relativo alle informazioni dettagliate per visualizzare i punti dati che costituiscono la tendenza sfavorevole.

![Grafico di cambiamento della tendenza](/tableau/current/it-it/online/it-it/Img/pulse_trend_change_chart.png)

## Visualizzare nuovi avvisi

Gli avvisi vengono visualizzati nelle e-mail e in Slack, sulle metriche che segui e come notifiche sui dispositivi mobili.

<table class="table--plain"><thead><tr><th width="30%">Posizione</th><th>Descrizione dell'avviso</th></tr></thead><tbody><tr><td>Riepiloghi tramite e-mail e Slack</td><td>Gli avvisi sono elencati nella parte superiore del riepilogo. Gli avvisi visualizzati in un riepilogo sono quelli rilevati al momento della generazione del riepilogo. Gli avvisi non vengono aggregati in riepiloghi settimanali o mensili.</td></tr><tr><td>E-mail e Slack</td><td>Se Tableau Pulse rileva avvisi in un giorno in cui non è prevista la ricezione di un riepilogo, riceverai una notifica via e-mail e un messaggio Slack con tali avvisi.</td></tr><tr><td>Home page di Tableau</td><td>Gli avvisi vengono visualizzati nel centro avvisi di Tableau Pulse nella parte superiore della home page. Gli avvisi vengono visualizzati per 24 ore, fino alla successiva verifica da parte di Tableau Pulse della presenza di nuove tendenze sfavorevoli.<p><img src="https://help.tableau.com/current/online/it-it/Img/pulse_homepage_alert_center.png" alt="Centro avvisi di Tableau Pulse"></p><p>I badge di avviso vengono visualizzati anche sulle metriche che segui. Durante l'osservazione o la ricerca di metriche che non stai seguendo non visualizzi gli avvisi relativi a queste metriche.</p></td></tr><tr><td>Tableau Mobile</td><td>Le notifiche di avvisi vengono visualizzate sul tuo dispositivo mobile se Tableau Mobile è in esecuzione sul dispositivo. Se esci completamente dall'app Tableau Mobile, non riceverai alcuna notifica. Per disattivare la notifica sul tuo dispositivo mobile, modifica le impostazioni di notifica del dispositivo per Tableau Mobile.</td></tr></tbody></table>

## Disattivare gli avvisi per una metrica

Ricevi avvisi per tutte le metriche che segui. Puoi disattivare gli avvisi per le singole metriche.

1. Apri la metrica per la quale desideri disattivare gli avvisi.
2. Seleziona il menu Azioni (⋯), quindi seleziona Disattiva avvisi.

Puoi riattivare gli avvisi selezionando il menu Azioni, quindi selezionando Attiva avvisi.

## Controllare se Tableau Pulse verifica le variazioni di soglia e di tendenza

In Tableau Pulse non è disponibile una configurazione separata per gli avvisi. Se per una metrica è definito un intervallo di soglie sfavorevoli, Tableau Pulse avvisa quando la metrica attraversa l'intervallo sfavorevole.

La generazione di informazioni dettagliate per le nuove tendenze e la visualizzazione delle nuove tendenze sfavorevoli come avvisi per i follower da parte di Tableau Pulse sono controllate dall'impostazione delle informazioni dettagliate Avviso di modifica delle tendenze. Per informazioni su come disattivare i tipi di informazioni dettagliate, consulta [Configurare le informazioni dettagliate](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#configure-insights).

Se disattivi questo tipo di informazioni dettagliate per una definizione di metrica, le modifiche verranno applicate a tutte le metriche basate su tale definizione. L'impostazione disattiverà anche le informazioni dettagliate sulle tendenze nella pagina Esplorazione delle informazioni dettagliate di tali metriche. Non esiste un modo per disattivare l'avviso senza disattivare le informazioni dettagliate.

La disattivazione del tipo di informazioni dettagliate non rimuove immediatamente l'avviso dalle metriche interessate. Gli avvisi vengono rimossi la volta successiva che Tableau Pulse verifica la presenza di avvisi e genera riepiloghi, fino a 24 ore dopo.