---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b03b59941a735002fcce25c03935c9711c8bb7e3d956e4588ba3b617a966dba
title: Informazioni sulla migrazione delle identità
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/identity_migration.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/identity_migration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0af5aed13044584c1fbb52c419ba1dfa45f117338b97be6abd543e833095a7aa
description: Run the identity migration to move Tableau Server to use the Identity Service.
products:
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Informazioni sulla migrazione delle identità

A partire dalla versione 2022.1, Tableau Server archivia e gestisce le informazioni sull’identità utilizzando il servizio di identità. La migrazione delle identità è un prerequisito per la configurazione e l’utilizzo dei [pool di identità](https://help.tableau.com/current/server-linux/it-it/identity_pools.htm).

> [!WARNING]
> 
> **Importante:** se non prevedi di utilizzare la funzionalità dei pool di identità, ti consigliamo di non eseguire la migrazione delle identità. Eseguire la migrazione delle identità senza aver pianificato l’utilizzo dei pool di identità non offre vantaggi alla distribuzione di Tableau Server.

Per le distribuzioni esistenti, se esegui l’upgrade di Tableau Server alla versione 2022.1 (o successiva) e ripristini un backup di Tableau 2021.4 (o versione precedente), puoi avviare la migrazione delle identità dopo il completamento dell’upgrade di Tableau Server per popolare il nuovo servizio di identità. La migrazione delle identità popola le tabelle del servizio di identità supplementari per tutti gli utenti di Tableau Server, che vengono quindi utilizzate per autenticare gli utenti tramite il servizio di identità. La migrazione viene eseguita in background e non interromperà né interferirà con l’utilizzo di Tableau Server da parte degli utenti.

In qualità di amministratore, puoi monitorare e gestire la migrazione, comprese le modifiche durante l’esecuzione della migrazione o la risoluzione di potenziali conflitti di migrazione, tramite una pagina dedicata alla **migrazione dell’identità** disponibile nella pagina Utenti di Tableau Server. Questa pagina è disponibile per tutta la durata del processo di migrazione.

## Riepilogo delle fasi per le distribuzioni esistenti

Per le distribuzioni nuove ed esistenti, devi configurare Tableau Server per utilizzare il servizio di identità al termine della migrazione per sfruttare i miglioramenti della struttura dell’identità e configurare i pool di identità.

> [Fase 1. Prima di iniziare](#step1)
> 
> [Fase 2: Abilitare il nuovo schema e la funzionalità di accesso](#step2)
> 
> [Fase 3. Avviare la migrazione delle identità](#step3)
> 
> [Fase 4. Completare la migrazione delle identità](#step4)
> 
> [Fase 5. Configurare Tableau Server per l’utilizzo del servizio di identità](#step5)
> 
> [Fase 6. Abilitare i pool di identità](#step6)

### Termini chiave

- **Servizio di identità**: un servizio in Tableau Server 2022.1 (e versioni successive) responsabile dell’amministrazione delle identità degli utenti, inclusi l’autenticazione e il provisioning. Il servizio utilizza uno schema di identità in cui le identità degli utenti sono rappresentate dalle tabelle del servizio di identità e dalla tabella legacy "system\_users".
- **Pool di identità**: uno strumento di gestione delle identità che utilizza le informazioni di provisioning e autenticazione per consentire l’accesso utente a Tableau Server. I pool di identità consentono un workflow di gestione delle identità più centralizzato e flessibile basato sul servizio di identità per l’archiviazione e la gestione delle identità degli utenti in Tableau Server.
- **Modalità archivio identità legacy**: uno schema di identità limitato utilizzato da Tableau Server 2021.4 (e versioni precedenti), in cui le identità utente sono rappresentate solo dalla tabella "system\_users" legacy.
- **Migrazione delle identità**: il processo di controllo che valuta le identità utente di Tableau Server esistenti, interroga gli archivi identità esterni a monte per ulteriori informazioni sull’identità (a seconda dei casi) e importa tali informazioni aggiuntive sull’identità nel servizio di identità.
- **Archivio identità esterno**: un tipo di archivio identità esterno e a monte di Tableau Server in cui tutte le informazioni sull’identità sono archiviate e gestite da un servizio di directory esterno, Active Directory (AD) o LDAP. Se configurato, Tableau Server si sincronizza con la directory esterna in modo che esista una copia delle informazioni sull’identità in Tableau Server.
- **Archivio identità locale**: un tipo di archivio identità fornito da Tableau Server. Se configurato, Tableau Server archivia e gestisce le informazioni sull’identità nel repository di Tableau Server senza alcuna directory esterna configurata per queste informazioni.
- **Utente di sistema**: un utente di Tableau Server. Un utente corrisponde a un record di accesso ("system\_users") sia nel servizio di identità (tramite la tabella "system\_users\_identities") che nella modalità archivio identità legacy. Un record "system\_users" può potenzialmente avere più identità utente associate e abilitate per l’accesso a più siti. Il collegamento tra un record "system\_users" e i siti è definito attraverso la tabella "users".

### Scopo della migrazione delle identità

Quando crei un backup di Tableau Server, le informazioni sulle identità vengono salvate nello schema di identità utilizzato dalla versione di Tableau Server per cui è stato creato il backup. La migrazione è necessaria per popolare le informazioni sulle identità dallo schema di identità utilizzato nel backup allo schema di identità utilizzato dal servizio di identità.

**Schema di identità di Tableau Server 2021.4 e versioni precedenti**

![Schema di un servizio applicazioni con due caselle etichettate “system\_users” e “domains”.](/tableau/current/it-it/server-linux/it-it/Img/id_mig_tables_legacy.png)

Lo schema di identità utilizzato dalla modalità archivio identità legacy è costituito da due tabelle, "system\_users" e "domains".

**Schema di identità di Tableau Server 2022.1 e versioni successive**

![Schema che illustra le tabelle del database per il servizio di identità.](/tableau/current/it-it/server-linux/it-it/Img/id_mig_tables.png)

Lo schema di identità utilizzato dal servizio di identità include le tabelle legacy "system\_users" e le tabelle del servizio di identità supplementari (\*\_identity\_stores e \*identities), che acquisiscono più informazioni sull’identità. Le tabelle aggiuntive consentono di ridurre i problemi che possono essere causati da modifiche a monte negli archivi di identità esterni.

### Cosa succede durante la migrazione delle identità

Quando le informazioni sulle identità degli utenti vengono migrate, le informazioni sull’identità archiviate nella tabella legacy "system\_users" vengono integrate con le tabelle del servizio di identità.

Il tipo di tabelle del servizio di identità con cui vengono integrate le informazioni sull’identità dipende dal tipo di archivio identità per cui Tableau Server è configurato: locale, Active Directory (AD) o Lightweight Directory Access Protocol (LDAP).

- Per i tipi di archivio identità **AD**, le tabelle del servizio di identità ereditano solo attributi non ambigui o attributi che non sono archiviati nello stesso record di database.
    
    Ad esempio, sAMAccountNAme e userPrincipalName (UPN) possono essere archiviati nel record con lo stesso nome di una tabella "systems\_users" legacy, cosa che può verificarsi come risultato di una serie complessa di regole. Nella maggior parte dei casi, la migrazione è in grado di interpretare e migrare correttamente l’identità dell’utente. Tuttavia, se la migrazione produce risultati ambigui, è necessario riconoscere manualmente l’ambiguità o risolvere manualmente il conflitto utilizzando la pagina dedicata Migrazione delle identità. Per maggiori informazioni, consulta [Risolvere i conflitti di migrazione delle identità](https://help.tableau.com/current/server-linux/it-it/identity_migration_conflicts.htm).
- Per i tipi di archivio identità **LDAP**, come i tipi di archivio identità AD, le tabelle del servizio di identità ereditano solo gli attributi non ambigui. Nella maggior parte dei casi, la migrazione è in grado di interpretare e migrare correttamente l’identità dell’utente. Tuttavia, se la migrazione produce risultati ambigui, è necessario riconoscere manualmente l’ambiguità o risolvere manualmente il conflitto utilizzando la pagina dedicata Migrazione delle identità. Per maggiori informazioni, consulta [Risolvere i conflitti di migrazione delle identità](https://help.tableau.com/current/server-linux/it-it/identity_migration_conflicts.htm).
- Per i tipi di archivio identità **locale**, le tabelle del servizio di identità ereditano direttamente i campi utente e dominio. Ciò significa che non è richiesta alcuna informazione aggiuntiva o risoluzione manuale da parte tua. Quando Tableau Server è configurato per questo tipo di archivio identità, la migrazione delle identità degli utenti avviene dopo il processo di ripristino del backup di Tableau Server.

## Eseguire la migrazione delle identità

### Fase 1. Prima di iniziare

Prima di iniziare, identifica la versione e il metodo di upgrade (se applicabile) di Tableau Server di seguito per determinare le fasi successive nella migrazione delle identità.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Upgrade da</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Upgrade a</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Metodo di upgrade</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">Fasi successive</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">n/d</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Versioni di Tableau Server: 2022.1.0 (e successive), 2022.3.0 (e successive), 2023.1 (e successive) e successive</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nuova installazione</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vai alla <a href="#step2">Fase 2</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Versioni di Tableau Server: 2022.1-2022.1.7, 2022.3-2022.3.9 o 2023.1-2023.1.5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Versioni di Tableau Server: 2022.1.8 (e successive), 2022.3.10 (e successive), 2023.1.6 (e successive) e successive</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">n/d</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Hai abilitato il nuovo schema per l'accesso (ad esempio, <code>wgserver.authentication.legacy_identity_mode.enabled -v false</code>)?</p><ul><li><p>Se no, vai alla <a href="#step2">Fase 2</a>.</p></li><li><p>Se sì, vai alla <a href="#step6">Fase 6</a>.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Versioni di Tableau Server:&nbsp;2021.4.x o precedente</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Versioni di Tableau Server: 2022.1.8 (e successive), 2022.3.10 (e successive), 2023.1.6 (e successive) e successive</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">n/d</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vai alla <a href="#step2">Fase 2</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Versioni di Tableau Server: 2021.4.x o precedente</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Versioni di Tableau Server: 2022.1.0-2022.1.7, 2022.3.0-2022.3.9 o 2023.1.0-2023.1.5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Se stai eseguendo un <b>upgrade Blue/Green o eseguendo</b> <b>manualmente l’upgrade</b> di Tableau Server 1) installando Tableau Server su un nuovo computer e quindi 2) <b>eseguendo il backup e il ripristino di Tableau Server utilizzando i comandi <a href="https://help.tableau.com/current/server-linux/it-it/cli_maintenance_tsm.htm#tsm">tsm maintenance (backup e restore)</a></b>, è necessario eseguire alcuni passaggi aggiuntivi per avviare la migrazione.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vai a <a href="https://help.tableau.com/current/server-linux/it-it/identity_migration_troubleshoot.htm" class="xref">Risolvere i problemi relativi alla migrazione delle identità</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Se stai eseguendo un <b>upgrade "sul posto" a server singolo o multi-nodo</b> di Tableau Server utilizzando il metodo descritto, non sono richiesti passaggi aggiuntivi per avviare la migrazione. La migrazione viene avviata al termine dell’upgrade di Tableau Server alla versione 2022.1 (o successiva).</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vai alla <a href="#step2">Fase 2</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Se stai <b>eseguendo manualmente l’upgrade</b> di Tableau Server 1) installando Tableau Server su un nuovo computer e quindi 2) <b>esportando e importando le informazioni di configurazione e topologia utilizzando i comandi <a href="https://help.tableau.com/current/server-linux/it-it/cli_settings_tsm.htm">tsm settings (export e import)</a></b>, non sono inoltre necessari passaggi aggiuntivi per avviare la migrazione. La migrazione viene avviata al termine del processo di importazione sul nuovo computer Tableau Server.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Vai alla <a href="#step2">Fase 2</a>.</td></tr></tbody></table>

### Fase 2: Abilitare il nuovo schema e la funzionalità di accesso

Prima di avviare la migrazione delle identità, il nuovo schema di identità deve essere abilitato dal comando tsm [features.NewIdentityMode](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm#identity_mode_new) e la possibilità di accedere a Tableau Server mentre il processo di migrazione delle identità viene eseguito deve essere consentita dai comandi tsm [wgserver.authentication.legacy\_identity\_mode.enabled](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm#legacy_identity_mode) o [tsm authentication legacy-identity-mode <comandi>](https://help.tableau.com/current/server-linux/it-it/cli_authentication_tsm.htm#tsm_identity_mig_legacy).

1. Apri un prompt dei comandi come amministratore sul nodo iniziale (in cui è installato TSM) del cluster.
2. Esegui questo comando:
    
    ```
    tsm configuration set -k features.NewIdentityMode -v true
    ```
3. Esegui i seguenti comandi a seconda della versione di Tableau Server in esecuzione:
    
    - Per le versioni di Tableau Server 2022.1.8 (e successive), 2022.3.10 (e successive), 2023.1.6 (e successive) e successive:
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v true
        tsm pending-changes apply
        ```
    - Per le versioni di Tableau Server 2022.1.0-2022.1.7, 2022.3-2022.3.9 o 2023.1-2023.1.5:
        
        ```
        tsm authentication legacy-identity-mode enable
        tsm pending-changes apply
        ```
    
    **Nota:** l’esecuzione di questi comandi implica il riavvio di Tableau Server.

### Fase 3. Avviare la migrazione delle identità

**Nota:** se hai eseguito l’upgrade alle versioni 2022.1-2022.1.7, 2022.3-2022.3.9 o 2023.1-2023.1.5 di Tableau Server, la migrazione delle identità viene avviata per impostazione predefinita e puoi passare a [Fase 4. Completare la migrazione delle identità](#step4) più avanti.

Per avviare la migrazione delle identità, è necessario abilitare la funzionalità di migrazione delle identità utilizzando le opzioni [features.IdentityMigrationBackgroundJob](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm#identity_migration) del comando tsm.

1. Esegui questo comando:
    
    ```
    tsm configuration set -k features.IdentityMigrationBackgroundJob -v true
    ```

Una volta iniziata la migrazione delle identità, in Tableau Server verrà visualizzata una notifica che ti consente di collegarti alla pagina Migrazione delle identità. Nella pagina Migrazione delle identità puoi monitorare lo stato della migrazione delle identità e i conflitti di identità che devono essere risolti.

### Fase 4. Completare la migrazione delle identità

**Nota**: Salta questa fase per le nuove installazioni.

Per completare la migrazione delle identità, tutti i conflitti di identità devono essere risolti o riconosciuti prima di poter abilitare il servizio di identità per Tableau Server.

1. Accedi a Tableau Server come amministratore.
2. Dal riquadro di navigazione a sinistra, seleziona Utenti (o Tutti i siti > Utenti per un Tableau Server multisito), quindi fai clic sulla pagina Migrazione identità per verificare che la migrazione sia iniziata.
    
    Puoi monitorarne e gestirne l’avanzamento utilizzando la pagina dedicata alla migrazione dell’identità disponibile nella pagina Utenti di Tableau Server. Per maggiori informazioni, consulta [Gestire la migrazione delle identità](https://help.tableau.com/current/server-linux/it-it/identity_migration_manage.htm).
3. Risolvi o conferma tutti i conflitti di identità come descritto in [Risolvere i conflitti di migrazione delle identità](https://help.tableau.com/current/server-linux/it-it/identity_migration_conflicts.htm) in modo che la scheda Tutti gli errori visualizzi "0" come nell’immagine seguente.
    
    ![Riepilogo della migrazione delle identità con nessun errore.](/tableau/current/it-it/server-linux/it-it/Img/id_mig_failures_acknowledge.png)
4. Esegui _una_ di queste operazioni:
    
    - Per eseguire subito il processo di migrazione dell’identità, accanto all’intestazione Panoramica migrazione, fare clic sulla freccia a discesa Modifica pianificazione e quindi selezionare Esegui ora .
        
        ![Menu a discesa per modificare la pianificazione della migrazione con le opzioni per disabilitare la migrazione o eseguirla subito.](/tableau/current/it-it/server-linux/it-it/Img/id_mig_overview_runnow.png)
    - In alternativa, puoi attendere che il processo di migrazione venga eseguito al successivo orario pianificato.
5. Al termine della migrazione, dalla pagina Migrazione dell’identità, verifica che la Panoramica migrazione indichi il completamento al 100% .
    
    ![Barra di avanzamento della migrazione delle identità che indica il completamento al 100%.](/tableau/current/it-it/server-linux/it-it/Img/id_mig_complete.png)

### Fase 5. Configurare Tableau Server per l’utilizzo del servizio di identità

Al termine della migrazione delle identità, configura Tableau Server per l’utilizzo del servizio di identità .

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

### Fase 6. Abilitare i pool di identità

Dopo aver completato la migrazione delle identità e dopo aver abilitato il servizio di identità, abilita la funzionalità dei pool di identità in preparazione della configurazione dei [pool di identità](https://help.tableau.com/current/server-linux/it-it/identity_migration_manage.htm).

1. Esegui questi comandi:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Nota:** l’esecuzione di questi comandi implica il riavvio di Tableau Server.

## Altri articoli in questa sezione