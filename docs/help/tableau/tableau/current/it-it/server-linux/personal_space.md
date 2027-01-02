---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 14738161058f720560977fdb0c4628af0d5e4bbf5d9a070ca84bdfa95ff83725
title: Creare e modificare contenuti privati nello spazio personale
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/personal_space.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/personal_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e5d225c7eb4eb554ca9a4836e590f643f6cffff3b0dd331d9f428c20ae2d8dc
description: Save content to a Personal Space on Tableau Cloud or Tableau Server to keep the content private.
---
[Passa al contenuto principale](#main-content)

# Creare e modificare contenuti privati nello spazio personale

Lo spazio personale è una posizione privata in cui tutti gli utenti Explorer e Creator possono salvare il proprio lavoro in un sito Tableau.Il contenuto salvato nello spazio personale non può essere condiviso con altri utenti ma può essere spostato in un progetto quando sei pronto per mostrarlo agli altri.È possibile creare una nuova cartella di lavoro all’interno dello spazio personale o salvare una cartella di lavoro nello spazio personale come copia separata.Puoi anche spostare i contenuti esistenti di tua proprietà nello spazio personale per la modifica, quindi tornare a un progetto in un secondo momento.Gli utenti Explorer possono scaricare cartelle di lavoro nello spazio personale, inclusi tutti i dati inclusi nella cartella di lavoro.Le origini dati e i flussi non possono essere salvati nel tuo spazio personale.

## Privacy nello spazio personale

I contenuti salvati nel tuo spazio personale sono visibili solo da te e dagli amministratori del sito.Gli amministratori del sito non possono accedere direttamente allo spazio personale di un utente o modificare il contenuto nello spazio personale di qualcun altro, ma possono visualizzare e gestire le cartelle di lavoro dello spazio personale.Le cartelle di lavoro nello spazio personale vengono visualizzate nei risultati di ricerca dell’amministratore e come posizione per una cartella di lavoro nella pagina Esplora.Inoltre, il menu delle autorizzazioni non è disponibile quando una cartella di lavoro si trova nello spazio personale perché la cartella di lavoro è privata.

### Tableau Catalog e spazio personale

A partire dalla versione 2019.3, Tableau Catalog è disponibile in Data Management per Tableau Server e Tableau Cloud.Per maggiori informazioni, consulta "Informazioni su Tableau Catalog" nella Guida di Tableau Server o Tableau Cloud.

Quando Tableau Catalog è abilitato nell’ambiente di lavoro, le informazioni sulle cartelle di lavoro salvate nel tuo spazio personale vengono indicizzate da Catalog.Queste cartelle di lavoro sono incluse nei conteggi della derivazione, tuttavia solo tu puoi vedere le cartelle di lavoro.Inoltre, gli utenti che esplorano tramite lo strumento di derivazione visualizzano il messaggio Autorizzazioni richieste invece delle informazioni sulle cartelle di lavoro nel tuo spazio personale.

### Strumenti di collaborazione

Quando una cartella di lavoro si trova nello spazio personale, alcune funzionalità sono disabilitate, come la condivisione, le metriche, i commenti, gli avvisi e le sottoscrizioni.Gli avvisi e le sottoscrizioni esistenti continueranno a essere eseguiti per te, ma per gli altri utenti avranno esito negativo, poiché il contenuto ora è privato.Le metriche non possono essere create nello spazio personale ma continueranno a funzionare se una cartella di lavoro connessa viene spostata in tale area.(La funzionalità legacy Metriche è stata ritirata nel febbraio 2024 per Tableau Cloud e in Tableau Server versione 2024.2. Per maggiori informazioni, consulta [Creare metriche e risolverne i problemi (ritirato)](https://help.tableau.com/current/online/it-it/metrics_create.htm).)

Queste limitazioni vengono rimosse quando la cartella di lavoro viene spostata o salvata in un’altra posizione.Ad esempio, se una cartella di lavoro che contiene commenti viene spostata nello spazio personale, i commenti esistenti sono nascosti.I commenti vengono ripristinati quando la cartella di lavoro viene spostata in un’altra posizione.

### Aggiornamenti delle estrazioni nello spazio personale

Per limitare il consumo di risorse, gli aggiornamenti delle estrazioni esistenti continuano a essere eseguiti se sono stati pianificati, ma non è possibile pianificare nuovi aggiornamenti delle estrazioni mentre una cartella di lavoro si trova nello spazio personale.

## Trovare contenuti nello spazio personale

Puoi accedere allo spazio personale dal menu di navigazione a sinistra per visualizzare tutto il contenuto dello spazio personale o creare una nuova cartella di lavoro, nonché eseguire il salvataggio nello spazio personale durante la creazione o la modifica di una cartella di lavoro in qualsiasi punto del sito.

![Scheda Spazio personale in Tableau Cloud.](/tableau/current/it-it/server-linux/it-it/Img/ps-navigation.png)

![Percorso per pubblicare una cartella di lavoro nel tuo spazio personale.](/tableau/current/it-it/server-linux/it-it/Img/ps-save.png)

È inoltre possibile visualizzare le cartelle di lavoro nello spazio personale dalla pagina Esplora quando è selezionato Tutte le cartelle di lavoro e filtrare il contenuto dello spazio personale.

![Menu a discesa della scheda Esplora di Tableau Cloud con un elenco di cartelle di lavoro e progetti.](/tableau/current/it-it/server-linux/it-it/Img/ps-explore.png)

## Pubblicare una cartella di lavoro nello spazio personale

Lo spazio personale funziona in modo molto simile a un progetto privato per la pubblicazione di una cartella di lavoro nuova o esistente da Tableau Cloud, Tableau Server o Tableau Desktop.  

Se lo spazio personale è abilitato, le bozze vengono salvate automaticamente in tale spazio indipendentemente dal progetto in cui è stata creata la nuova cartella di lavoro.

Se lo spazio personale _non_ è abilitato, le bozze delle nuove cartelle di lavoro vengono salvate all’interno del progetto.Tuttavia, se viene creata una nuova cartella di lavoro nel progetto principale, la bozza non viene salvata.

### Pubblicare una cartella di lavoro nello spazio personale in Tableau Server o Tableau Cloud

1. Con la cartella di lavoro aperta, seleziona File > Pubblica come.
2. In Posizione seleziona Spazio personale.
    
    ![Percorso per pubblicare una cartella di lavoro nel tuo spazio personale.](/tableau/current/it-it/server-linux/it-it/Img/ps-save.png)

**Nota:** gli utenti Explorer possono salvare le cartelle di lavoro solo nello spazio personale e potrebbero non visualizzare una finestra di dialogo per la selezione della posizione.

### Pubblicare una cartella di lavoro nello spazio personale da Tableau Desktop

A partire dalla versione 2023.1, puoi pubblicare una cartella di lavoro nello spazio personale da Tableau Desktop.

1. Con la cartella di lavoro che desideri pubblicare aperta in Tableau Desktop, seleziona Server > Pubblica cartella di lavoro.
2. In Progetto, seleziona Spazio personale.
3. In Origini dati, seleziona Modifica.
4. Nel popup Gestisci origini dati in Tipo di pubblicazione, seleziona Incorporato nella cartella di lavoro per tutte le origini dati.Devi incorporare le origini dati quando pubblichi da Tableau Desktop, perché non puoi pubblicare origini dati separatamente nello spazio personale.
5. Compila il resto delle opzioni di pubblicazione come al solito.Per maggiori informazioni, consulta [Procedura completa per pubblicare una cartella di lavoro](https://help.tableau.com/current/pro/desktop/it-it/publish_workbooks_howto.htm).

## Spostare le cartelle di lavoro nello spazio personale

Puoi spostare una cartella di lavoro esistente nello spazio personale se sei il proprietario della cartella di lavoro e la capacità del tuo spazio personale è sufficiente.I limiti di archiviazione dello spazio personale sono impostati dagli amministratori.

Per spostare una cartella di lavoro nello spazio personale:

- Seleziona una cartella di lavoro, quindi fai clic sul menu a discesa Azioni.
- Seleziona Sposta.
- In Posizione seleziona Spazio personale.

**Nota:** gli utenti Explorer possono salvare le cartelle di lavoro solo nello spazio personale e potrebbero non visualizzare l’opzione Sposta o la finestra di dialogo per la selezione della posizione.

Per maggiori informazioni, consulta [Eseguire azioni](https://help.tableau.com/current/pro/desktop/it-it/qs_content_page.htm#perform-actions) nell’argomento della Guida Gestire il contenuto Web.

Quando sposti una cartella di lavoro o un’origine dati esistente nello spazio personale, strumenti come la condivisione, gli avvisi e le sottoscrizioni vengono nascosti.Gli aggiornamenti delle estrazioni esistenti continuano a essere eseguiti se sono stati pianificati, ma gli utenti non possono pianificare nuovi aggiornamenti delle estrazioni all’interno del proprio spazio personale.

Anche gli abbonamenti e gli avvisi esistenti continuano a essere eseguiti ma non possono essere modificati dallo spazio personale e avranno esito negativo se hanno come destinatari altri utenti.Le metriche connesse esistenti continueranno a essere aggiornate, ma la vista connessa non sarà visibile agli altri utenti.

## Spostare cartelle di lavoro dallo spazio personale

Quando sposti una cartella di lavoro fuori dallo spazio personale, gli strumenti di collaborazione come la condivisione, gli avvisi e le sottoscrizioni diventano visibili e gli eventuali commenti esistenti vengono nuovamente visualizzati.