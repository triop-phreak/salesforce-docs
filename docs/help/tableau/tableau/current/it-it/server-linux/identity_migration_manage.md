---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 70f1086ad95111d81c63895947266ca85666458533df0d7ff879a180826c464a
title: Gestire la migrazione delle identità
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/identity_migration_manage.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/identity_migration_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5bf156c4604895550b287b3cad2bca94e6e4e9d408e22125160f129a06f49607
description: Monitor and manage identity migration jobs and settings on Tableau Server.
products:
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Gestire la migrazione delle identità

In qualità di amministratore, puoi monitorare e gestire la migrazione delle identità, inclusa la modifica durante l’esecuzione dei processi di migrazione, tramite la pagina dedicata Migrazione delle identità disponibile nella pagina Utenti di Tableau Server. Questa pagina è disponibile per tutta la durata del processo di migrazione.

![Pagina di panoramica della migrazione delle identità.](/tableau/current/it-it/server-linux/it-it/Img/id_mig_main.png)

I processi di migrazione sono progettati per essere eseguiti in background senza interrompere o interferire con l’utilizzo di Tableau Server. Se necessario, tuttavia, è possibile apportare modifiche che influiscono sulla frequenza con cui vengono eseguiti i processi di migrazione, quando vengono eseguiti i processi di migrazione e per quanto tempo possono essere eseguiti i processi di migrazione.

In genere, la migrazione può richiedere da 3 minuti a 10 giorni, a seconda delle dimensioni della distribuzione di Tableau Server e di eventuali modifiche alle impostazioni predefinite apportate durante la migrazione. Ad esempio, se sono presenti 10.000 utenti, la migrazione può richiedere circa 30 minuti.

**Nota:** mentre i processi di migrazione sono in esecuzione, tutte le funzionalità di autenticazione e relative all’utente funzionano normalmente.

## Gestire i processi di migrazione delle identità

Puoi gestire i seguenti aspetti della migrazione dell’identità.

Risolvi i conflitti di identità

