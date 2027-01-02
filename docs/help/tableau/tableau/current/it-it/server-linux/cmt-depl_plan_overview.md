---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e14e3e5d512ecb844cb4ec7cee13d1f4d7e11ec12fe8f6573978100808ab0256
title: Panoramica del piano di migrazione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/cmt-depl_plan_overview.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/cmt-depl_plan_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb5748a81cbb295266416fab8152f9c9fa7886b2f5406eae6fbf97e10539f433
description: Understand the Content Migration Tool migration plan process for moving content between projects.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Panoramica del piano di migrazione

Lo Tableau Content Migration Tool crea un processo semplificato per migrare i contenuti di Tableau tra i siti e i progetti. Il piano è di facile esecuzione, verificabile, ripetibile e funziona attraverso un processo batch, in modo che qualsiasi numero di cartelle di lavoro e origini dati possa essere migrato in un processo semplice ed efficiente.

Content Migration Tool visualizzerà suggerimenti contestuali per assisterti durante la creazione o la modifica di un piano di migrazione . Una volta selezionati i siti di origine e di destinazione, nella parte superiore dello schermo verrà visualizzato un riepilogo della migrazione, simile al seguente:

![Eseguire la migrazione da una sito Web a un altro.](/tableau/current/it-it/server-linux/it-it/Img/ptd-plan-summary.png)

## Limitazioni durante la migrazione dei contenuti

