---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c2e99f97dceea4788dcf9ef6c0343ebfeb0194f612e2b9b9b219cd4d7c8857ee
title: Sospendere automaticamente gli aggiornamenti delle estrazioni per le cartelle di lavoro e le origini dati inattive
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/extract_auto_suspend.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/extract_auto_suspend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a75b315a5c204c29ecc3e5280d76fed0cdb9ccfa4119e2a8235e74f2533bb25
description: Automatically suspend extract refreshes for inactive workbooks and data sources to save resources.
---
[Passa al contenuto principale](#main-content)

# Sospendere automaticamente gli aggiornamenti delle estrazioni per le cartelle di lavoro e le origini dati inattive

Per ridurre l’utilizzo delle risorse, Tableau può sospendere automaticamente le attività di aggiornamento per le cartelle di lavoro inattive e le origini dati pubblicate.Questa funzionalità si applica solo agli aggiornamenti di estrazioni complete e solo alle attività di aggiornamento eseguite con una frequenza superiore a quella settimanale.

Non si applica a:

- aggiornamenti incrementali delle estrazioni;
- attività di aggiornamento settimanali o con una frequenza inferiore;
- origini dati pubblicate aggiornate da Bridge.

Gli amministratori del server possono configurare il periodo di inattività di una cartella di lavoro prima che le attività di aggiornamento delle estrazioni vengano sospese.Per maggiori informazioni, consulta [Configurare la funzionalità di sospensione dell’aggiornamento delle estrazioni](#Config_auto-suspend) di seguito.

**Nota:** il supporto per la sospensione automatica degli aggiornamenti delle estrazioni per le origini dati è disponibile a partire da Tableau Server versione 2023.3.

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

## Configurare la funzionalità di sospensione dell’aggiornamento delle estrazioni

1. Accedi a Tableau Server come amministratore del server.
2. Vai alla scheda Generale della pagina Impostazioni del sito:
    
    - Se hai un solo sito, nella parte superiore della finestra del browser fai clic su Impostazioni e quindi su Generale.
    - Se hai più siti, seleziona il sito da configurare, fai clic su Impostazioni e quindi su Generale.
3. Nella pagina Generale, esegui le operazioni indicate di seguito:
    
    - In Sospendi automaticamente le attività di aggiornamento delle estrazioni seleziona la casella di controllo Sospendi automaticamente le attività di aggiornamento delle estrazioni per le cartelle di lavoro e le origini dati inattive.
    - Specifica il numero di giorni, compreso tra 7 e 100, per cui una cartella di lavoro deve rimanere inattiva prima di sospendere le attività di aggiornamento delle estrazioni.Il valore predefinito è 32 giorni.
    - Fai clic su **Salva**.

## Notifiche

Le notifiche e-mail vengono inviate al proprietario della cartella di lavoro o dell’origine dati con la cadenza seguente:

- Tre giorni prima della sospensione della pianificazione aggiornamento delle estrazioni
- Quando la pianificazione aggiornamento delle estrazioni è sospesa.

## Riprendere gli aggiornamenti delle estrazioni sospesi

Gli aggiornamenti delle estrazioni sospesi non vengono ripresi automaticamente se qualcuno utilizza la cartella di lavoro.Questa operazione deve essere eseguita manualmente da un amministratore del sito o del server.

Per visualizzare e riprendere gli aggiornamenti delle estrazioni sospesi:

1. Accedi al sito come amministratore e fai clic su **Attività**.
2. Fai clic sulla scheda **Aggiornamenti estrazioni**.
3. Seleziona uno o più elementi.
4. Dal menu **Azioni** seleziona **Riprendi**.