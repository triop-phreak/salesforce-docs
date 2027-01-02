---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5f4b510649ee3a9c68ff518025ff05046eff5571b085fd050551d620c9a7d43
title: Esplorare le metriche con Tableau Pulse
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/pulse_explore_metrics.md
canonical_url: https://help.tableau.com/current/online/it-it/pulse_explore_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a71229f81996eae4c5d8a6e3522e793d81892a154c25c59c767072140beabb46
description: Explore Tableau Pulse metrics, adjust time ranges, apply filters, and follow metrics.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Esplorare le metriche con Tableau Pulse

Tableau Pulse ti consente di prendere decisioni basate sui dati direttamente nel tuo flusso di lavoro inviandoti informazioni dettagliate sulle metriche che segui.Ad esempio, se crei regolarmente report su una metrica, Tableau Pulse può inviarti informazioni dettagliate sulle modifiche significative dei dati.Con Tableau Pulse, gli utenti con ruoli sul sito Creator, Explorer amministratore sito o Explorer (autorizzato a pubblicare) possono creare una definizione di metrica che fornisce i metadati per tutte le metriche correlate.Tutti gli utenti possono seguire e interagire con le metriche, che utilizzano la definizione principale e in aggiunta filtri facoltativi per definire l’ambito dei dati a seconda dei destinatari e degli scopi.Quando segui una metrica, le informazioni dettagliate sui dati vengono fornite direttamente dove lavori: tramite e-mail o in Slack.