Prima di iniziare, assicurati di comprendere le limitazioni relative alla migrazione dei contenuti tramite lo Content Migration Tool. Per maggiori informazioni, consulta [Limitazioni per la migrazione](https://help.tableau.com/current/server-linux/it-it/cmt-migration_limitations.htm).

## Chiavi di crittografia

Ogni file di un piano di migrazione viene generato con una chiave di crittografia univoca per l’applicazione che ha creato il piano. Le chiavi di crittografia possono essere condivise se il piano di migrazione deve essere eseguito tramite un’applicazione diversa da quella che ha originariamente generato il file. Quando si condividono le chiavi di crittografia, sarà necessario sovrascrivere la chiave esistente nell’applicazione per eseguire il piano di migrazione. Per visualizzare la chiave di crittografia, seleziona Help > Settings.

![Menu delle impostazioni con opzioni per il codice prodotto, la diagnostica e la chiave di crittografia di sicurezza legacy.](/tableau/current/it-it/server-linux/it-it/Img/cmt-plan-encryption.png)

Se utilizzi lo strumento di esecuzione della console di Content Migration Tool per i piani di migrazione, devi specificare la chiave di crittografia utilizzando il comando `tabcmt-runner encryption` prima di eseguire il piano. Per maggiori informazioni, consulta [Utilizzo dello strumento di esecuzione della console di Tableau Content Migration Tool](https://help.tableau.com/current/server-linux/it-it/cmt-deployment_console_runner.htm).

## Processo di migrazione

### Fase 1: inizio

Il fulcro del processo di migrazione è la creazione di un piano, che può salvare e riutilizzare per future distribuzioni o modificare e aggiornare secondo necessità. Il primo passaggio consiste nello scegliere se creare un nuovo piano o selezionare un piano precedentemente salvato.

Per creare un nuovo piano, fai clic su Create New Plan. Se hai già creato un piano di migrazione e desideri utilizzarlo, fai clic su Browse for a Plan.

![Pulsanti denominati “Crea nuovo piano” e “Cerca un piano”.](/tableau/current/it-it/server-linux/it-it/Img/ptd-plan-start.jpg)

Per impostazione predefinita, tutti i piani di migrazione salvati saranno memorizzati nella cartella `Tableau Content Migration Tool Plans` nella cartella Documenti. Tutti i piani di migrazione vengono salvati con un’estensione `.tcmx` e i piani a cui è stato eseguito l’accesso di recente sono elencati separatamente per facilitarne la selezione:

![Percorso per creare un nuovo piano, cercare un piano e visualizzare i piani recenti.](/tableau/current/it-it/server-linux/it-it/Img/ptd-plan-recent.png)

Puoi selezionare un piano di recente accesso e duplicarlo per modificarlo e salvarlo come nuovo piano. Seleziona il piano che desideri copiare e fai clic su Duplicate.

![Icona Duplica.](/tableau/current/it-it/server-linux/it-it/Img/cmt-icon-duplicate.png)

### Fase 2: pianificazione

Content Migration Tool ti guida nella creazione o la modifica del tuo piano di migrazione in sei passaggi.

Fai clic su ogni passaggio per ricevere istruzioni dettagliate:

- [Piani di migrazione: siti](https://help.tableau.com/current/server-linux/it-it/cmt-plan_servers.htm)
- [Piani di migrazione: progetti di origine](https://help.tableau.com/current/server-linux/it-it/cmt-plan_source_projects.htm)
- [Piani di migrazione: cartelle di lavoro](https://help.tableau.com/current/server-linux/it-it/cmt-plan_workbooks.htm)
- [Piani di migrazione: origini dati pubblicate](https://help.tableau.com/current/server-linux/it-it/cmt-plan_datasources.htm)
- [Piani di migrazione: autorizzazioni e proprietà](https://help.tableau.com/current/server-linux/it-it/cmt-plan_users.htm)
- [Piani di migrazione: script di migrazione](https://help.tableau.com/current/server-linux/it-it/cmt-plan_scripts.htm)
- [Piani di migrazione: opzioni del piano](https://help.tableau.com/current/server-linux/it-it/cmt-plan_options.htm)

### Fase 3: migrazione

Una volta completato il piano, sei pronto per eseguire il processo batch per la migrazione. Quando si raggiunge il passaggio finale della migrazione, viene visualizzato un riepilogo del piano per una verifica:

![Riepilogo del piano di revisione con un elenco di origini dati che specifica l'origine, la destinazione, i progetti, le cartelle di lavoro, le origini dati pubblicate e l'archiviazione automatica della revisione.](/tableau/current/it-it/server-linux/it-it/Img/ptd-plan-summary-verification.png)

Se desideri modificare alcuni aspetti del piano, puoi fare clic su una sezione della barra laterale sinistra per passare direttamente a quella fase. Quando è tutto pronto, fai clic sul pulsante Run per avviare la migrazione.

Quando fai clic su Run, lo strumento di migrazione ti avvertirà di eventuali elementi non salvati del tuo piano. Per impostazione predefinita, gli elementi non salvati vengono salvati quando fai clic su Yes. Ricorda che puoi sempre mantenere il tuo piano precedente senza apportare modifiche duplicandolo durante la fase di avvio del processo di migrazione.

![Opzione per confermare il salvataggio del piano.](/tableau/current/it-it/server-linux/it-it/Img/ptd-plan-save-confirm.png)

Il piano di migrazione verrà eseguito e sarà visualizzata una barra di stato per l’avanzamento del piano complessivo e ogni cartella di lavoro inviata al server di destinazione.

![Barra di avanzamento che indica il download delle cartelle di lavoro di origine e dei dati di test per il 2019.](/tableau/current/it-it/server-linux/it-it/Img/ptd-plan-status.png)

Una volta terminata l’esecuzione del piano, puoi fare clic sulle schede nella parte inferiore dello schermo per ulteriori informazioni sulla migrazione.

#### Cartelle di lavoro pubblicate

Published Workbooks descrive nel dettaglio le cartelle di lavoro pubblicate di recente e i progetti in cui sono state migrate.

![Una tabella che mostra le cartelle di lavoro pubblicate, i progetti e un collegamento per visualizzare i dati su Tableau Server.](/tableau/current/it-it/server-linux/it-it/Img/ptd-plan-pub-workbooks.png)

#### Origini dati pubblicate

Published Data Sources descrive nel dettaglio le origini dati pubblicate di recente e i progetti in cui sono state migrate.

#### Output

La scheda Output descrive in dettaglio il log di migrazione del piano.

![Informazioni sull'esecuzione di Tableau Content Migration Tool.](/tableau/current/it-it/server-linux/it-it/Img/ptd-plan-output.png)

Puoi salvare questo log facendo clic su Save Log.

![Icona Salva log.](/tableau/current/it-it/server-linux/it-it/Img/cmt-icon-save-log.png)

#### Errori e avvisi

La scheda Errors and Warnings evidenzia eventuali problemi rilevati durante la migrazione.

![Una tabella di errori e avvisi, completa di messaggi, cartelle di lavoro o origini dati e progetti.](/tableau/current/it-it/server-linux/it-it/Img/ptd-plan-errors.png)

Puoi correggerli e ripetere il tuo piano. Quando la migrazione è completata e dopo aver salvato il piano, fai clic su Done per terminare.

![Icona Fine.](/tableau/current/it-it/server-linux/it-it/Img/cmt-icon-done.png)

## Chi può farlo

Utente del sito Tableau con un ruolo Explorer o superiore. Per eseguire la migrazione del contenuto, devi disporre delle funzionalità **Visualizza** e **Scarica/Salva una copia** per le cartelle di lavoro nel sito di origine e delle funzionalità **Visualizza** e **Pubblica** per i progetti di destinazione nel sito di destinazione. Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/server-linux/it-it/permissions.htm).

## Altri articoli in questa sezione