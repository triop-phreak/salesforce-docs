---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af6354ab977d8f220fb2f6022128d6d0b6c9189278df60fea08318d4211d8385
title: Configurare SAML con AD FS
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/saml_config_adfs.md
canonical_url: https://help.tableau.com/current/online/it-it/saml_config_adfs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd84c64b8a4a80eb77e09b726322ab0c820f66e8582825e379a2ca2b1d5ace99
description: Configure AD FS as a SAML identity provider for Tableau Cloud or TCM.
---
[Passa al contenuto principale](#main-content)

# Configurare SAML con AD FS

Puoi configurare Active Directory Federation Services (AD FS) come fornitore di identità SAML e aggiungere Tableau Cloud o Tableau Cloud Manager (TCM) alle applicazioni di Single Sign-On supportate. Se integri AD FS con SAML e Tableau Cloud o TCM, gli utenti possono accedere a Tableau Cloud o a TCM utilizzando le loro credenziali di rete standard.

**Note:** 

- Questi passaggi riflettono un’applicazione di terze parti e sono soggette a modifiche a nostra insaputa. Se i passaggi qui descritti non corrispondono alle schermate che vedi nel tuo account IdP, usa i [passaggi generali di configurazione di SAML](https://help.tableau.com/current/online/it-it/saml_config_site.htm#SAML), i insieme alla documentazione dell’IdP.
- A partire da febbraio 2022, l’autenticazione a più fattori (MFA) tramite il tuo provider di identità (IdP) SSO SAML è un requisito di Tableau.
- Le fasi di configurazione nell’IdP potrebbero seguire un ordine diverso rispetto a quello indicato in Tableau.

## Prerequisiti

Prima di poter configurare Tableau Cloud o TCM e SAML con AD FS, il tuo ambiente deve avere le seguenti caratteristiche:

- Un server su cui è installato Microsoft Windows Server 2008 R2 (o successivo) con AD FS 2.0 (o successivo) e IIS.
- Ti consigliamo di proteggere il server AD FS (ad esempio tramite un reverse proxy). Quando il server AD FS è accessibile dall’esterno del firewall, Tableau può reindirizzare gli utenti alla pagina di accesso ospitata da AD FS.
- In Tableau Cloud, un account amministratore del sito che utilizza Tableau con autenticazione MFA. Se l’accesso singolo SAML non riesce, puoi comunque accedere a Tableau Cloud come amministratore del sito.
- In TCM, un account amministratore cloud che utilizza Tableau con autenticazione MFA. Se l’accesso SAML Single Sign-On non riesce, puoi comunque accedere a TCM.

## Fase 1. Inizio

In Tableau Cloud, esegui le seguenti operazioni:

1. Accedi al tuo sito Tableau Cloud come amministratore e seleziona Impostazioni > Autenticazione.
2. Nella scheda Autenticazione fai clic sul pulsante Nuova configurazione, seleziona SAML dall’elenco a discesa Autenticazione, quindi immetti un nome per la configurazione.
    
    ![Screenshot della pagina delle impostazioni di autenticazione del sito Tableau Cloud - pagina Nuova configurazione](/tableau/current/it-it/online/it-it/Img/saml_config_site3.png)
    
    **Nota:** Le configurazioni create prima di gennaio 2025 (Tableau 2024.3) non possono essere rinominate.

In alternativa, in TCM, esegui queste operazioni:

1. Accedi a TCM come amministratore cloud e seleziona Impostazioni > Autenticazione.
2. Seleziona la casella di controllo Abilita un metodo di autenticazione aggiuntivo e seleziona SAML dal menu a discesa Autenticazione.
3. Fai clic sulla freccia a discesa Configurazione (obbligatorio).

In AD FS esegui le seguenti operazioni:

Nella procedura seguente verranno esportati i metadati di AD FS che importerai in Tableau Cloud o in TCM. Dovrai anche assicurarti che i metadati siano configurati e codificati correttamente per Tableau e verificare altri requisiti di AD FS per la tua configurazione SAML.

1. Esporta i metadati di federazione di AD FS in un file XML, quindi scarica il file da **https://_<nome server adfs>_ federationmetadata/2007-06/FederationMetadata.xml**.
2. Apri il file di metadati in un editor di testo come Sublime Text o Notepad++ e verifica che sia correttamente codificato come UTF-8 senza BOM.
    
    Se il file riporta un altro tipo di codifica, salvalo dall’editor di testo con la codifica corretta.
3. Verifica che AD FS utilizzi l’autenticazione basata su moduli. Gli accessi vengono eseguiti in una finestra del browser, quindi è necessario che AD FS abbia come impostazione predefinita questo tipo di autenticazione.
    
    Modifica **c:\\inetpub\\adfs\\ls\\web.config**, cerca il tag **,** e sposta la riga in modo che appaia per prima nell’elenco. Salva il file in modo che IIS possa ricaricarlo automaticamente.
    
    **Nota:** se non vedi il file **c:\\inetpub\\adfs\\ls\\web.config**, IIS non è installato e configurato sul server AD FS.
4. Configura un ulteriore identificatore di componente di AD FS. Questo permette al sistema di risolvere qualsiasi problema di AD FS con l’uscita da SAML.
    
    Esegui una di queste operazioni:
    
    Windows Server 2008 R2:
    
    1. In **AD FS 2.0** fai clic con il pulsante destro del mouse sul componente creato in precedenza per Tableau Cloud o TCM e scegli **Proprietà**.
    2. Nella scheda **Identificatori**, all’interno della casella **Identificatore del componente**, immetti **https://<nometableauserver>/public/sp/metadata** e fai clic su **Aggiungi**.
    
    Windows Server 2012 R2:
    
    1. In **Gestione AD FS**, nell’elenco **Attendibilità componente**, fai clic con il pulsante destro del mouse sul componente creato in precedenza per Tableau Cloud o TCM e scegli **Proprietà**.
    2. Nella scheda **Identificatori**, all’interno della casella **Identificatore del componente**, immetti **https://<nometableauserver/public/sp/metadata** e fai clic su **Aggiungi**.

## Fase 2. Configurare SAML in Tableau Cloud o Tableau Cloud Manager

Dopo aver salvato il file di metadati SAML da AD FS, come descritto nella sezione precedente, completa la seguente procedura.

**Per Tableau Cloud**

1. Torna in Tableau Cloud, nella pagina Nuova configurazione, sotto 2\. Carica i metadati in Tableau, fai clic sul pulsante Scegli un file e seleziona il file di metadati SAML (FederationMetadata.xml) esportato da AD FS. I valori ID entità IdP e URL del servizio Single Sign-On verranno compilati automaticamente.
2. Salta 3\. Mappa gli attributi perché in AD FS creerai una regola di attestazione per abbinare i nomi degli attributi previsti da Tableau Cloud nella sezione seguente.
3. In 4\. Scegli l’impostazione predefinita per le viste incorporate (facoltativo), seleziona l’esperienza che desideri abilitare quando gli utenti accedono al contenuto incorporato.
4. Fai clic sul pulsante Salva e continua.
5. In 5\. Ottieni i metadati di Tableau Cloud, fai clic sul pulsante Esporta metadati e salva il file di metadati di Tableau sul computer.
    
    Per impostazione predefinita, il nome file è **saml\_sp\_metadata.xml**.

**Per TCM**

1. Torna in TCM. Nella pagina Autenticazione, in 2\. Carica i metadati in Tableau, fai clic sul pulsante Scegli un file e seleziona il file di metadati SAML (FederationMetadata.xml) esportato da AD FS. I valori ID entità IdP e URL del servizio Single Sign-On verranno compilati automaticamente.
2. Salta 3\. Mappa gli attributi perché in AD FS creerai una regola di attestazione per abbinare i nomi degli attributi previsti da TCM nella sezione seguente.
3. Fai clic sul pulsante Salva e continua.
4. In 4\. Ottieni i metadati di Tableau Cloud, fai clic sul pulsante Esporta metadati e salva il file di metadati di Tableau sul computer.
    
    Per impostazione predefinita, il nome file è **saml\_sp\_metadata.xml**.

## Fase 3. Configurare l’applicazione Tableau Cloud nel tuo IdP

Configurare AD FS in modo che accetti le richieste di accesso di Tableau Cloud o di TCM è un processo in più fasi, a partire dall’importazione del file di metadati di Tableau Cloud o di TCM in AD FS.

1. Esegui una delle seguenti operazioni per avviare l’**Aggiunta guidata attendibilità componente**:

Windows Server 2008 R2:

1. Seleziona **menu Start** \> **Strumenti di amministrazione**\> **AD FS 2.0**.
2. In **AD FS 2.0**, all’interno di **Relazioni di attendibilità**, fai clic con il pulsante destro del mouse sulla cartella **Attendibilità componente** e scegli **Aggiungi attendibilità componente**.

Windows Server 2012 R2:

1. Apri **Server Manager**, quindi fai clic su **Gestione AD FS** nel menu **Strumenti**.
2. In **Gestione AD FS** fai clic su **Aggiungi attendibilità componente** nel menu **Azione**.

6. Nell’**Aggiunta guidata attendibilità componente**, fai clic su **Avvia**.
7. Nella pagina **Seleziona origine dati**, seleziona **Importa dati sul componente da un file**, quindi fai clic su **Sfoglia** per individuare il file di metadati di Tableau Cloud o di TCM.
    
    Per impostazione predefinita, il nome file è **saml\_sp\_metadata.xml**.
8. Fai clic su **Avanti** e nella pagina **Specifica nome visualizzato**, digita un nome e una descrizione per l’attendibilità componente nelle caselle **Nome visualizzato** e **Note**.
9. Fai clic su Avanti per saltare la pagina **Configura l’autenticazione a più fattori**.
10. Fai clic su Avanti per saltare la pagina **Scegli regole di autorizzazione rilascio**.
11. Fai clic su Avanti per saltare la pagina **Aggiunta attendibilità**.
12. Nella pagina **Fine**, seleziona la casella di controllo **Apri la finestra di dialogo Modifica regole attestazione per l’attendibilità componente alla chiusura della procedura guidata**, quindi fai clic su **Chiudi**.

Quindi utilizzerai la finestra di dialogo **Modifica regole attestazione** per aggiungere una regola che assicuri che le asserzioni inviate da AD FS corrispondano alle asserzioni attese da Tableau Cloud o da TCM. Per Tableau Cloud o TCM è necessario almeno un nome utente (nel formato dell’indirizzo e-mail). Tuttavia, l’inserimento del nome e del cognome in aggiunta all’e-mail garantirà che i nomi utente visualizzati in Tableau Cloud o in TCM corrispondano a quelli del tuo account AD.

1. Nella finestra di dialogo Modifica regole attestazione, fai clic su **Aggiungi regola**.
2. Nella pagina **Scegli tipo di regola**, per **Modello di regola attestazione**, seleziona **Inviare attributi LDAP come attestazioni** e fai clic su **Avanti**.
3. Nella pagina **Configura regola attestazione**, per **Nome regola attestazione**, immetti un nome significativo per la regola.
4. Per **Archivio attributi**, seleziona **Active Directory**, completa il mapping come indicato di seguito, quindi fai clic su **Fine**.

Il mapping è sensibile alla differenza tra maiuscole e minuscole e richiede un’ortografia esatta, quindi ricontrolla le voci immesse. La tabella mostra gli attributi comuni e il mapping dell’attestazione. Verifica gli attributi con la configurazione specifica di Active Directory.

**Nota:** Tableau Cloud o TCMrichiede l’attributo **NameID** nella risposta SAML. Puoi fornire altri attributi per mappare i nomi utente in Tableau Cloud o in TCM, ma il messaggio di risposta deve includere l’attributo **NameID**.

<table class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Attributo LDAP</th><th>Tipo di attestazione in uscita</th></tr><tr><td><p>A seconda della versione di AD FS:</p><p>Nome-entità-utente<br><i>oppure</i><br>Indirizzi-e-mail</p></td><td><p>&nbsp;</p><p>e-mail<br><i>oppure</i><br>Indirizzo e-mail<br></p></td></tr><tr><td>Nome</td><td>nome</td></tr><tr><td>Cognome</td><td>cognome</td></tr></tbody></table>

Se stai utilizzando AD FS 2016 o versione più recente, devi aggiungere una regola per passare per tutti i valori di richiesta. Se stai utilizzando una versione precedente di AD FS, passa alla procedura successiva per esportare i metadati di AD FS.

1. Clicca su **Aggiungi regola**.
2. In **Modello regola di richiesta,** scegli **Passa per o Filtra una richiesta in arrivo.**
3. In **Nome regola di richiesta**, immetti Windows.
4. Nella finestra pop-up **Modifica regola - Windows**:
    - In **Tipo richiesta in arrivo**, seleziona **Nome dell’account Windows**.
    - Seleziona **Passa per tutti i valori delle richieste**.
    - Fai clic su **OK**.

In Tableau Cloud, esegui le seguenti operazioni:

1. Torna in Tableau Cloud, nella pagina Nuova configurazione, in 3\. Mappa gli attributi, compila i valori della richiesta da AD FS in Tableau Cloud.
2. Fai clic sul pulsante Salva e continua.

In alternativa, in TCM esegui le seguenti operazioni:

1. Torna in TCM. Nella pagina Autenticazione, in 3\. Mappa gli attributi, compila i valori della richiesta da AD FS in TCM.
2. Fai clic sul pulsante Salva e continua.

## Fase 4. Testare la configurazione SAML in Tableau Cloud o in TCM

1. In Tableau Cloud o in TCM, aggiungi un utente di esempio sia in AD FS che in Tableau Cloud o in TCM per testare la configurazione SAML.
    
    - Per aggiungere utenti in Tableau Cloud, consulta l’argomento [Aggiungere utenti a un sito](https://help.tableau.com/current/online/it-it/sites_addusers.htm).
    - Per aggiungere utenti in TCM, consulta l’argomento [Gestire gli utenti con Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/cloud_manager_users.htm).

## Fase 3. Configurare l’applicazione Tableau Cloud nel tuo IdP

La configurazione di AD FS per accettare le richieste di accesso di Tableau Cloud come un processo in più passaggi, a partire dall’importazione del file di metadati Tableau Cloud in AD FS.

1. Esegui una delle seguenti operazioni per avviare l’**Aggiunta guidata attendibilità componente**:

Windows Server 2008 R2:

1. Seleziona **menu Start** \> **Strumenti di amministrazione**\> **AD FS 2.0**.
2. In **AD FS 2.0**, all’interno di **Relazioni di attendibilità**, fai clic con il pulsante destro del mouse sulla cartella **Attendibilità componente** e scegli **Aggiungi attendibilità componente**.

Windows Server 2012 R2:

1. Apri **Server Manager**, quindi fai clic su **Gestione AD FS** nel menu **Strumenti**.
2. In **Gestione AD FS** fai clic su **Aggiungi attendibilità componente** nel menu **Azione**.

6. Nell’**Aggiunta guidata attendibilità componente**, fai clic su **Avvia**.
7. Nella pagina **Seleziona origine dati**, seleziona **Importa dati sul componente da un file**, quindi fai clic su **Sfoglia** per cercare il file di metadati di Tableau Cloud.
    
    Per impostazione predefinita, il nome file è **saml\_sp\_metadata.xml**.
8. Fai clic su **Avanti** e nella pagina **Specifica nome visualizzato**, digita un nome e una descrizione per l’attendibilità componente nelle caselle **Nome visualizzato** e **Note**.
9. Fai clic su Avanti per saltare la pagina **Configura l’autenticazione a più fattori**.
10. Fai clic su Avanti per saltare la pagina **Scegli regole di autorizzazione rilascio**.
11. Fai clic su Avanti per saltare la pagina **Aggiunta attendibilità**.
12. Nella pagina **Fine**, seleziona la casella di controllo **Apri la finestra di dialogo Modifica regole attestazione per l’attendibilità componente alla chiusura della procedura guidata**, quindi fai clic su **Chiudi**.

Successivamente, lavorerai nella finestra di dialogo **Modifica regole attestazione**, per aggiungere una regola che assicuri che le asserzioni inviate da AD FS corrispondano alle asserzioni attese da Tableau Cloud. Per Tableau Cloud è necessario almeno un nome utente (nel formato dell’indirizzo e-mail). Tuttavia, l’inserimento del nome e del cognome in aggiunta all’e-mail garantirà che i nomi utente visualizzati in Tableau Cloud corrispondano a quelli del tuo account AD.

1. Nella finestra di dialogo Modifica regole attestazione, fai clic su **Aggiungi regola**.
2. Nella pagina **Scegli tipo di regola**, per **Modello di regola attestazione**, seleziona **Inviare attributi LDAP come attestazioni** e fai clic su **Avanti**.
3. Nella pagina **Configura regola attestazione**, per **Nome regola attestazione**, immetti un nome significativo per la regola.
4. Per **Archivio attributi**, seleziona **Active Directory**, completa il mapping come indicato di seguito, quindi fai clic su **Fine**.

Il mapping è sensibile alla differenza tra maiuscole e minuscole e richiede un’ortografia esatta, quindi ricontrolla le voci immesse. La tabella mostra gli attributi comuni e il mapping dell’attestazione. Verifica gli attributi con la configurazione specifica di Active Directory.

**Nota:** Tableau Cloud richiede l’attributo **NameID** nella risposta SAML. Puoi fornire altri attributi per mappare i nomi utente in Tableau Cloud, ma il messaggio di risposta deve includere l’attributo **NameID**.

<table class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Attributo LDAP</th><th>Tipo di attestazione in uscita</th></tr><tr><td><p>A seconda della versione di AD FS:</p><p>Nome-entità-utente<br><i>oppure</i><br>Indirizzi-e-mail</p></td><td><p>&nbsp;</p><p>e-mail<br><i>oppure</i><br>Indirizzo e-mail<br></p></td></tr><tr><td>Nome</td><td>nome</td></tr><tr><td>Cognome</td><td>cognome</td></tr></tbody></table>

Se stai utilizzando AD FS 2016 o versione più recente, devi aggiungere una regola per passare per tutti i valori di richiesta. Se stai utilizzando una versione precedente di AD FS, passa alla procedura successiva per esportare i metadati di AD FS.

1. Clicca su **Aggiungi regola**.
2. In **Modello regola di richiesta,** scegli **Passa per o Filtra una richiesta in arrivo.**
3. In **Nome regola di richiesta**, immetti Windows.
4. Nella finestra pop-up **Modifica regola - Windows**:
    - In **Tipo richiesta in arrivo**, seleziona **Nome dell’account Windows**.
    - Seleziona **Passa per tutti i valori delle richieste**.
    - Fai clic su **OK**.

In Tableau Cloud, esegui le seguenti operazioni:

1. Torna in Tableau Cloud, nella pagina Nuova configurazione, in 3\. Mappa gli attributi, compila i valori della richiesta da AD FS in Tableau Cloud.
2. Fai clic sul pulsante Salva e continua.

## Fase 4. Verificare la configurazione SAML in Tableau Cloud

1. In Tableau Cloud, aggiungi un utente di esempio sia in ADFS che in Tableau Cloud per testare la configurazione SAML. Per aggiungere utenti in Tableau Cloud, consulta l’argomento [Aggiungere utenti a un sito](https://help.tableau.com/current/online/it-it/sites_addusers.htm).
2. Torna alla pagina Nuova configurazione, in 7\. Verifica configurazione fai clic sul pulsante Verifica configurazione.

È consigliabile testare la configurazione SAML per evitare eventuali scenari di blocco. La verifica della configurazione ti consente di assicurarti di aver configurato SAML correttamente prima di modificare il tipo di autenticazione degli utenti in SAML. Per testare correttamente la configurazione, assicurati che sia presente almeno un utente che puoi utilizzare per l’accesso, di cui è stato eseguito il provisioning nell’IdP e che è stato aggiunto a Tableau Cloud o TCM con il tipo di autenticazione SAML configurato.

## Fase 5. Aggiungere altri utenti al sito Tableau Cloud con SAML abilitato

Per aggiungere altri utenti al tuo sito, segui i passaggi indicati di seguito. La procedura descritta in questa sezione viene eseguita nella pagina Utenti di Tableau Cloud.

1. Dopo aver completato la procedura sopra descritta, dal riquadro di sinistra, vai alla pagina Utenti.
2. Segui la procedura descritta nell’argomento [Aggiungere utenti a un sito](https://help.tableau.com/current/online/it-it/sites_addusers.htm). In alternativa, puoi aggiungere utenti utilizzando un file CSV seguendo la procedura descritta nell’argomento [Importare utenti](https://help.tableau.com/current/online/it-it/users_import.htm).

È consigliabile testare la configurazione SAML per evitare eventuali scenari di blocco. La verifica della configurazione ti consente di assicurarti di aver configurato SAML correttamente prima di modificare il tipo di autenticazione degli utenti in SAML. Per testare correttamente la configurazione, assicurati che sia presente almeno un utente che puoi utilizzare per l’accesso, di cui è stato eseguito il provisioning nell’IdP e che è stato aggiunto a Tableau Cloud o TCM con il tipo di autenticazione SAML configurato.

## Fase 5. Aggiungere altri utenti al sito Tableau Cloud abilitato per SAML o a TCM

Per aggiungere altri utenti al tuo sito, segui i passaggi indicati di seguito. La procedura descritta in questa sezione viene eseguita nella pagina Utenti di Tableau Cloud o di TCM.

1. Dopo aver completato la procedura sopra descritta, dal riquadro di sinistra, vai alla pagina Utenti.
2. Segui la procedura descritta in uno dei seguenti argomenti:
    
    - Per Tableau Cloud, consulta l’argomento [Aggiungere utenti a un sito](https://help.tableau.com/current/online/it-it/sites_addusers.htm). In alternativa, puoi aggiungere utenti utilizzando un file CSV seguendo la procedura descritta nell’argomento [Importare utenti](https://help.tableau.com/current/online/it-it/users_import.htm).
    - Per TCM, consulta l’argomento [Gestire gli utenti con Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/cloud_manager_users.htm). In alternativa, puoi aggiungere utenti utilizzando un file CSV seguendo la procedura descritta nella sezione [Gestire gli utenti con Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/cloud_manager_users.htm##bulk-import-users) nello stesso argomento.

## Requisiti aggiuntivi e suggerimenti per il supporto di SAML con AD FS

- Dopo aver configurato l’integrazione SAML tra AD FS e Tableau Cloud o TCM, devi eseguire l’aggiornamento di Tableau in modo che rispecchi le modifiche utente specifiche apportate in Active Directory. Ad esempio, l’aggiunta o la rimozione di utenti.
    
    Puoi aggiungere utenti automaticamente o manualmente:
    
    - **Per aggiungere utenti automaticamente:** crea uno script (utilizzando PowerShell, Python o un file batch) per eseguire il push delle modifiche di AD in Tableau Cloud o in TCM. Lo script può usare [tabcmd](https://help.tableau.com/current/online/it-it/tabcmd_cmd.htm) o l’[API REST di Tableau](https://help.tableau.com/current/online/it-it/dev_resources.htm) per interagire con Tableau Cloud. Lo script può utilizzare l’[API REST di Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/dev_resources.htm) per interagire con TCM.
    - **Per aggiungere manualmente gli utenti:** accedi all’interfaccia utente di Tableau Cloud o di TCM, vai alla pagina Utenti, fai clic su Aggiungi utenti, seleziona Aggiungi utenti tramite nome utente e immetti il nome utente degli degli utenti o carica un file CSV contenente le informazioni.
    
    **Nota:** se desideri rimuovere un utente ma conservare le risorse di contenuto, modifica il proprietario del contenuto prima di rimuovere l’utente. L’eliminazione di un utente comporta l’eliminazione del suo contenuto.
- In Tableau Cloud o in TCM, l’identificatore univoco di un utente è il nome utente del suo . Come descritto nella procedura per la configurazione di AD FS in modo che accetti le richieste di accesso da Tableau Cloud o da TCM, il nome utente degli di Tableau Cloud o di TCM degli utenti deve corrispondere al nome utente dell’ memorizzato in AD.
- Nella [Fase 3. Configurare l’applicazione Tableau Cloud nel tuo IdP](#idp), hai aggiunto una regola di richiesta in AD FS per abbinare nome, cognome e attributo del nome utente tra AD FS e Tableau Cloud. In alternativa, è possibile utilizzare la fase **3\. Mappa gli attributi** in Tableau Cloud per la stessa finalità.