Per esaminare i conflitti di identità che potresti riscontrare durante la migrazione, consulta [Risolvere i conflitti di migrazione delle identità](https://help.tableau.com/current/server-linux/it-it/identity_migration_conflicts.htm).

Modifica la pianificazione giornaliera del processo di migrazione

1. Accedi a Tableau Server come amministratore.
2. Dal riquadro di navigazione a sinistra, seleziona Utenti (o Tutti i siti > Utenti per Tableau Server con più siti), quindi fai clic sulla pagina Migrazione identità .

1. Accanto all’intestazione Panoramica della migrazione, fai clic sul pulsante Modifica pianificazione.
2. Nella finestra di dialogo Modifica pianificazione modifica quando e con quale frequenza possono essere eseguiti i processi.
    
    **Nota:** in questa finestra di dialogo puoi ignorare le opzioni Priorità ed Esecuzione.
    
    ![Finestra di dialogo Modifica pianificazione con opzioni per modificare la frequenza delle migrazioni.](/tableau/current/it-it/server-linux/it-it/Img/id_mig_schedule.png)
3. Al termine, fai clic su Aggiorna.

Avvia un processo di migrazione

1. Accedi a Tableau Server come amministratore.
2. Dal riquadro di navigazione a sinistra, seleziona Utenti (o Tutti i siti > Utenti per Tableau Server con più siti), quindi fai clic sulla pagina Migrazione identità .

1. Da qualsiasi scheda, seleziona uno o più utenti.
2. Dal menu Azioni, seleziona Ripeti migrazione o Conferma, a seconda dell’operazione che devi eseguire.
    
    ![Menu a discesa delle azioni Migrazione delle identità con le opzioni Ripeti migrazione o Conferma.](/tableau/current/it-it/server-linux/it-it/Img/id_mig_actions.png)
3. Accanto all’intestazione Panoramica della migrazione, fai clic sulla freccia a discesa Modifica pianificazione.
4. Seleziona Esegui ora.
    
    ![Menu a discesa per modificare la pianificazione della migrazione con l’opzione per eseguirla subito evidenziata.](/tableau/current/it-it/server-linux/it-it/Img/id_mig_runnow.png)

Sospendi la migrazione delle identità

1. Accedi a Tableau Server come amministratore.
2. Dal riquadro di navigazione a sinistra, seleziona Utenti (o Tutti i siti > Utenti per Tableau Server con più siti), quindi fai clic sulla pagina Migrazione identità .

1. Accanto all’intestazione Panoramica della migrazione, fai clic sulla freccia a discesa Modifica pianificazione.
2. Seleziona Disabilita.

Riavvia la migrazione dell’identità

1. Accedi a Tableau Server come amministratore.
2. Dal riquadro di navigazione a sinistra, seleziona Utenti (o Tutti i siti > Utenti per Tableau Server con più siti), quindi fai clic sulla pagina Migrazione identità .

1. Accanto all’intestazione Panoramica della migrazione, fai clic sulla freccia a discesa Modifica pianificazione.
2. Seleziona Abilita.

## Modificare le impostazioni di migrazione delle identità

Per ridurre qualsiasi potenziale carico aggiuntivo che la migrazione delle identità potrebbe imporre su Tableau Server, la migrazione è configurata per essere eseguita con le impostazioni predefinite elencate di seguito.

### Impostazioni di migrazione

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">Tipo</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">Comando tsm</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">Impostazione predefinita</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Procedura</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pianificazione dei processi</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Non applicabile</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3:00, ogni giorno fino al completamento</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Configurabile dalla pagina Migrazione delle identità, vedi <a href="#schedule" class="xref">Modifica la pianificazione giornaliera del processo di migrazione</a> più indietro.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Richieste di identità utente al secondo (velocità)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tsm authentication identity-migration configure -–rate</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Fino a 5</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" rowspan="2"><p>Se necessario, puoi utilizzare il comando <code>tsm authentication identity-migration</code> per modificare le impostazioni di migrazione elencate in precedenza utilizzando i passaggi seguenti.</p><ol><li value="1">Apri un prompt dei comandi come amministratore sul nodo iniziale (in cui è installato TSM) del cluster.</li><li value="2"><p>Esegui uno o entrambi i comandi descritti in <a href="https://help.tableau.com/current/server-linux/it-it/cli_authentication_tsm.htm#tsm_identity_mig_config"><code>tsm authentication identity-migration</code></a>.</p><p>Ad esempio, per modificare il tempo di esecuzione e la velocità del singolo processo rispetto ai valori predefiniti, puoi eseguire questo comando:</p><p><code>tsm authentication identity-migration configure --job-run-time 180 --rate 3</code></p></li></ol></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tempo di esecuzione per un singolo processo</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tsm authentication identity-migration configure -–job-run-time</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">120 minuti</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><a name="enable"></a>Abilitare la migrazione dell’identità</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>tsm configuration set -k features.IdentityMigrationBackgroundJob</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>false</code></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Abilitando la migrazione dell’identità, Tableau Server può utilizzare il servizio di identità per archiviare e gestire le informazioni sull’identità dell’utente.</p><ol><li value="1"><p>Apri un prompt dei comandi come amministratore sul nodo iniziale (in cui è installato TSM) del cluster.</p></li><li value="2"><p>Esegui questo comando:</p><p><code>tsm configuration set -k features.IdentityMigrationBackgroundJob -v true</code></p></li></ol><p><b>Nota:</b> la migrazione dell’identità e il servizio di identità sono un prerequisito per determinate funzionalità come i <a href="https://help.tableau.com/current/server-linux/it-it/identity_pools.htm" target="_blank">pool di identità</a>. Per maggiori informazioni sul comando tsm, consulta <a href="https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm#identity_migration" class="xref">features.IdentityMigrationBackgroundJob</a>.</p></td></tr></tbody></table>

### Disabilitare la migrazione dell’identità

Se hai eseguito l’upgrade alle versioni di Tableau Server 2021.4.21, 2022.1.17, 2022.3.9 e 2023.1.5, potrebbe essere necessario disabilitare la migrazione dell’identità. Disabilitando la migrazione dell’identità, Tableau Server non può utilizzare il servizio di identità per archiviare e gestire le informazioni sull’identità dell’utente.

1. Apri un prompt dei comandi come amministratore sul nodo iniziale (in cui è installato TSM) del cluster.
2. Esegui questo comando:
    
    `tsm configuration set -k features.IdentityMigrationBackgroundJob -v false`

**Nota:** la migrazione dell’identità e il servizio di identità sono un prerequisito per determinate funzionalità come i [pool di identità](https://help.tableau.com/current/server-linux/it-it/identity_pools.htm).

## Completare la migrazione delle identità e configurare il servizio di identità

Dopo che tutti i conflitti utente sono stati risolti o gestiti e dopo che i processi di migrazione sono stati eseguiti, devi configurare Tableau Server per utilizzare il servizio di identità per completare il processo di migrazione delle identità.

### Fase 1. Convalidare e completare la migrazione delle identità

1. Accedi a Tableau Server come amministratore.
2. Dal riquadro di navigazione a sinistra, seleziona Utenti (o Tutti i siti > Utenti per un Tableau Server multisito), quindi fai clic sulla pagina Migrazione identità per verificare che la migrazione sia iniziata.
    
    Puoi monitorarne e gestirne l’avanzamento utilizzando la pagina dedicata alla migrazione dell’identità disponibile nella pagina Utenti di Tableau Server. Per maggiori informazioni, consulta [Gestire la migrazione delle identità](#).
3. Risolvi o conferma tutti i conflitti di identità come descritto in [Risolvere i conflitti di migrazione delle identità](https://help.tableau.com/current/server-linux/it-it/identity_migration_conflicts.htm) in modo che la scheda Tutti gli errori visualizzi "0" come nell’immagine seguente.
    
    ![Riepilogo della migrazione delle identità con nessun errore.](/tableau/current/it-it/server-linux/it-it/Img/id_mig_failures_acknowledge.png)
4. Esegui _una_ di queste operazioni:
    
    - Per eseguire subito il processo di migrazione dell’identità, accanto all’intestazione Panoramica migrazione, fare clic sulla freccia a discesa Modifica pianificazione e quindi selezionare Esegui ora .
        
        ![Menu a discesa per modificare la pianificazione della migrazione con le opzioni per disabilitare la migrazione o eseguirla subito.](/tableau/current/it-it/server-linux/it-it/Img/id_mig_overview_runnow.png)
    - In alternativa, puoi attendere che il processo di migrazione venga eseguito al successivo orario pianificato.
5. Al termine della migrazione, dalla pagina Migrazione dell’identità, verifica che la Panoramica migrazione indichi il completamento al 100% .
    
    ![Barra di avanzamento della migrazione delle identità che indica il completamento al 100%.](/tableau/current/it-it/server-linux/it-it/Img/id_mig_complete.png)

### Fase 2. Configurare Tableau Server per l’utilizzo del servizio di identità

1. Apri un prompt dei comandi come amministratore sul nodo iniziale (in cui è installato TSM) del cluster.
2. Esegui i seguenti comandi a seconda della versione di Tableau Server in esecuzione:
    
    - Per le versioni di Tableau Server 2022.1.8 (e successive), 2022.3.10 (e successive), 2023.1.6 (e successive) e successive:
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v false
        ```
    - Per le versioni di Tableau Server 2022.1-2022.1.7, 2022.3-2022.3.9 o 2023.1-2023.1.5:
        
        ```
        tsm authentication legacy-identity-mode disable
        ```
    
    **Nota:** dopo aver eseguito uno dei comandi precedenti, la pagina dedicata alla migrazione delle identità viene rimossa e non è più accessibile. La pagina è accessibile solo quando `tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled` è `true` o `tsm authentication legacy-identity-mode` è abilitato.

Dopo che Tableau Server è stato configurato per utilizzare il servizio di identità, quando gli utenti accedono a Tableau Server, Tableau Server cerca le loro identità utente utilizzando i rispettivi identificatori nell’archivio identità configurato. Dagli identificatori, gli identificatori univoci universali (UUID) vengono restituiti e utilizzati per abbinare le identità utente esistenti di Tableau Server. Questo processo genera quindi sessioni per gli utenti e completa il flusso di lavoro di autenticazione.

### Fase 3. Abilitare i pool di identità

1. Esegui questi comandi:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Nota:** l’esecuzione di questi comandi implica il riavvio di Tableau Server.