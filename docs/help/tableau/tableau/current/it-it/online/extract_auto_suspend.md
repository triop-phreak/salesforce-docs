---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: abe1138bcb073a217b9785d2ed994a668238d7e62eac70d12124ca36273ab0ba
title: Sospendere automaticamente gli aggiornamenti delle estrazioni per le cartelle di lavoro e le origini dati inattive
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/extract_auto_suspend.md
canonical_url: https://help.tableau.com/current/online/it-it/extract_auto_suspend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b043387408f1c3cf13f288d052a6ac851a991428f93e1ed87ed7bb01b53ddf4
description: Automatically suspend extract refreshes for inactive workbooks and data sources to save resources.
---
[Passa al contenuto principale](#main-content)

# Sospendere automaticamente gli aggiornamenti delle estrazioni per le cartelle di lavoro e le origini dati inattive

Per ridurre l’utilizzo delle risorse, Tableau può sospendere automaticamente le attività di aggiornamento per le cartelle di lavoro inattive e le origini dati pubblicate.Questa funzionalità si applica solo agli aggiornamenti di estrazioni complete e solo alle attività di aggiornamento eseguite con una frequenza superiore a quella settimanale.

Non si applica a:

- aggiornamenti incrementali delle estrazioni;
- attività di aggiornamento settimanali o con una frequenza inferiore;
- origini dati pubblicate aggiornate da Bridge.

Le attività di aggiornamento delle estrazioni per una cartella di lavoro inattiva vengono sospese dopo che la cartella di lavoro è rimasta inattiva per 32 giorni.

**Nota:** il supporto per la sospensione automatica degli aggiornamenti delle estrazioni per le origini dati è disponibile a partire dalla versione di luglio 2023 di Tableau Cloud.

Se si verifica uno dei seguenti eventi per una cartella di lavoro, il timer relativo all’inattività della cartella di lavoro viene reimpostato:

- Visualizzazione dei fogli della cartella di lavoro
- Un avviso basato sui dati o una sottoscrizione impostati nella cartella di lavoro
- Download della cartella di lavoro
- Spostamento della cartella di lavoro o modifica del proprietario

Per un’origine dati pubblicata, qualsiasi evento che recuperi i dati dall’origine dati causerà la reimpostazione del timer relativo all’inattività.Questi includono:

- Caricamento di una vista della cartella di lavoro connessa all’origine dati
- Visita della pagina Chiedilo ai dati dell’origine dati
- Tableau Desktop che si connette all’origine dati
- In Web authoring, apertura di una cartella di lavoro che utilizza un’origine dati pubblicata, anche senza pubblicare la cartella di lavoro
- Esecuzioni di flussi di Tableau Prep (incluse le esecuzioni pianificate di Prep Conductor) che utilizzano un’origine dati come input di flusso
- Un riepilogo delle metriche di Tableau Pulse o una vista utente che utilizza un’origine dati pubblicata
- Aggiornamenti “Esegui ora” di un’origine dati attivati dall’utente

## Notifiche

Le notifiche e-mail vengono inviate al proprietario della cartella di lavoro o dell’origine dati con la cadenza seguente:

- Tre giorni prima della sospensione della pianificazione aggiornamento delle estrazioni
- Quando la pianificazione aggiornamento delle estrazioni è sospesa.

## Riprendere gli aggiornamenti delle estrazioni sospesi

Gli aggiornamenti delle estrazioni sospesi non vengono ripresi automaticamente se qualcuno utilizza la cartella di lavoro.Questa operazione deve essere eseguita manualmente da un amministratore del sito.

Per visualizzare e riprendere gli aggiornamenti delle estrazioni sospesi:

1. Accedi al sito come amministratore e fai clic su **Attività**.
2. Fai clic sulla scheda **Aggiornamenti estrazioni**.
3. Seleziona uno o più elementi.
4. Dal menu **Azioni** seleziona **Riprendi**.