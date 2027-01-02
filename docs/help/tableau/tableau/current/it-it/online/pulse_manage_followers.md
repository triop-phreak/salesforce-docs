---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ff2ffd84ebbf6c0bc76f2361b6657bc782500a8cfad4a215b6be2624dcbdd1b
title: Seguire le metriche e gestire i follower in Tableau Pulse
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/pulse_manage_followers.md
canonical_url: https://help.tableau.com/current/online/it-it/pulse_manage_followers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34c135028da16f748cec8dad3673c05f60a094f68dd00e99c42bc634af89bf2b
description: How to add and remove followers for metrics in Tableau Pulse.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Seguire le metriche e gestire i follower in Tableau Pulse

Puoi tenere traccia delle metriche di Tableau Pulse seguendole. I follower sono specifici di ciascuna metrica, non di una definizione di metrica. In questo modo, puoi seguire le metriche nell’ambito del tuo ruolo e ricevere solo le informazioni dettagliate pertinenti. Ogni volta che filtri una metrica, crei una nuova metrica, a meno che una metrica con quell’insieme univoco di filtri non esista già. I follower non vengono trasferiti dalla metrica precedente che stavi visualizzando, pertanto devi seguire la nuova metrica. Per informazioni sulla creazione di metriche, consulta [Creare le metriche](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#create-metrics).

## Seguire le metriche

1. Apri la metrica di cui desideri tenere traccia.
2. Seleziona Segui. Puoi anche selezionare il menu Altre azioni (...) dalla scheda di una metrica e scegliere Segui.

Visualizzerai questa metrica nella home page di Tableau Pulse e nei riepiloghi. Per informazioni sulla configurazione dei riepiloghi, consulta [Gestire il riepilogo di Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_explore_metrics.htm#manage-digest).

Quando segui due o più metriche, Tableau Pulse ti fornisce in breve le relative informazioni dettagliate nei riepiloghi e nella home page di Tableau Pulse perché tu possa disporre rapidamente degli aggiornamenti più recenti. Perché questi riepiloghi possano essere visualizzati, l’amministratore di Tableau deve attivare l’impostazione del sito relativa ai riepiloghi delle informazioni dettagliate. Per maggiori informazioni, consulta [Attivare i riepiloghi delle informazioni dettagliate sulle metriche](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#pulse-insight-summaries).

## Smettere di seguire le metriche

1. Apri la metrica che non desideri più seguire.
2. Seleziona Seguite. Puoi anche selezionare il menu Altre azioni (...) dalla scheda di una metrica e scegliere Non seguire più.

Quando smetti di seguire una metrica, questa non viene più visualizzata nella home page di Tableau Pulse o nei riepiloghi. Se segui una metrica e fai parte di un gruppo di utenti, non puoi smettere di seguire la metrica individualmente. Il gruppo deve essere rimosso dall’elenco dei follower. Per maggiori informazioni, consulta [Rimuovere i follower](#remove).

## Aggiungere i follower

È possibile aggiungere altri utenti o gruppi come follower a una metrica.

1. Apri la metrica a cui vuoi aggiungere i follower.
2. Seleziona il pulsante Follower.
3. Nella casella di ricerca inserisci il nome dell’utente o del gruppo da aggiungere.
4. Seleziona Aggiungi.

Se aggiungi a una metrica alcuni utenti come parte di un gruppo, tali utenti non potranno rimuoversi singolarmente. Se vuoi che gli utenti abbiano il controllo sulle metriche che seguono, aggiungili singolarmente.

## Rimuovere i follower

1. Apri la metrica da cui vuoi rimuovere i follower.
2. Seleziona il pulsante Follower.
3. Accanto al nome del follower, seleziona Rimuovi.

I follower non ricevono una notifica se vengono rimossi da una metrica, quindi fai attenzione quando rimuovi gruppi di follower. Se gli utenti di un gruppo ricevono da Tableau Pulse più riepiloghi di quanti ne desiderino, possono disattivarli per un canale o diminuirne la frequenza modificando le proprie preferenze. Gli utenti possono anche disattivare gli avvisi relativi a singole metriche. Per maggiori informazioni, consulta [Gestire il riepilogo di Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_explore_metrics.htm#manage-digest) e [Disattivare gli avvisi per una metrica](https://help.tableau.com/current/online/it-it/pulse_alerts.htm#turn-off).