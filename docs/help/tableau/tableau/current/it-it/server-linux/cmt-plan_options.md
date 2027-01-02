---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d6d1b79f0a8074f0ef90eaf15bded1f3dfcadb0f1777c316acb3ee7f494909c
title: "Piani di migrazione: opzioni del piano"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/cmt-plan_options.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/cmt-plan_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a87d155fde54dc4af0b8d57b030752f71ad5781b97302ff8d9139995d519df72
description: Configure Content Migration Tool plan options like extract refresh and version control.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Piani di migrazione: opzioni del piano

L’ultimo passaggio della creazione di un piano di migrazione in Tableau Content Migration Tool consiste nella configurazione delle opzioni del piano.

## Fase 1. Opzioni di configurazione

![Impostazioni per opzioni del piano, inclusi aggiornamenti delle estrazioni, gestione degli errori e creazione automatica di pianificazioni](/tableau/current/it-it/server-linux/it-it/Img/cmt-plan-options02.png)

Il Plan Name è il nome del piano così come verrà visualizzato in Content Migration Tool. Si consiglia di utilizzare un nome descrittivo per il nome del piano.

Le opzioni disponibili sono le seguenti:

- Refresh Extracts After Migration: se selezionato, le estrazioni di dati verranno aggiornate immediatamente dopo la migrazione se Content Migration Tool rileva che potrebbero essere state modificate durante la migrazione. Fai clic sul collegamento Filter per escludere estratti specifici. Per maggiori informazioni, consulta [Escludere gli aggiornamenti delle estrazioni](#exclude-extract-refreshes) di seguito.
- Automatically create Extract Refresh Schedules that do not Exist: crea automaticamente le pianificazioni delle estrazioni di destinazione che non esistono. Se questa opzione non è selezionata, le pianificazioni di origine che non esistono nel del server di destinazione non verranno copiate.
- Continue Migration if Workbook or Data Source Fails: se selezionato, gli errori di migrazione di una cartella di lavoro o di un’origine dati non causano l’arresto della migrazione. Gli errori saranno registrati e la migrazione continuerà. Gli errori durante il controllo della versione arresteranno sempre la migrazione.
- Continua la migrazione se la mappatura delle autorizzazioni o della proprietà non riesce: se selezionato, gli errori di copia delle autorizzazioni o della proprietà non comporteranno l’interruzione della migrazione. Gli errori saranno registrati e la migrazione continuerà.

### Escludere gli aggiornamenti delle estrazioni

Facendo clic su Filtro accanto al Aggiornamento delle estrazioni dopo la migrazione, puoi scegliere le cartelle di lavoro o le origini dati pubblicate che non verranno aggiornate automaticamente. Utilizza i pulsanti freccia per selezionare gli elementi che desideri escludere e fai clic su OK.

![Controllo delle versioni per archiviare cartelle di lavoro e origini dati pubblicate, insieme alla destinazione in cui archiviarle.](/tableau/current/it-it/server-linux/it-it/Img/cmt-plan-options-exclude-extract-refresh.png)

## Fase 2. Controllo della versione

Queste opzioni consentono di evitare di perdere le cartelle di lavoro esistenti nel sito di destinazione che potrebbero essere sostituite dalle cartelle di lavoro migrate.

![Controllo delle versioni per archiviare cartelle di lavoro e origini dati pubblicate, insieme alla destinazione in cui archiviarle.](/tableau/current/it-it/server-linux/it-it/Img/cmt-plan-options-version-control.png)

Seleziona Enable per salvare le versioni precedenti dei tuoi contenuti. Puoi scegliere di archiviare cartelle di lavoro e/o origini dati pubblicate. Una volta abilitato il controllo della versione , è necessario selezionare un’opzione dal menu Archive To che elenca tutti i progetti nel del server di destinazione. Si consiglia di creare un progetto di archivio separato solo per memorizzare il contenuto con le versioni. Fai clic sul pulsante Aggiorna per visualizzare tutti i progetti che sono stati aggiunti o modificati sul sito.

## Fase 3. Salvataggio del piano

Dopo aver selezionato le opzioni del piano, fai clic su Save Plan per salvare il piano per uso futuro. Il piano verrà salvato nella cartella `Documents\Tableau Content Migration Tool Plans` sul computer locale.

## Fase 4. Procedere alla fase successiva

Quando è tutto pronto, fai clic su Verify & Run per terminare la fase Pianificazione e iniziare l’esecuzione del piano.

## Chi può farlo

Utente del sito Tableau con un ruolo Explorer o superiore. Per eseguire la migrazione del contenuto, devi disporre delle funzionalità **Visualizza** e **Scarica/Salva una copia** per le cartelle di lavoro nel sito di origine e delle funzionalità **Visualizza** e **Pubblica** per i progetti di destinazione nel sito di destinazione. Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/server-linux/it-it/permissions.htm).