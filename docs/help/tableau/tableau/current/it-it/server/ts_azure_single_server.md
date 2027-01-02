---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8106fd687b87ad99b75f6f80805af51e199d30da224aee8a5d6e3966ad771445
title: Distribuzione autonoma di una singola istanza di Tableau Server su Microsoft Azure
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/ts_azure_single_server.md
canonical_url: https://help.tableau.com/current/server/it-it/ts_azure_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7da01bfe8ad87d78e6dff32add22a03d314df94d07fcf8a15eac8bff4152df2d
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Distribuzione autonoma di una singola istanza di Tableau Server su Microsoft Azure

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Puoi installare ed eseguire Tableau Server in una macchina virtuale Microsoft Azure. Tableau Server è una soluzione online per la condivisione, la distribuzione e la collaborazione sui contenuti creati in Tableau.

Esegui le attività seguenti per installare ed eseguire Tableau Server in una macchina virtuale Microsoft Azure:

## 1: Impostare una macchina Azure

Crea una macchina virtuale Microsoft Azure in cui installare Tableau Server.

1. Accedi al [portale di Microsoft Azure](https://portal.azure.com/) (https://portal.azure.com).
2. Nella dashboard Microsoft Azure, fai clic su **Nuovo**.
3. In **Azure Marketplace**, seleziona **Calcola** e, nel pannello **Nuovo**, fai clic su **Mostra tutto.**
4. Nel pannello **Calcolo**, scegli **Windows Server**, quindi, nel pannello **Windows Server**, seleziona **Windows Server 2016 Datacenter**.
5. Nel pannello **Windows Server 2016 Datacenter**, controlla che le informazioni siano corrette. Nell’elenco a discesa **Seleziona un modello di distribuzione**, seleziona **Gestione risorse**, quindi fai clic su **Crea**.
6. Nel pannello **Creazione macchina virtuale** - **Generale**, indicare le seguenti informazioni:
    
    1. **Nome:** inserisci un nome per la macchina virtuale. Il nome deve essere composto da 15 o meno caratteri.
    2. **Tipo di disco VM:** scegli SSD.
    3. **Nome utente:** inserisci il tuo nome utente. Questo nome utente verrà utilizzato per accedere alla macchina virtuale utilizzando Remote Desktop Protocol (RDP).
    4. **Password:** immetti la tua password. Questa password verrà utilizzata per accedere alla macchina virtuale utilizzando RDP.
    5. **Abbonamento:** l’abbonamento Azure a cui questa VM deve essere associata.
    6. **Gruppo di risorse:** scegli **Crea nuovo**, quindi inserisci il nome di un nuovo gruppo di risorse che ospiterà le risorse della VM.
    7. **Posizione:** la posizione del nuovo gruppo di risorse.
7. Nella parte inferiore del pannello **Generale**, fai clic su **OK**.
8. Nel pannello **Creazione macchina virtuale** - **Scegli una dimensione**, fai clic su **Visualizza tutto** per vedere tutte le dimensioni di macchina virtuale disponibili.
9. Seleziona una macchina virtuale che soddisfi i [requisiti di sistema](https://help.tableau.com/current/server/it-it/ts_azure_virtual_machine_selection.htm) per Tableau Server. Ad esempio, scegli la dimensione **DS13\_V2**, quindi fai clic su **Seleziona**.
10. Nel pannello **Creazione macchina virtuale** - **Impostazioni**, in **Rete**, fai clic su **Gruppo di sicurezza di rete (firewall)**.
11. Nel pannello **Gruppo di sicurezza di rete**, fai clic su **Aggiungi regola per entrata**.
12. In seguito potrai creare regole in entrata che permettono a specifici tipi di traffico Internet di raggiungere la tua macchina virtuale. Nel pannello **Aggiunta di una regola di sicurezza in entrata**, all’interno dell’elenco a discesa **Servizio**, seleziona **HTTP**.
13. Nel riquadro **Priorità**, assegnare alla regola una priorità, ad esempio 100. I numeri inferiori vengono elaborati per primi. Ad esempio, una regola con priorità 100 verrà elaborata prima di una regola con priorità 110.
14. Nella casella **Nome**, inserisci un nome per la regola in entrata, ad esempio HTTP Porta 80, quindi fai clic su **OK**.
15. Ripeti i passaggi 11-14 per creare una seconda regola per il servizio HTTPS con priorità 101.
16. Una volta completata, la finestra di dialogo **Crea gruppo di sicurezza di rete** dovrebbe includere tre regole per consentire l’accesso a RDP, HTTP e HTTPS. Fai clic su **OK**.
17. Nel pannello **Creazione macchina virtuale** - **Crea**, in **Riepilogo**, controlla le impostazioni e fai clic su **Crea**.
    
    Quando il processo di distribuzione della VM è stato completato e la VM è in esecuzione, fai clic sul riquadro della tua VM nella dashboard di Azure.
18. In **Impostazioni**, fai clic su **Dischi**.
    
    **Nota:** la tua VM è dotata di un solo disco. Consigliamo di aggiungere un secondo disco e di installare Tableau Server su un disco dedicato.
19. Nel pannello **Dischi**, in **Dischi dati**, fai clic su **Aggiungi disco dati**. Nella colonna **Nome**, nell’elenco a discesa **Nessun disco gestito disponibile**, scegli **Crea disco**.
20. Nel pannello **Crea disco gestito**, nel campo **Nome**, inserisci un nome per il disco.
21. Imposta il campo **Dimensione (GiB)** su **128**, **512** o **1024**, quindi fai clic su **Crea**.
    
    **Nota:** anche se il campo **Dimensioni** consente di inserire qualsiasi numero, Azure arrotonda l’archiviazione specificata e una di queste tre opzioni relative alle dimensioni del disco di archiviazione Premium. Consigliamo di selezionare almeno **512** GiB per disporre di una quantità minima accettabile di IOPS e throughput.
22. Nella colonna **Cache dell’host**, seleziona **Nessuna**, quindi fai clic su **Salva**.

## 2: Connessione alla macchina virtuale Azure

Utilizza Remote Desktop Protocol (RDP) da un computer che esegue Microsoft Windows per collegarti alla tua macchina virtuale Azure con Microsoft Windows. Se ti colleghi da un computer con Linux, puoi utilizzare [rdesktop](http://www.rdesktop.org/) per collegarti alla macchina virtuale Azure con Microsoft Windows. Per maggiori informazioni, consulta [Come connettersi e accedere a una macchina virtuale Azure con Windows](https://docs.microsoft.com/it-it/azure/virtual-machines/windows/connect-logon) sul sito Web di Microsoft Azure.

1. Nella dashboard di Azure, fai clic sul riquadro della tua macchina virtuale, quindi su **Connetti** per scaricare e utilizzare il file RDP della macchina virtuale.
    
    **Nota:** puoi salvare il file RDP in modo da poterti connettere alla macchina virtuale ogni volta che vuoi.
2. Fai doppio clic sul file RDP. Se viene visualizzato un avviso relativo all’impossibilità di identificare il Publisher della connessione remota, fai clic su **Connetti**.
3. Nella finestra di dialogo **Sicurezza di Windows**, immetti il nome e la password specificati al momento della creazione dell’istanza, quindi fai clic su **OK**.
    
    **Nota:** se hai già effettuato l’accesso a un dominio Windows, la finestra di dialogo potrebbe darti la possibilità di connetterti come utente di dominio. In tal caso, immetti le credenziali in **Altri utenti**. Nel campo Password, seleziona il computer locale come dominio.

## 3: Aggiungere un secondo disco alla macchina virtuale Azure

Per consentire a Windows Server di riconoscerlo, devi configurare il disco dati aggiunto. Dovrai installare Tableau Server in questo disco nel fase [Distribuzione autonoma di una singola istanza di Tableau Server su Microsoft Azure](#Step4).

1. Nella macchina virtuale Azure con Microsoft Windows, fai clic con il pulsante destro del mouse sul pulsante **Start** e scegli **Esegui**.
2. Apri **Gestione disco**. Digita **diskmgmt.msc** e premi **Invio**.
3. Nella finestra di dialogo **Inizializza disco**, fai clic su **OK**.
4. Fai clic con il pulsante destro del mouse su Disco 2 e scegli **Nuovo volume semplice**.
5. In **Creazione guidata nuovo volume semplice**, fai clic su **Avanti** su ogni schermata e accetta i valori predefiniti fino a raggiungere la schermata finale, quindi fai clic su **Fine**.
6. Quando ti viene chiesto di formattare il disco, fai clic su **Formatta disco** e, nella finestra di dialogo **Formatta nuovo volume**, fai clic su **Avvia**.

## 4: Installare Tableau Server nella macchina virtuale Azure

L’installazione di Tableau Server in una macchina virtuale Microsoft Azure è simile all’installazione su qualsiasi altro server.

**Nota:**

- Puoi selezionare l’autenticazione locale o l’autenticazione Active Directory. Se tuttavia selezioni l’autenticazione Active Directory, devi configurare Active Directory in Azure. Per maggiori informazioni, consulta [Installare un controller di dominio di Active Directory di replica in una rete virtuale Azure](https://azure.microsoft.com/it-it/documentation/articles/virtual-networks-install-replica-active-directory-domain-controller/) nella documentazione di Microsoft Azure.
- L’utente di Esegui come utente deve essere un utente locale sull’istanza del server.

1. Copia il programma di installazione di Tableau Server nel disco dati che hai aggiunto alla macchina virtuale in uno dei seguenti modi:
    
    - Copia il programma di installazione di Tableau Server nel disco dati che hai aggiunto alla macchina virtuale in uno dei seguenti modi:
        
        - **Scaricare direttamente il programma di installazione**. Una volta effettuato l’accesso alla macchina virtuale, apri un browser, vai alla pagina di [download di Tableau Server](http://www.tableau.com/it-it/products/server/download) e scarica la versione a 64 bit di Tableau Server.
            
            **Nota:** la configurazione di sicurezza avanzata predefinita di Windows Server prevede che Internet Explorer sia sempre impostato su Alto per l’area Internet e non può essere modificato per quell’area. Pertanto, quando accedi a siti pubblici utilizzando Internet Explorer, devi aggiungere tali siti all’elenco dei siti attendibili.
        - **Copiare il programma di installazione sulla VM**. Se hai già una copia del programma di installazione di Tableau Server sul computer, copiala nel disco che hai aggiunto alla macchina virtuale. Crea una cartella sulla VM in cui inserire il programma di installazione. Dal computer, carica il file di installazione di Tableau Server (ad esempio, TableauServer-64bit-10.5.exe) nella macchina virtuale.
    - **Copiare il programma di installazione sulla VM**. Se hai già una copia del programma di installazione di Tableau Server sul computer, copiala nella VM. Crea una cartella sulla VM in cui inserire il programma di installazione. Dal computer, carica il file di installazione di Tableau Server (ad esempio, TableauServer-64bit-10.5.exe) nella macchina virtuale.
2. Esegui il programma di installazione di Tableau Server sulla macchina virtuale per avviare il processo di installazione del server. Il processo di installazione funziona come su qualsiasi altro server. Per maggiori informazioni, consulta [Installare e configurare Tableau Server](https://help.tableau.com/current/server/it-it/install_config_top.htm).

## 5: Accedere alla macchina virtuale Azure da un browser remoto

Verifica che gli utenti possano accedere alla macchina virtuale Azure in cui è installato Tableau Server.

1. Nel portale Microsoft Azure, passa alla pagina **Panoramica** della macchina virtuale. Annota l’indirizzo IP pubblico associato alla macchina virtuale.
2. (Facoltativo) Per assegnare alla macchina virtuale un nome host pubblico, fai clic sull’indirizzo IP pubblico.
3. Su un altro computer (non sulla VM), apri un browser.
4. Nel browser, digita l’indirizzo IP o il nome DNS di Tableau Server installato nella macchina virtuale.
    
    Esempi:
    
    `http://13.64.47.61` oppure `http://tableauonazure.westus.cloudapp.azure.com`
5. Se non puoi connetterti all’istanza, consulta [Risoluzione dei problemi di Tableau Server su Microsoft Azure](https://help.tableau.com/current/server/it-it/ts_azure_troubleshooting.htm).

## 6: Pubblicare i dati in Tableau Server sulla macchina virtuale Azure

Dopo aver configurato Tableau Server in una macchina virtuale Microsoft Azure, gli utenti dell’organizzazione possono pubblicare cartelle di lavoro e origini dati nella macchina virtuale Tableau Server. Il processo funziona allo stesso modo dell’installazione in locale di Tableau Server, tranne che per il fatto che gli utenti devono accedere al server in esecuzione nella macchina virtuale.

Prima di consentire agli utenti di pubblicare, assicurarsi che ogni utente sia stato creato con il ruolo di Publisher del sito in Tableau Server e che gli utenti abbiano i permessi di Publisher. Per maggiori informazioni, consulta [Aggiungere utenti a Tableau Server](https://help.tableau.com/current/server/it-it/users_add.htm).

Per pubblicare cartelle di lavoro e origini dati in Tableau Server, gli utenti devono accedere al server utilizzando l’indirizzo IP (o il nome host DNS facoltativo) creato per la macchina virtuale (ad esempio `http://13.64.47.61` o `http://tableauonazure.westus.cloudapp.azure.com`) e usare le loro credenziali. Per maggiori informazioni, consulta [Come pubblicare le cartelle di lavoro in un’istanza di Tableau Server](https://help.tableau.com/current/pro/desktop/it-it/help.htm) nella documentazione di Tableau.

## 7: Gestire le licenze di Tableau Server durante l’arresto o l’eliminazione della macchina virtuale Microsoft Azure

Assicurati che la macchina virtuale (VM) Microsoft Azure utilizzi un indirizzo MAC statico o un ID VM statico. Se la macchina virtuale Microsoft Azure non utilizza un indirizzo MAC statico o un ID VM statico, devi disattivare la licenza di Tableau Server prima di arrestare l’istanza. In caso contrario, il sistema Tableau Server può diventare senza licenza quando si arresta la macchina virtuale Microsoft Azure, rendendo necessario riattivare la licenza al riavvio della macchina virtuale. Inoltre, quando arresti la macchina virtuale dal portale Azure, le risorse vengono deallocate e l’applicazione dei costi viene interrotta, fatta eccezione per i costi di archiviazione. Se tuttavia arresti la macchina virtuale spegnendo il sistema operativo, le risorse non vengono deallocate da Azure e i costi continueranno a essere applicati.

L’eliminazione di una VM dealloca tutte le sue risorse, compresa l’archiviazione esterna. Se non ne hai più bisogno, puoi cancellare la tua VM. Disattiva sempre la licenza di Tableau Server prima di arrestare ed eliminare la macchina virtuale.

Prima di cancellare la VM, procedi come segue:

1. Accedi alla tua VM.
2. Crea un backup di Tableau Server, quindi copia il file `.tsbak` in un’altra posizione che sarà accessibile quando la VM non sarà più disponibile. Per maggiori informazioni, consulta [Eseguire un backup completo e ripristinare Tableau Server](https://help.tableau.com/current/server/it-it/backup_restore.htm).
3. Usa il comando [tsm licenses deactivate](https://help.tableau.com/current/server-linux/it-it/cli_licenses_tsm.htm#TSMDeactivate) per disattivare il codice prodotto di Tableau Server. Ora puoi spegnere ed eliminare la tua VM.