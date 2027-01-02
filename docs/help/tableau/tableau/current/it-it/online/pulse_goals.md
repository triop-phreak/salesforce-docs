---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60505f2ed1dffc94ca3cc97f60530015b0a870e67238593d1b9648d86517a767
title: Impostare obiettivi e soglie manuali con Tableau Pulse
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/pulse_goals.md
canonical_url: https://help.tableau.com/current/online/it-it/pulse_goals.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 98de01a14f4309c9b3a454d5aade752511f600e03bf1471e65156450d132988c
description: Set manual goals and thresholds to track metric performance in Tableau Pulse.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Impostare obiettivi e soglie manuali con Tableau Pulse

Tableau Pulse ti consente di monitorare metriche importanti e ricevere aggiornamenti direttamente dove stai lavorando: tramite e-mail o Slack. Se imposti un obiettivo o una soglia in Tableau Pulse, puoi monitorare le prestazioni di una metrica verso quel valore. Per gli obiettivi, Tableau Pulse mostra i progressi di una metrica verso quel valore obiettivo. Se le informazioni dettagliate di Ritmo verso l’obiettivo sono attivate, puoi anche verificare se si prevede che la metrica raggiunga l’obiettivo entro la fine del periodo. Per le soglie, Tableau Pulse mostra la distanza della metrica dal valore di soglia.

Esistono due modi per definire obiettivi e soglie in Tableau Pulse: come parte dell'origine dati o manualmente. Gli obiettivi e le soglie origine dati vengono impostati in base a una definizione di metrica. Questi obiettivi e soglie si basano su un campo dell'origine dati per visualizzare un valore dinamico che può essere filtrato. Per saperne di più sugli obiettivi e sulle soglie origine dati, consulta [Configurare gli obiettivi e le soglie origine dati](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#ds-goal).

Un obiettivo o una soglia manuale vengono impostati per una metrica individuale e sono costituiti da un singolo numero statico. Se imposti un obiettivo o una soglia manuale per una metrica che ha un obiettivo o una soglia origine dati, il valore manuale sostituisce il valore dell'origine dati. L'obiettivo o la soglia manuale che crei è visibile a chiunque visualizzi la metrica.

## Creare un obiettivo o una soglia manuale

Quando crei un obiettivo o una soglia manuale, questi si basano sui filtri applicati alla metrica corrente. Ad esempio, una metrica mensile ha un valore obiettivo mensile.

1. Apri una metrica dalla tua e-mail o dal riepilogo di Slack oppure dalla home page di Tableau Pulse.
2. Dall'angolo in alto a destra, seleziona il menu Azioni (...).
3. Seleziona Imposta obiettivo o soglia. Se esiste un obiettivo o una soglia origine dati, l'opzione è Sostituisci obiettivo o soglia.
4. Per Tipo, scegli se impostare un obiettivo o una soglia.
5. Immetti il valore. Puoi immettere numeri positivi, numeri negativi o 0.
6. Se stai impostando una soglia, per l'intervallo sfavorevole, seleziona se al di sopra o al di sotto della soglia è sfavorevole. L'intervallo sfavorevole è ombreggiato in rosso sul grafico delle metriche. Quando il valore aggregato della metrica rientra in questo intervallo, i follower ricevono un avviso. Per maggiori informazioni, consulta [Ricevere avvisi di Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_alerts.htm).
7. Per modificare l’etichetta dell’obiettivo o della soglia, in **Etichetta obiettivo personalizzata** immetti un nome. Questa etichetta personalizzata viene visualizzata nell’indicatore di avanzamento dell’obiettivo, nel grafico e nelle informazioni dettagliate.
8. Seleziona Salva.

Dopo aver creato un obiettivo o una soglia manuale, lo vedrai nei riepiloghi di Tableau Pulse e nella home page di Tableau Pulse.

![Una metrica Tableau Pulse che ha raggiunto il 53,6% dell'obiettivo di 30,0k. Mancano 9 giorni al raggiungimento di questo obiettivo.](/tableau/current/it-it/online/it-it/Img/Pulse_goals.png)

Per modificare il valore, torna alla pagina Esplorazione delle informazioni dettagliate, seleziona l'icona Menu (...), e seleziona Modifica obiettivo o soglia. Puoi anche selezionare Elimina dalla finestra di dialogo Imposta obiettivo o soglia manuale. La modifica o l’eliminazione modifica l’obiettivo o la soglia per tutti gli utenti che seguono quella metrica.

## Gestire chi può creare, modificare o eliminare un obiettivo o una soglia manuale

Per impostazione predefinita, tutti gli utenti possono creare, modificare o eliminare obiettivi e soglie manuali. Se hai accesso per modificare la definizione di metrica, puoi limitare chi può modificare obiettivi e soglie manuali. Per informazioni sulle impostazioni di autorizzazione per le definizioni di metriche, consulta [Limitare la modifica per le definizioni e gli obiettivi e le soglie manuali](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#edit-permissions).

## Comprendere i limiti

Non puoi impostare obiettivi o soglie manuali per le metriche filtrate fino all'ultimo periodo completo. Sono incluse le metriche con un intervallo di date di ieri, la scorsa settimana, il mese scorso, l'ultimo trimestre e l'anno scorso.

Se si modifica la definizione di una metrica, vengono aggiornate anche tutte le metriche basate su tale definizione. Ad esempio, se una definizione viene modificata per utilizzare una misura o una dimensione temporale diversa, gli obiettivi e le soglie manuali esistenti rimangono invariati, anche se i dati della metrica potrebbero essere cambiati. Esamina eventuali obiettivi o soglie manuali preesistenti per verificare che abbiano ancora senso con i dati delle metriche aggiornati.