---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 352771c605157b1dc38e47761aa62e8c6a514ff6528c88274aa228305270a664
title: Configurare SAML a livello di server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/config_saml.md
canonical_url: https://help.tableau.com/current/server/it-it/config_saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 690ac2a3917f977185042fb5eba8057607236f053f4a6f9742eb160332b4da92
description: Configure server-wide SAML so all SSO users authenticate through one SAML identity provider.
---
[Passa al contenuto principale](#main-content)

# Configurare SAML a livello di server

Configura SAML a livello di server quando desideri che tutti gli utenti SSO (Single Sign-On) su Tableau Server eseguano l’autenticazione tramite un unico provider di identità SAML (IdP) o come primo passaggio per configurare SAML specifico per il sito in un ambiente a più siti.

Se hai configurato SAML a livello di server e sei pronto per configurare un sito, vedi [Configurare SAML specifico del sito](https://help.tableau.com/current/server/it-it/saml_site_specific.htm).

I passaggi di configurazione SAML che forniamo si basano sui presupposti seguenti:

- conoscenza delle opzioni per la configurazione dell’autenticazione SAML Tableau Server, come descritto nell’argomento [SAML](https://help.tableau.com/current/server/it-it/saml.htm);
- hai verificato che il tuo ambiente soddisfi i [Requisiti SAML](https://help.tableau.com/current/server/it-it/saml_requ.htm)e hai ottenuto i file di certificato SAML descritti in tali requisiti.

## Prima di iniziare

Come parte del piano di ripristino di emergenza, è consigliabile conservare un backup dei file di certificato e IdP in una posizione sicura all’esterno di Tableau Server. I file di risorse SAML caricati in Tableau Server verranno archiviati e distribuiti ad altri nodi dal Servizio file client. Tuttavia, questi file non vengono memorizzati in un formato recuperabile. Vedi [Servizio file client di Tableau Server](https://help.tableau.com/current/server/it-it/server_process_cfs.htm).

**Nota:** se utilizzi gli stessi file di certificato per SSL, puoi usare in alternativa la posizione del certificato esistente per configurare SAML e aggiungere il file di metadati IdP in tale directory quando viene scaricato più avanti in questa procedura. Per maggiori informazioni, consulta [Utilizzo del certificato SSL e dei file chiave per SAML](https://help.tableau.com/current/server/it-it/saml_requ.htm#Cert_Name) nei requisiti SAML.

Se Tableau Server è in esecuzione in un cluster, i certificati SAML, le chiavi e il file di metadati saranno automaticamente distribuiti tra i nodi quando abiliti SAML.

Per eseguire questa procedura è necessario caricare i certificati SAML in TSM in modo che vengano archiviati correttamente e distribuiti nella configurazione del server. In questa procedura i file SAML devono essere disponibili nel browser del computer locale sul quale è in esecuzione l’interfaccia Web di TSM.

Se hai raccolto e salvato i file SAML in Tableau Server come consigliato nella sezione precedente, esegui l’interfaccia Web di TSM dal computer di Tableau Server sul quale hai copiato i file.

Se l’interfaccia Web di TSM è in esecuzione su un computer diverso, dovrai copiare tutti i file SAML localmente prima di procedere. Durante la procedura riportata di seguito, individua i file nel computer locale per caricarli in TSM.

1. Apri TSM in un browser:
    
    https://<nome-computer-tsm>:8850. Per maggiori informazioni, consulta [Accedere all’interfaccia utente Web di Tableau Services Manager](https://help.tableau.com/current/server/it-it/sign_in_tsm.htm).
2. Nella scheda Configurazione seleziona Identità e accesso utente e quindi seleziona la scheda Metodo di autenticazione.
    
    ![Impostazioni di autenticazione utente di Tableau Services Manager](/tableau/current/it-it/server/it-it/Img/tsm-ui-user-auth.png "Immagine")
3. Per Metodo di autenticazione, seleziona SAML.
4. Nella sezione SAML visualizzata completa la fase 1 nell’interfaccia grafica utente, immettendo le impostazioni seguenti (non selezionare ancora la casella di controllo per abilitare SAML sul server):
    
    - URL restituito di Tableau Server: l’URL a cui accederanno gli utenti di Tableau Server, ad esempio https://tableau-server.
        
        L’utilizzo di https://localhost o di un URL con una barra finale (ad esempio http://tableau\_server/) non è supportato.
    - ID entità SAML: l’ID entità identifica in modo univoco la tua installazione di Tableau Server nell’IdP.
        
        Puoi immettere nuovamente l’URL di Tableau Server. Se prevedi di abilitare SAML specifico per sito, questo URL funge anche da base per l’ID univoco di ogni sito.
    - File di certificato SAML e chiave: fai clic su Seleziona file per caricare ciascuno di questi file.
        
        Se utilizzi un file chiave PKCS#8 protetto da passphrase, devi immettere la passphrase con l’interfaccia della riga di comando di TSM:
        
        `tsm configuration set -k wgserver.saml.key.passphrase -v <passphrase>`
        
        Dopo aver fornito le informazioni necessarie nell’interfaccia grafica utente durante la fase 1, il pulsante Scarica file di metadati XML nella fase 2 diventa disponibile.
5. Seleziona ora la casella di controllo Abilita autenticazione SAML per il server sopra la fase 1 nell’interfaccia grafica utente (GUI).
6. Completa le restanti impostazioni SAML.
    
    1. Per le fasi 2 e 3, scambia i metadati tra Tableau Server e l’IdP. A tale scopo, potrebbe essere necessario consultare la documentazione dell’IdP.
        
        Seleziona Scarica file di metadati XML e specifica il percorso del file.
        
        Se configuri SAML con AD FS, puoi tornare alla [Fase 3. Configurare AD FS perché accetti le richieste di accesso da Tableau Server](https://help.tableau.com/current/server/it-it/saml_config_adfs_server.htm#step3-config-adfs) di “Configurare SAML con AD FS su Tableau Server”.
        
        Per altri IdP, vai al tuo account IdP per aggiungere Tableau Server alle applicazioni corrispondenti (come fornitore di servizi) fornendo i metadati di Tableau previsti.
        
        Segui le istruzioni contenute nel sito Web o nella documentazione dell’IdP per scaricare i metadati dell’IdP. Salva il file con estensione .xml nella stessa posizione che contiene i file di certificato e i file chiave SAML. Ad esempio:
        
        `C:\Program Files\Tableau\Tableau Server\SAML\idp-metadata.xml`
    2. Torna all’interfaccia utente Web di TSM. Per la fase 4 nell’interfaccia grafica utente, immetti il percorso del file dei metadati dell’IdP, quindi fai clic su Seleziona file.
        
        ![Screenshot che evidenzia l’area dell’interfaccia utente di TSM per il caricamento dei metadati IdP SAML](/tableau/current/it-it/server/it-it/Img/saml_config_upload_idp_metadata.png)
    3. Per la fase 5, in alcuni casi potrebbe essere necessario modificare i valori delle asserzioni nella configurazione di Tableau Server per far corrispondere i nomi delle asserzioni che vengono passati dal tuo IdP.
        
        Puoi trovare i nomi delle asserzioni nella configurazione SAML dell’IdP. Se dal tuo IdP vengono passati nomi di asserzioni diverse, devi aggiornare Tableau Server per utilizzare lo stesso valore di asserzione.
        
        **Suggerimento:** le "asserzioni" sono un componente chiave di SAML e il concetto di mappatura delle asserzioni all’inizio può essere complicato. Può essere contestualizzarlo in ambito di dati tabulari, in cui il nome dell’asserzione (attributo) è equivalente a un’intestazione di colonna nella tabella. Immetti il nome dell'"intestazione" invece di un esempio di un valore che potrebbe essere visualizzato in tale colonna.
    4. Per la fase 6, seleziona le applicazioni Tableau in cui desideri offrire agli utenti un’esperienza Single Sign-On.
        
        **Nota**: l’opzione per disabilitare l’accesso mobile è ignorata dai dispositivi che utilizzano l’applicazione Tableau Mobile nella versione 19.225.1731 e successive. Per disabilitare SAML per i dispositivi che eseguono queste versioni, devi disabilitare SAML come opzione di accesso client su Tableau Server.
    5. Per il reindirizzamento di disconnessione SAML, se il tuo IdP supporta il single logout (SLO), immetti la pagina verso cui desideri reindirizzare gli utenti dopo la disconnessione, in relazione al percorso inserito per l’URL restituito di Tableau Server.
    6. (Facoltativo) Per la fase 7, procedi come segue:
        
        - Aggiungi un valore separato da virgole per l’attributo `AuthNContextClassRef`. Per maggiori informazioni sull’utilizzo di questo attributo, consulta [Note di compatibilità e requisiti di SAML](https://help.tableau.com/current/server/it-it/saml_requ.htm#compatibility).
        - Specifica un attributo di dominio se non si invia il dominio come parte del nome utente (ad es.`domain\username` ). Per maggiori informazioni, consulta [Quando si eseguono più domini](https://help.tableau.com/current/server/it-it/saml_requ.htm#multiple_domains).
    7. (Facoltativo) Per la fase 8, seleziona la casella di controllo Abilita l’acquisizione di attributi utente nei workflow di autenticazione. Per maggiori informazioni sugli attributi utente, consulta [Personalizzare e controllare l’accesso ai dati con gli attributi utente](#user_attributes).
        
        ![](/tableau/current/it-it/server/it-it/Img/tsm_ui_saml_user_attributes.png)
7. Dopo aver immesso le informazioni di configurazione, fai clic su Salva modifiche in sospeso.
8. Fai clic su Modifiche in sospeso nella parte superiore della pagina:
    
    ![Barra degli strumenti di Tableau Server Manager che indica la presenza di modifiche in sospeso.](/tableau/current/it-it/server/it-it/Img/tsm-ui-pending-changes-btn.png)
9. Fai clic su Applica modifiche e riavvia.

### Prima di iniziare

Prima di iniziare, procedi come segue:

- Vai al sito Web o all’applicazione del tuo IdP ed esporta il file XML dei metadati dell’IdP.
    
    Verifica che il codice XML dei metadati dal IdP includa un elemento SingleSignOnService, in cui l’associazione sia impostata su `HTTP-POST`, come nell’esempio seguente:
    
    `<md:SingleSignOnService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://SERVER-NAME:9031/idp/SSO.saml2"/>`

- Raccogli i file dei certificati e inseriscili in Tableau Server.
    
    Nella cartella Tableau Server, crea una nuova cartella denominata SAML e inserisci le copie dei file di certificato SAML in quella cartella. Ad esempio:
    
    `C:\Program Files\Tableau\Tableau Server\SAML`
    
    Questa è la posizione consigliata perché l’account utente che esegue Tableau Server ha le autorizzazioni necessarie per accedere a questa cartella.

### Fase 1. Configurare l’URL restituito, l’ID entità SAML e specificare i file di certificato e chiave

1. Apri la shell del prompt dei comandi e configura le impostazioni SAML per il server (sostituendo i valori dei segnaposto con il percorso dell’ambiente e i nomi dei file).
    
    `tsm authentication saml configure --idp-entity-id https://tableau-server --idp-metadata "C:\Program Files\Tableau\Tableau Server\SAML\<metadata-file.xml>" --idp-return-url https://tableau-server --cert-file "C:\Program Files\Tableau\Tableau Server\SAML\<file.crt>" --key-file "C:\Program Files\Tableau\Tableau Server\SAML\<file.key>"`
    
    Per maggiori informazioni, consulta `[tsm authentication saml configure](https://help.tableau.com/current/server/it-it/cli_authentication_tsm.htm#tsm-auth-saml-config)`.
2. Se stai utilizzando una chiave PKCS#8 protetta da una frase d’accesso, immetti la frase d’accesso come indicato di seguito:
    
    `tsm configuration set -k wgserver.saml.key.passphrase -v <passphrase>`
3. Se SAML non è già abilitato su Tableau Server, ad esempio lo stai configurando per la prima volta o lo hai disabilitato, abilitalo ora:
    
    `tsm authentication saml enable`
4. Applica le modifiche:
    
    `tsm pending-changes apply`
    
    Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/current/server/it-it/cli_pending-changes.htm#pending-changes-apply).

### Fase 2. Generare i metadati di Tableau Server e configurare l’IdP

1. Esegui il comando seguente per generare il file dei metadati XML necessario per Tableau Server.
    
    `tsm authentication saml export-metadata -f <file-name.xml>`
    
    Puoi specificare un nome di file oppure omettere il parametro`-f` per creare un file predefinito denominato `samlmetadata.xml`.
2. Sul sito Web del tuo IdP o nella sua applicazione:
    
    - aggiungi Tableau Server come provider di servizi.
        
        Per informazioni su come eseguire questa operazione, consulta la documentazione dell’utente. Come parte del processo di configurazione di Tableau Server come fornitore di servizi, importerai il file di metadati di Tableau Server che hai generato dal comando `export-metadata`.
    - Conferma che IdP utilizza il Nome utente come attributo per verificare gli utenti.

### Fase 3. Associare le asserzioni

In alcuni casi, potrebbe essere necessario modificare i valori delle asserzioni nella configurazione di Tableau Server per far corrispondere i nomi delle asserzioni che vengono passati dal tuo IdP.

Puoi trovare i nomi delle asserzioni nella configurazione SAML dell’IdP. Se dal tuo IdP vengono passati nomi di asserzioni diverse, devi aggiornare Tableau Server per utilizzare lo stesso valore di asserzione.

**Suggerimento:** le "asserzioni" sono un componente chiave di SAML e il concetto di mappatura delle asserzioni all’inizio può essere complicato. Può essere contestualizzarlo in ambito di dati tabulari, in cui il nome dell’asserzione (attributo) è equivalente a un’intestazione di colonna nella tabella. Immetti il nome dell'"intestazione" invece di un esempio di un valore che potrebbe essere visualizzato in tale colonna.

La tabella seguente mostra i valori predefiniti delle asserzioni e la chiave di configurazione che memorizza il valore.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 34%;"></colgroup><tbody><tr><th>Asserzione</th><th>Valore di default</th><th>Chiave</th></tr><tr><td>Nome utente</td><td><code>username</code></td><td><code>wgserver.saml.idpattribute.username</code></td></tr><tr><td>Nome visualizzato</td><td><code>displayName</code></td><td><p>Tableau non supporta questo tipo di attributo.</p></td></tr><tr><td>E-mail</td><td><code>email</code></td><td><p>Tableau non supporta questo tipo di attributo.</p></td></tr><tr><td>Dominio</td><td>(non mappato per impostazione predefinita)</td><td><code>wgserver.saml.idpattribute.domain</code></td></tr></tbody></table>

Per modificare un dato valore, esegui il comando `tsm configuration set` con la coppia chiave:valore appropriata.

Ad esempio, per modificare l’asserzione `username` al valore `name`, esegui questi comandi:

`tsm configuration set -k wgserver.saml.idpattribute.username -v name`

`tsm pending-changes apply`

In alternativa, puoi utilizzare il comando `[tsm authentication saml map-assertions](https://help.tableau.com/current/server/it-it/cli_authentication_tsm.htm#TSMmap_assertions)` per modificare un determinato valore.

Ad esempio, per impostare l’asserzione del dominio su un valore denominato `domain` e specificare il relativo valore come "example.myco.com", esegui questi comandi:

`tsm authentication saml map-assertions --domain example.myco.com`

`tsm pending-changes apply`

### Facoltativo: disabilitare i tipi di client dall’uso di SAML

Per impostazione predefinita, sia Tableau Desktop che l’applicazione Tableau Mobile consentono l’autenticazione SAML.

Se il tuo IdP non supporta questa funzionalità, puoi disabilitare l’accesso SAML per i client Tableau utilizzando i comandi seguenti:

`tsm authentication saml configure --desktop-access disable`

`tsm authentication saml configure --mobile-access disable`

**Nota**: L’opzione `--mobile-access disable` è ignorata dai dispositivi che utilizzano l’applicazione Tableau Mobile nella versione 19.225.1731 e successive. Per disabilitare SAML per i dispositivi che eseguono queste versioni, devi disabilitare SAML come opzione di accesso client su Tableau Server.

`tsm pending-changes apply`

### Facoltativo: aggiungere il valore AuthNContextClassRef

Aggiungi un valore separato da virgole per l’attributo `AuthNContextClassRef`. Per maggiori informazioni sull’utilizzo di questo attributo, consulta [Note di compatibilità e requisiti di SAML](https://help.tableau.com/current/server/it-it/saml_requ.htm#compatibility).

Per impostare l’attributo, esegui questi comandi:

`tsm configuration set -k wgserver.saml.authcontexts -v <value>`

`tsm pending-changes apply`

## Testa la configurazione

1. Nel browser Web apri una nuova pagina o scheda e immetti la URL Tableau Server .
    
    ![Una finestra vuota del browser Web visualizza “http://tableau\_server” nella barra degli indirizzi.](/tableau/current/it-it/server/it-it/Img/saml_browser.png)
    
    Il browser ti reindirizza al modulo di accesso di IdP.
2. Inserisci il tuo nome utente e password per l’accesso singolo.
    
    ![Finestra di dialogo di accesso SAML con i campi per nome utente e password.](/tableau/current/it-it/server/it-it/Img/saml_idp_signon.png)
    
    L’IdP verifica le tue credenziali e ti reindirizza alla pagina inizialeTableau Server.

## Personalizzare e controllare l’accesso ai dati con gli attributi utente

Gli attributi utente sono metadati utente definiti dall’organizzazione. Gli attributi utente possono essere utilizzati per determinare l’accesso in un tipico modello di autorizzazione di controllo degli accessi basato su attributi (ABAC, Attribute-Based Access Control). Gli attributi utente possono riferirsi a qualsiasi aspetto del profilo utente, ad esempio ruoli lavorativi, appartenenza al reparto, livello di gestione e così via. Potrebbero anche essere associati a contesti utente in fase di esecuzione, ad esempio la località da cui l’utente ha eseguito l’accesso o la sua lingua preferita.

Includendo gli attributi utente nel flusso di lavoro, puoi controllare e personalizzare l’esperienza utente tramite l’accesso ai dati e la personalizzazione.

- **Accesso ai dati**: gli attributi utente possono essere utilizzati per applicare criteri di sicurezza dei dati. In questo modo si garantisce che gli utenti visualizzino solo i dati per cui sono autorizzati.
- **Personalizzazione**: trasmettendo attributi utente, quali la posizione e il ruolo, è possibile personalizzare i tuoi contenuti in modo da mostrare solo le informazioni pertinenti per l’utente che vi accede e facilitando il reperimento delle informazioni necessarie.

**Riepilogo della procedura per la trasmissione degli attributi utente**

Il processo di abilitazione degli attributi utente in un flusso di lavoro è riepilogato nelle fasi seguenti:

1. Abilitare l’impostazione degli attributi utente
2. Includere gli attributi utente nell’asserzione
3. Verificare che l’autore dei contenuti includa le funzioni degli attributi utente e i filtri pertinenti
4. Esaminare i contenuti

### Fase 1: abilitare l’impostazione degli attributi utente

Per motivi di sicurezza, gli attributi utente vengono convalidati in un flusso di lavoro di autenticazione solo quando l’impostazione degli attributi utente è abilitata da un amministratore del server.

1. Apri TSM in un browser:
    
    https://<nome-computer-tsm>:8850. Per maggiori informazioni, consulta [Accedere all’interfaccia utente Web di Tableau Services Manager](https://help.tableau.com/current/server/it-it/sign_in_tsm.htm).
2. Nella scheda CONFIGURAZIONE seleziona Identità e accesso utente > Metodo di autenticazione.
3. In Metodo di autenticazione seleziona SAML nel menu a discesa.
4. Nella **Fase 8** seleziona la casella di controllo Abilita l’acquisizione di attributi utente durante l’autenticazione SAML.
5. Al termine, effettua le seguenti operazioni:
    
    1. Fai clic su Salva modifiche in sospeso.
    2. Fai clic sul pulsante Modifiche in sospeso nella parte superiore della pagina.
    3. Fai clic su Applica modifiche e riavvia.

### Fase 2: includere gli attributi utente nell’asserzione

Assicurati che l'asserzione contenga gli attributi utente.

**Nota:** gli attributi nella risposta SAML sono soggetti al limite di 4096 caratteri, ad eccezione degli attributi `scope` o `scp`. Se gli attributi nella risposta, inclusi gli attributi utente, superano questo limite, Tableau rimuove gli attributi e passa invece l'attributo `ExtraAttributesRemoved`. L’autore di contenuti può quindi creare un calcolo con l’attributo `ExtraAttributesRemoved` per determinare come visualizzare i contenuti agli utenti quando l’attributo è stato rilevato.

**Esempio**

Supponiamo di avere un dipendente, Fred Suzuki, un manager che opera nella regione South. Desideri assicurarti che, quando Fred esamina i report, possa visualizzare solo i dati relativi alla regione di competenza. In uno scenario di questo tipo, potresti includere l'attributo utente Region nella risposta SAML come nell'esempio seguente.

<saml:Assertion xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion"
	<saml;Issuer">https://myidp.okta.com/saml</saml:Issuer">
   <saml;Subject">
	  <saml:NameId Format="urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress"fsuzuki@example.com</saml:NameID">
   <saml:AttributeStatement xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml:Attribute Name="Region" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml:AttributeValue">South</saml:AttributeValue">
    	</saml:Attribute">
   </saml:AttributeStatement">
</saml:Assertion">

### Fase 3: verificare che l’autore dei contenuti includa le funzioni degli attributi utente e i filtri pertinenti

Verifica che l’autore dei contenuti includa le funzioni degli attributi utente e i relativi filtri per controllare i dati visualizzabili nei suoi contenuti. Per garantire che le asserzioni degli attributi utente vengano passate a Tableau, il contenuto deve contenere una delle seguenti funzioni per gli attributi utente:

- `USERATTRIBUTE('attribute_name')`
- `USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')`

La funzione utilizzata dall’autore dei contenuti varia a seconda che gli attributi utente restituiscano un singolo valore o più valori. Per maggiori informazioni su queste funzioni ed esempi di ciascuna, consulta [Funzioni utente](https://help.tableau.com/current/pro/desktop/it-it/functions_functions_user.htm#user_attributes) nella Guida di Tableau.

**Note:**

- L’anteprima dei contenuti con queste funzioni non è disponibile durante l’authoring in Tableau Desktop o Tableau Cloud. La funzione restituirà NULL o FALSE. Per essere certi che le funzioni utente funzionino come previsto, consigliamo all’autore di esaminare le funzioni dopo aver reso disponibili i contenuti.
- Per essere certo che i contenuti vengano visualizzati come previsto, l’autore dei contenuti può provare a includere un calcolo che utilizza l’attributo `ExtraAttributesRemoved` che 1) verifica la presenza di tale attributo e 2) se presente, determina cosa fare con i contenuti, ad esempio mostrare un messaggio. Tableau aggiungerà l'attributo `ExtraAttributesRemoved` e rimuoverà tutti gli altri attributi (ad eccezione di `scp` o `scope`) solo quando gli attributi nel codice XML SAML superano i 4096 caratteri. Questo per garantire prestazioni ottimali e rispettare le limitazioni di archiviazione.

**Esempio**

Riprendendo l’esempio introdotto nella [Fase 2: includere gli attributi utente nell’asserzione](#step_pass_user_attribute) riportata in precedenza, per passare l’asserzione dell’attributo utente “Region” a una cartella di lavoro, l’autore può includere `USERATTRIBUTEINCLUDES`. Ad esempio, `USERATTRIBUTEINCLUDES('Region', [Region])`, dove 'Region' è l’attributo utente e \[Region\] è una colonna nei dati. Utilizzando il nuovo calcolo, l’autore può creare una tabella con i dati relativi a Manager e Sales. Dopo l’aggiunta del calcolo, la cartella di lavoro restituisce i valori “False” come previsto.

![](/tableau/current/it-it/server/it-it/Img/uaf_calc_view.png)

Per visualizzare solo i dati associati alla regione South nella cartella di lavoro incorporata, l’autore può creare un filtro e personalizzarlo per mostrare i valori quando la regione South è “True”. Quando viene applicato il filtro, la cartella di lavoro diventa vuota come previsto perché la funzione restituisce valori “False” e il filtro è personalizzato per mostrare solo i valori “True”.

![](/tableau/current/it-it/server/it-it/Img/uaf_filter_view.png)

### Fase 4: esaminare i contenuti

Esamina e convalida i contenuti.

**Esempio**

Per concludere l’esempio della [Fase 3: verificare che l’autore dei contenuti includa le funzioni degli attributi utente e i filtri pertinenti](#step_include_uaf) precedente, puoi notare che i dati di Sales nella vista sono personalizzati per Fred Suzuki perché il suo contesto utente è la regione South.

![](/tableau/current/it-it/server/it-it/Img/uaf_embedded_view_south.png)

I manager delle regioni rappresentate nella cartella di lavoro dovrebbero vedere il valore associato alla propria regione. Ad esempio, Sawdie Pawthorne della regione West visualizza i dati specifici della propria regione.

![](/tableau/current/it-it/server/it-it/Img/uaf_embedded_view_west.png)

I manager le cui regioni non sono rappresentate nella cartella di lavoro visualizzano una cartella di lavoro vuota.

### Problemi noti e limitazioni

Esistono alcuni problemi noti e limitazioni da considerare quando utilizzi le funzioni degli attributi utente.