---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1aade41093f274f5f6508ba69fcbc41474b2089015cc56151097c4ba5337471
title: Configurazione per le metriche
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/metrics_admin.md
canonical_url: https://help.tableau.com/current/online/it-it/metrics_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ffa6b5f73d9fed43724e0bd80c958506fdcac27534939c2b4bde7e829539608e
description: Set up your site for the retired legacy metrics feature.
---
[Passa al contenuto principale](#main-content)

# Configurazione per le metriche

**Ritiro della funzionalità legacy Metriche**

La funzionalità legacy Metriche di Tableau è stata ritirata in Tableau Cloud di febbraio 2024 e Tableau Server versione 2024.2. Nell’ottobre 2023, Tableau ha ritirato la possibilità di incorporare le metriche legacy in Tableau Cloud e in Tableau Server versione 2023.3. Con Tableau Pulse abbiamo sviluppato un’esperienza migliorata per tenere traccia delle metriche e porre domande sui dati. Per maggiori informazioni, consulta [Creare metriche con Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm) per conoscere la nuova esperienza e [Creare metriche e risolverne i problemi (ritirato)](https://help.tableau.com/current/online/it-it/metrics_create.htm) per informazioni sulla funzionalità ritirata.

Le metriche sono un tipo di contenuto di Tableau che tiene traccia del valore di una misura aggregata, come la somma delle vendite. Poiché le metriche vengono aggiornate di frequente e mostrano il proprio valore corrente in un formato facilmente visualizzabile, sono utili per il monitoraggio dei dati. Per maggiori informazioni sul modo in cui gli utenti possono utilizzare le metriche, consulta [Creare metriche e risolverne i problemi (ritirato)](https://help.tableau.com/current/online/it-it/metrics_create.htm).

## Assicurarsi che gli utenti possano creare metriche

Quando le metriche sono abilitate per un sito, tutti gli utenti con un ruolo del sito Creator o Explorer (autorizzato a pubblicare) possono creare metriche, se dispongono delle autorizzazioni corrette.

Le metriche vengono create dalle viste esistenti in un sito Tableau. Per garantire che gli utenti possano creare le metriche in una vista, verifica quanto segue:

- Gli utenti dispongono della funzionalità di autorizzazione Crea/Aggiorna metrica per la cartella di lavoro a cui appartiene la vista. Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/online/it-it/permissions.htm).
- La password per l’origine dati è incorporata, se necessario. Per maggiori informazioni, consulta [Modificare le connessioni su Tableau Cloud](https://help.tableau.com/current/online/it-it/to_connections_modify.htm).

## Disabilitare le metriche per un sito

Le metriche sono abilitate in tutti i siti per impostazione predefinita. Puoi disabilitare le metriche a livello di singolo sito.

1. Nel sito in cui desideri disabilitare le metriche, nel pannello di navigazione fai clic su Impostazioni.
2. In Tipo di contenuto delle metriche deseleziona Abilita metriche.
3. Fai clic su Salva.

Quando disattivi il tipo di contenuto delle metriche, le metriche non vengono più visualizzate nel sito. I dati per tutte le metriche esistenti vengono mantenuti, ma le metriche non verranno più aggiornate. Se abiliti nuovamente le metriche, tali metriche riappariranno e riprenderanno l’aggiornamento.

Puoi anche disabilitare le metriche in una specifica cartella di lavoro negando la funzionalità di autorizzazione Crea/Aggiorna metrica. Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/online/it-it/permissions.htm).

## Gestire le metriche

Anche se le metriche vengono create da una vista, non sono legate alla vista come gli avvisi o le sottoscrizioni. Ciò significa che puoi gestire le metriche in modo simile a come gestisci le cartelle di lavoro, rinominando, spostando, assegnando tag, eliminando o impostando le autorizzazioni per una metrica.

Puoi trovare le metriche da gestire esplorando la gerarchia del progetto o tramite i percorsi seguenti.

- Per visualizzare tutte le metriche in un sito: passa alla sezione Esplora, quindi seleziona Tutte le metriche.
- Per visualizzare le metriche create da tutte le viste in una cartella di lavoro: passa alla cartella di lavoro, quindi seleziona la scheda Metriche connesse.
- Per visualizzare le metriche create da una singola vista: apri la vista, quindi seleziona Controlla > Metriche dalla barra degli strumenti.

## Risolvere gli aggiornamenti delle metriche non riusciti e sospesi

Gli errori di aggiornamento delle metriche possono verificarsi per uno dei seguenti motivi.

- La vista connessa è stata eliminata o modificata.
- Sono state modificate le autorizzazioni per la vista connessa.
- La password per l’origine dati non è più incorporata o non è più valida.
- Il proprietario della metrica non dispone del ruolo del sito richiesto per aggiornare la metrica. È richiesto un ruolo del sito Creator o Explorer (autorizzato a pubblicare).
- Si è verificato un problema temporaneo di connettività, che si risolverà automaticamente.

**Nota:** se l’aggiornamento della metrica è sospeso perché il proprietario non dispone del ruolo del sito richiesto per l’aggiornamento, non potrai riprendere l’aggiornamento a meno che non modifichi il proprietario.

Per maggiori informazioni sui motivi per cui gli aggiornamenti delle metriche hanno esito negativo e sulle operazioni che gli utenti possono eseguire per correggerli, consulta [Correggere gli errori di aggiornamento](https://help.tableau.com/current/online/it-it/metrics_create.htm#fix-failing-refreshes).

Incoraggia gli utenti a sovrascrivere una metrica se la vista connessa è stata modificata in modo da impedire la riuscita dell’aggiornamento, ma la vista è ancora disponibile. Gli utenti possono sovrascrivere una metrica creando una metrica con lo stesso nome nello stesso progetto della metrica esistente.

### Ripristinare gli aggiornamenti sospesi

Se la causa dell’errore è stata corretta, ad esempio incorporando la password corretta per l’origine dati, puoi riprendere l’aggiornamento della metrica.

1. Individua la metrica interessata. Per le metriche con aggiornamenti sospesi viene visualizzato il testo Aggiornamento sospeso, anziché l’ora dell’ultimo aggiornamento, nella griglia e nella visualizzazione elenco.
2. Nel messaggio di avviso, fai clic su Riprendi aggiornamento.

Tableau tenterà di eseguire l’aggiornamento. Se il tentativo riesce, riceverai una conferma e l’aggiornamento riprenderà in base alla pianificazione. Se il tentativo ha esito negativo, l’aggiornamento rimane sospeso. L’utente o il proprietario della metrica può eliminare o sovrascrivere la metrica oppure mantenerla per fare riferimento ai dati cronologici.

## Monitorare l’attività delle metriche con le viste amministrative

Utilizza le viste amministrative per Tableau Cloud per monitorare le attività relative alle metriche.

Per monitorare le attività di aggiornamento delle metriche:

1. Nel pannello di navigazione, fai clic su Stato del sito.
2. Seleziona la dashboard Attività in background per non estrazioni.
3. Filtra le attività Trova le metriche da aggiornare o Aggiorna tutte le metriche in una vista. Per maggiori informazioni, consulta [Attività in background per non estrazioni](https://help.tableau.com/current/online/it-it/adminview_backgrnd_nonextract.htm).

Per monitorare più eventi relative alle metriche, crea una vista personalizzata utilizzando Admin Insights. Connettiti all’origine dati **TS Events** di Admin Insights e utilizza la dimensione **Event Name** per visualizzare gli eventi seguenti: Create Metric, Delete Metric, Move Metric From, Move Metric To e Update Metric. Per maggiori informazioni, consulta [Utilizzare Admin Insights per creare viste personalizzate](https://help.tableau.com/current/online/it-it/adminview_insights.htm).