Ogni riepilogo include informazioni dettagliate contestuali sulle metriche che segui e puoi esplorare le singole metriche per ulteriori approfondimenti.Per ulteriori informazioni su IA in Tableau, consulta [L’intelligenza artificiale generativa di Einstein per Tableau](https://help.tableau.com/current/tableau/it-it/about_tableau_gai.htm).

## Introduzione a Tableau Pulse

1. Nella home page di Tableau Cloud espandi il riquadro laterale sinistro, quindi scegli Pulse.
2. Da Tableau Pulse, [Creare metriche con Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm), se non sono ancora state create.
3. Utilizza la barra Ricerca o la scheda Esplora le metriche per trovare le metriche esistenti, quindi scegli Segui per iniziare a ricevere informazioni dettagliate sulle specifiche metriche.
4. Dal menu Altre azioni (...) di una scheda della metrica puoi gestire i follower, esaminare i dettagli o visualizzare le metriche correlate (metriche che condividono una definizione di metrica principale ma hanno filtri o contesti temporali diversi).

Per una spiegazione dettagliata e un esempio del funzionamento delle definizioni delle metriche e delle metriche, consulta [Definizioni di metrica e metriche](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#Metric).

## Esplorare le metriche in dettaglio, regolare l’intervallo di tempo o applicare filtri

Dalla pagina Esplorazione informazioni dettagliate puoi comprendere a colpo d’occhio la metrica, grazie a dati come:

- Il valore attuale della metrica.
- La variazione percentuale rispetto al periodo precedente confrontato.
- Filtri applicati alla definizione della metrica.
- Informazioni dettagliate sulla metrica.

Dalla pagina della metrica scegli Filtro per modificare il periodo di tempo preso in esame.È inoltre possibile modificare i valori filtrati applicati alla metrica.

Tutti gli utenti possono modificare i valori del filtro e seguire metriche diverse in base alla stessa definizione.Quando un utente segue una metrica, il periodo di tempo e le selezioni dei filtri vengono mantenuti nella sua home page e nei suoi riepiloghi.

La scheda Panoramica mostra un grafico a linee dell’andamento della metrica, compresa la direzione verso cui tende.Passa il puntatore del mouse su diversi punti del grafico a linee per visualizzare il valore della metrica in diversi momenti nel tempo.

![Pagina Esplorazione informazioni dettagliate con un grafico a linee delle vendite di Supermercato.](/tableau/current/it-it/online/it-it/Img/pulse_explore_insights.png)

La scheda Ripartizione illustra il contributo dei diversi valori della metrica al valore totale.Inoltre, puoi scegliere la dimensione in base alla quale visualizzare la ripartizione della metrica.Ad esempio, questa metrica visualizza la regione per impostazione predefinita, ma puoi anche ripartire la metrica per manager regionale o segmento.

![Scheda Scomposizione con un grafico a barre delle vendite di Supermercato per regione.](/tableau/current/it-it/online/it-it/Img/pulse_breakdown.png)

Se è impostato un obiettivo o una soglia dell'origine dati nella definizione di una metrica, puoi modificare i dettagli del grafico in modo da mostrare i dati relativi all'obiettivo o alla soglia per ciascun elemento che contribuisce.Per impostazione predefinita, il grafico di scomposizione mostra un confronto con i dati del periodo precedente.L'opzione per i dettagli del grafico non viene visualizzata per le metriche per cui sono impostati obiettivi o soglie manuali.

![Opzioni per i dettagli del grafico](/tableau/current/it-it/online/it-it/Img/pulse_chart_detail.png)

Tableau Pulse propone un percorso per esplorare i tuoi dati facendo emergere domande per ogni informazione dettagliata rilevata per una metrica.Quando fai clic sulle domande suggerite sui dati, le risposte vengono presentate in grafici intuitivi che includono informazioni dettagliate sui dati sottostanti.

![Un’esperienza guidata basata su domande e risposte con un grafico a barre che mostra le vendite più alte per manager regionale.](/tableau/current/it-it/online/it-it/Img/pulse_q_and_a.png)

Se non vedi le informazioni dettagliate che stai cercando, fai clic sul pulsante Chiedi a sinistra delle domande disponibili, quindi inserisci una nuova domanda sulla metrica.In base alla tua domanda, Tableau Pulse cercherà e classificherà le corrispondenze semantiche per le informazioni dettagliate rilevate per la stessa metrica che stai analizzando.Verrà quindi elencata una domanda per ogni informazione dettagliata rilevata.Le impostazioni del filtro e i dati disponibili per la metrica influiscono sulle informazioni dettagliate che Tableau Pulse può rilevare.

Quando Tableau Agent in Pulse è attivato in Tableau Pulse, puoi visualizzare le domande suggerite nella home page di Tableau Pulse in base alle metriche raggruppate per origine dati, definizione o intervallo di tempo.Selezionando una domanda verrai indirizzato a una pagina dove troverai informazioni chiave, visualizzazioni pertinenti, riferimenti alle origini e suggerimenti per domande di follow-up per aiutarti ad approfondire.Tableau Agent in Pulse si basa su IA in Tableau, quindi puoi porre domande con parole tue e otterrai risposte in linguaggio naturale sui tuoi dati.Per maggiori informazioni, consulta [Fare domande e scoprire informazioni dettagliate in Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_ask_discover_qa.htm).

## Seguire le metriche

Segui una metrica per tenerne traccia nella home page di Tableau Pulse e nei riepiloghi.Per informazioni sulle metriche seguenti, consulta [Seguire le metriche e gestire i follower in Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_manage_followers.htm).

## Condividere le metriche in Slack

Quando incolli il collegamento a una metrica in un messaggio diretto, un canale o un canvas di Slack, la metrica si apre e viene visualizzato uno snapshot, oltre al valore e al confronto, alle principali informazioni dettagliate e ad eventuali avvisi.Seleziona lo snapshot per visualizzare maggiori dettagli sulla metrica.Nello stesso riquadro dei dettagli, la scheda Conversazioni elenca tutti i thread pubblici in cui la metrica è stata condivisa in Slack.Per ottenere maggiori informazioni dettagliate sulla metrica, seleziona il collegamento per aprire la metrica in Tableau.Puoi anche selezionare il menu Altre azioni (⋮) per accedere ai collegamenti diretti con cui impostare un obiettivo o una soglia o gestire i follower della metrica.

**Nota:** per aprire il collegamento a una metrica, l’area di lavoro Slack in cui condividi la metrica deve essere connessa al tuo sito Tableau.

### Impatto dei filtri utente sulle metriche condivise

L’immagine dello snapshot della metrica mostrata nel messaggio che condividi corrisponde alla metrica effettivamente visualizzata.Se ai dati sono applicati filtri utente, gli altri utenti Slack visualizzano la tua vista filtrata dei dati.Quando un’altra persona apre il riquadro dei dettagli di una metrica, lo snapshot della metrica viene generato in base alle autorizzazioni di quella persona.Se sono applicati filtri utente e i filtri di quella persona differiscono dai tuoi, lo snapshot della metrica potrebbe essere diverso.

## Personalizzare la home page e i riepiloghi

Personalizza la home page di Tableau Pulse ordinando, raggruppando o filtrando le metriche.Ordina le metriche in base all’intervallo di tempo o a quelle seguite di recente.Raggruppa le metriche che condividono una definizione di metrica o un’origine dati.Filtra le metriche per mostrare solo i preferiti.

1. Nella home page di Tableau Pulse, seleziona Ordina per o Filtra per.
2. Seleziona come desideri ordinare o filtrare le metriche, ad esempio raggruppandole in base alla definizione di metrica.
3. Per l’ordinamento, scegli Imposta come ordine predefinito per applicarlo alla home page di Tableau Pulse, alla scheda Tableau Mobile Pulse, al riepilogo di Slack e al riepilogo e-mail.Per filtrare le metriche ricevute nei riepiloghi, consulta [Gestire il riepilogo di Tableau Pulse](#manage-digest).

Puoi anche disattivare le metriche dal riepilogo delle informazioni dettagliate senza smettere di seguire la metrica.Il riepilogo delle informazioni dettagliate viene visualizzato nella parte superiore della home page e nei riepiloghi.Le schede relative alle metriche disattivate vengono comunque visualizzate nella home page di Tableau Pulse e nei riepiloghi.

1. Apri la home page di Tableau Pulse.
2. Dalla metrica che desideri disattivare seleziona l’opzione Altre azioni (tre punti verticali).
3. Seleziona Disattiva dal riepilogo delle informazioni dettagliate.

Per riattivare una metrica, individua la metrica nella home page di Tableau Pulse e seleziona l’opzione Altre azioni (tre punti verticali),quindi seleziona Includi nel riepilogo delle informazioni dettagliate.

**Nota:** il riepilogo delle informazioni dettagliate viene generato quando segui due o più metriche.Se il riepilogo delle informazioni dettagliate non viene generato, segui altre metriche o riattiva le metriche seguite.

## Gestire il riepilogo di Tableau Pulse

Puoi scegliere i canali in cui ricevere i riepiloghi di Tableau Pulse e la frequenza con cui riceverli.Per impostazione predefinita, i riepiloghi vengono inviati con cadenza settimanale.I riepiloghi includono informazioni dettagliate sulle modifiche significative dei dati e consentono di rimanere sempre aggiornati.

1. Da Tableau Pulse seleziona la tua icona utente nell’angolo in alto a destra, quindi seleziona Preferenze.
2. Scegli come desideri ricevere i riepiloghi (e-mail, Slack e Microsoft Teams).Se l’amministratore ha disattivato i riepiloghi per un determinato canale, non potrai attivare quel canale.
3. Scegli la frequenza con cui ricevere i riepiloghi (giornalieri, settimanali o mensili).
4. Scegli se ricevere tutte le metriche che segui o solo i preferiti.Questa impostazione influisce solo sulle schede delle metriche visualizzate nei riepiloghi.Continuerai a ricevere gli avvisi per tutte le metriche che segui.
5. Seleziona Salva.

I riepiloghi tramite e-mail e in Slack vengono inviati all’indirizzo e-mail associato al tuo sito Tableau.I riepiloghi di Teams vengono inviati all’account Teams che è stato associato al tuo account Tableau.Questo mapping viene eseguito dall’amministratore di Teams durante la configurazione dell’app Tableau per Microsoft 365.

Per ricevere i riepiloghi di Tableau Pulse in Slack, l’amministratore deve prima [Integrare Tableau con un’area di lavoro Slack](https://help.tableau.com/current/online/it-it/slack_admin.htm).Ricevi automaticamente i riepiloghi di Tableau Pulse nell’app Tableau per Slack.Questi riepiloghi vengono visualizzati nella scheda Messaggi dell’app Tableau per Slack.Per utilizzare tutte le funzionalità offerte dall’app Tableau per Slack, come la ricerca di visualizzazioni, la condivisione di visualizzazioni e la ricezione di notifiche, devi connettere l’app Tableau per Slack al tuo sito Tableau.Per maggiori informazioni sull’app Tableau per Slack, consulta [Ricevere notifiche, cercare e condividere utilizzando l’app Tableau per Slack](https://help.tableau.com/current/online/it-it/slack_tableau.htm).

Per ricevere i riepiloghi di Tableau Pulse in Microsoft Teams, l’amministratore deve prima configurare l’app Tableau per Microsoft 365.Inoltre, per ricevere i riepiloghi, devi aprire l’app Tableau almeno una volta e seguire almeno una metrica.Questi riepiloghi vengono visualizzati nella scheda Attività dell’app Tableau per Microsoft Teams.Per informazioni sull’accesso all’app Tableau in Teams, consulta [Usare l’app Teams](https://help.tableau.com/current/online/it-it/teams_explore.htm#explore).Per informazioni su come configurare l’app come amministratore, consulta [Configurare l’app Tableau per Microsoft 365](https://help.tableau.com/current/online/it-it/teams_set_up.htm).

## Risolvere i problemi di Tableau Pulse

Tableau Pulse è disponibile solo in Tableau Cloud.Se non disponi di informazioni dettagliate generate dall’intelligenza artificiale nei riepiloghi di Tableau Pulse, il tuo amministratore potrebbe non aver attivato queste funzionalità per il sito.Per maggiori informazioni, consulta [Configurare il sito per Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_set_up.htm).

Verifica che i tuoi canali preferiti (e-mail, Slack e Microsoft Teams) siano attivati per ricevere il riepilogo di Tableau Pulse.I riepiloghi tramite e-mail e in Slack vengono inviati all’indirizzo e-mail associato al tuo account Tableau.Se non ricevi il riepilogo, controlla l’indirizzo e-mail associato al tuo account.I riepiloghi e-mail di Tableau Pulse potrebbero non essere formattati correttamente se utilizzi determinati client di posta elettronica, come Thunderbird o versioni precedenti di Outlook.

Puoi anche controllare le tue preferenze per Tableau Pulse, in modo da verificare che il riepilogo venga inviato con la frequenza desiderata (giornaliera, settimanale o mensile) tramite e-mail, Slack e Microsoft Teams.Se un riepilogo di Tableau Pulse non è ancora disponibile, puoi sempre visualizzare le metriche nella home page di Tableau Pulse.

Se una metrica che hai seguito non è più presente nel tuo riepilogo o nella home page di Tableau Pulse, la metrica è stata eliminata.