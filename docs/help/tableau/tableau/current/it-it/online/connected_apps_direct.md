---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6a65e55a253529c6963903ba12b1293e6cbcded8dc889a31540aee3a85f158d
title: Configurare le app connesse con un trust diretto
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/connected_apps_direct.md
canonical_url: https://help.tableau.com/current/online/it-it/connected_apps_direct.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28233340b55ef3b4162001ed4b9b08335c9ce436039c62974899f1b6f83d9ec7
description: Configure a connected app with direct trust using a secret and JWT for embedded content.
---
[Passa al contenuto principale](#main-content)

# Configurare le app connesse con un trust diretto

Disponibili dall’inizio di gennaio 2022, le app connesse di Tableau consentono un’esperienza di autenticazione semplice e sicura, facilitando una relazione di trust esplicita tra il sito Tableau Cloud e le applicazioni esterne.

**Nota:** affinché il token di sessione sia valido, gli orologi dell’applicazione esterna e del server che ospita l’applicazione esterna devono essere impostati su UTC (tempo coordinato universale). Se uno degli orologi utilizza uno standard diverso, l’app connessa non verrà considerata attendibile.

## Come funzionano le app connesse di Tableau con trust diretto

La relazione di trust tra il sito Tableau Cloud e l’applicazione esterna viene stabilita e verificata tramite un token di autenticazione nello standard JWT (JSON Web Token), che utilizza un segreto condiviso fornito dall’app connessa di Tableau e firmato dall’applicazione esterna.

### Componenti principali di un’app connessa

I seguenti componenti dell’app connessa funzionano insieme al token JWT nell’applicazione esterna per autenticare gli utenti e visualizzare il contenuto incorporato.

- **Segreti:** i segreti sono chiavi condivise da Tableau e dall’applicazione esterna. Sono utilizzati nelle firme che formano il token JWT. È necessario un segreto quando si utilizzano app connesse per incorporare l’autenticazione o API REST. I segreti possono essere creati in un’app connessa, non scadono e rimangono validi fino all’eliminazione.
- **Elenco consentiti di dominio (solo per incorporamento workflow):** puoi specificare un elenco di domini consentiti in ogni app connessa. Il contenuto di Tableau incorporato tramite un’app connessa è consentito solo nei domini specificati. Ciò aiuta a garantire che i contenuti siano esposti nei domini protetti e approvati dalla tua azienda.
- **Livello di accesso (solo per incorporamento workflow):** puoi specificare quale contenuto può essere incorporato tramite un’app connessa associando un’app connessa a un progetto o a tutti i progetti. Se specifichi un progetto, solo il contenuto del progetto selezionato può essere incorporato tramite l’app connessa. Se desideri specificare più progetti, devi utilizzare l’API REST di Tableau.

### Flusso di lavoro dell’app connessa

#### Incorporamento di flussi di lavoro

Il diagramma seguente illustra come funziona l’autenticazione tra l’applicazione esterna (server Web e pagina Web) e l’app connessa di Tableau.

![Diagramma che illustra il flusso di dati tra una pagina Web, un’applicazione esterna e Tableau.](/tableau/current/it-it/online/it-it/Img/connectedapp_how.png)

1. **L’utente visita la pagina Web:** quando un utente visita il contenuto incorporato in una pagina Web, la pagina Web invia una richiesta GET all’applicazione esterna per recuperare il codice HTML per la pagina Web.
2. **L’applicazione esterna crea un token di autenticazione:** l’applicazione esterna crea un token JWT, che contiene un segreto dell’app connessa (vedi la fase 3 di seguito per ulteriori requisiti del token JWT) e l’ambito dell’accesso utente per il contenuto incorporato. Il segreto viene firmato dall’applicazione esterna ed è utilizzato per la verifica della relazione di trust in una fase successiva.
3. **L’applicazione esterna risponde con il token di autenticazione:** l’applicazione esterna risponde alla pagina con il token JWT nell’URL del contenuto incorporato chiamato dalla pagina Web.
4. **La pagina Web richiede il contenuto a Tableau**: nel tentativo di caricare il contenuto incorporato, la pagina Web chiama l’URL del contenuto incorporato, che invia una richiesta GET a Tableau.
5. **Tableau convalida il token:** Tableau riceve il token JWT e verifica la relazione di trust con l’applicazione esterna identificando l’app connessa e il segreto condiviso utilizzati nel token JWT. Tableau crea quindi una sessione per l’utente. La sessione rispetta non solo gli ambiti di incorporamento definiti nel token JWT, ma anche le restrizioni specificate nell’app connessa, inclusi i domini consentiti e i progetti consentiti.
6. **Tableau restituisce il contenuto in base al contesto di incorporamento limitato:** il contenuto incorporato viene caricato solo quando la pagina si trova in un dominio consentito e il contenuto viene pubblicato in un progetto consentito (se applicabile). L’utente autenticato può interagire solo con il contenuto incorporato nell’ambito definito nel token JWT.

## Creare un’app connessa

### Fase 1. Creare un’app connessa

Crea un’app connessa dalla pagina Impostazioni di Tableau Cloud.

1. In qualità di amministratore del sito, accedi a Tableau Cloud.
2. Dal riquadro di sinistra seleziona Impostazioni > App connesse.
3. Seleziona sulla freccia rivolta verso il basso del pulsante Nuova app connessa e seleziona Trust diretto.
4. Nella finestra di dialogo Crea app connessa esegui _una_ delle seguenti operazioni:
    - Per _i workflow di autorizzazione dell’API REST (inclusi i workflow di autorizzazione dell’API dei metadati che utilizzano l’API REST per l’autenticazione)_, immetti un nome per l’app connessa nella casella di testo Nome app connessa e seleziona il pulsante Crea.
        
        **Nota:** puoi ignorare le opzioni Livello di accesso ed Elenco consentiti di dominio durante la configurazione di un’app connessa per l’autorizzazione dell’API REST e dell’API dei metadati.
    - Per l’_incorporamento di flussi di lavoro_, procedi come segue:
        1. Nella casella di testo Nome app connessa inserisci un nome per l’app connessa.
        2. Dal menu a discesa Si applica a seleziona Tutti i progetti o Un solo progetto per controllare quali viste o metriche possono essere incorporate. Se selezioni l’opzione "Un solo progetto", seleziona il progetto specifico a cui applicare l’ambito. Per maggiori informazioni su queste due opzioni, consulta [Livello di accesso (solo incorporamento di flussi di lavoro)](#projects).
            
            **Note:** 
            
            - Nel mese di ottobre 2023 (Tableau 2023.3), Tableau ha ritirato la possibilità di incorporare le metriche.
            - A febbraio 2024 (Tableau 2024.1), puoi specificare più progetti utilizzando l’API REST di Tableau. Per maggiori informazioni, consulta i metodi [Crea app connessa](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api_ref_connected_app.htm#create_connectedapp) e [Aggiorna app connessa](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api_ref_connected_app.htm#update_connectedapp) nella Guida dell’API REST.
        3. Nell’elenco consentiti di dominio specifica i domini utilizzando le regole descritte di seguito in [Formattazione del dominio](#domain_formatting) per controllare dove è possibile incorporare le viste o le metriche.
            
            **Importante:** ti consigliamo di utilizzare l’elenco consentiti dei domini come procedura consigliata di sicurezza per garantire che il contenuto di Tableau sia incorporato solo nelle posizioni consentite.
        4. Al termine, seleziona il pulsante Crea.
            
            ![Modulo per la creazione di un’app connessa, inclusi i campi per il nome dell’app, il livello di accesso e l’elenco dei domini consentiti.](/tableau/current/it-it/online/it-it/Img/connectedapp_create.png)
5. Accanto al nome dell’app connessa, seleziona il menu Azioni e quindi Abilita. Per motivi di sicurezza, un’app connessa è disabilitata per impostazione predefinita quando viene creata.
    
    ![Finestra di dialogo per l’abilitazione, la modifica o l’eliminazione di app connesse.](/tableau/current/it-it/online/it-it/Img/connectedapp_action_menu.png)
6. Prendi nota dell’ID dell’app connessa, anche denominato ID client, da utilizzare nella fase 3 di seguito.
    
    ![Il tuo ID client e un pulsante di copia.](/tableau/current/it-it/online/it-it/Img/connectedapp_clientid.png)

### Fase 2. Generare un segreto

Puoi generare un totale di due segreti per ogni app connessa. Il secondo segreto può essere utilizzato a scopo di rotazione dei segreti, in modo da evitare problemi se un segreto viene compromesso.

1. Nella pagina dei dettagli dell’app connessa creata nella fase 1 seleziona il pulsante Genera nuovo segreto.
2. Prendi nota dell’ID e del valore del segreto da utilizzare nella fase 3 di seguito.
    
    ![Data di generazione, ID e valore di un’azione.](/tableau/current/it-it/online/it-it/Img/connectedapp_secret.png)

### Fase 3. Configurare il token JWT

Dopo aver generato un segreto, vuoi consentire all’applicazione esterna di inviare un token JWT valido. JWT è uno standard utilizzato per trasferire in modo sicuro le informazioni tra due parti. Il token JWT è firmato dall’applicazione esterna per inviare informazioni in modo sicuro a Tableau Cloud. Il token JWT fa riferimento all’app connessa, all’utente per cui viene generata la sessione e al livello di accesso che l’utente deve avere.

Un token JWT valido include le seguenti informazioni:

- ID dell’app connessa, anche denominato ID client, dalla fase 1
- ID e valore del segreto generati nella fase 2
- Attestazioni registrate e intestazione:<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 126px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 126px;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Attestazione</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Nome</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Descrizione o valore richiesto</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>kid</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID segreto</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Obbligatorio (nell’intestazione). Identificatore della chiave segreta dell’app connessa.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>iss</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rilasciato da</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Obbligatorio (nell’intestazione). URI dell’emittente univoco che identifica l’app connessa attendibile e la relativa chiave di firma.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>alg</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Algoritmo</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Obbligatorio (nell’intestazione). Algoritmo di firma JWT. È supportato solo HS256.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>sub</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Oggetto</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Nome utente (indirizzo e-mail) dell’utente autenticato di <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>aud</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Destinatari</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Il valore deve essere be: "<code>tableau</code>".</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>exp</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ora di scadenza</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Un token JWT valido non deve essere scaduto. L’ora di scadenza (in formato UTC) del token JWT deve rientrare nel periodo di validità massimo, che è di 10 minuti.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>jti</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID JWT</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Obbligatorio come attestazione. L’attestazione ID JWT fornisce un identificatore univoco per il token JWT, applicando la distinzione tra maiuscole e minuscole.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>scp</code>"<p><b style="font-style: normal;">Importante:</b> non utilizzare "<code>scope</code>".</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ambito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Per l’<i>incorporamento di flussi di lavoro</i>, i valori supportati includono:<p>"<code>tableau:views:embed</code>"<br>"<code>tableau:views:embed_authoring</code>"<br>"<code>tableau:metrics:embed</code>” (ritirato a ottobre 2023 in Tableau 2023.3)<br>"<code>tableau:ask_data:embed</code>" (ritirato a febbraio 2024 in Tableau 2024.1)</p><p><b>Note:</b></p><ul><li>I valori devono essere passati come tipo di elenco.</li><li>Per <code>tableau:views:embed</code> e <code>tableau:views:embed_authoring</code>, l’ambito rispetta le autorizzazioni degli utenti già configurate in <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> e consente agli utenti di interagire con gli strumenti nella vista incorporata, se disponibili nella vista originale.</li><li>È consigliabile che il codice di incorporamento escluda il parametro toolbar. Per maggiori informazioni, consulta <a href="#known_issues" class="xref">Problemi noti (solo incorporamento di flussi di lavoro)</a> di seguito.</li></ul><p>Per <i>i workflow di autorizzazione dell’API REST</i>, consulta <a href="https://help.tableau.com/current/online/it-it/connected_apps_scopes.htm#scopes" class="xref">Metodi API REST che supportano l’autorizzazione JWT</a>.</p><p>Per <i>i flussi di lavoro dell’API dei metadati che utilizzano l’API REST per l’autenticazione</i>, l’unico ambito supportato è <code>tableau:content:read</code>.</p><p>Per <i>i flussi di lavoro del servizio VizQL Data che utilizzano l’API REST per l’autenticazione</i>, l’unico ambito supportato è <code>tableau:viz_data_service:read</code>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>https://tableau.com/oda</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Accesso su richiesta - attestazione (abilita la funzionalità)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Solo per l’<i>incorporamento di flussi di lavoro</i>.<p>Il valore deve essere "<code>true</code>" e devono essere specificati uno o più gruppi di Tableau Cloud (vedi la riga seguente). Per maggiori informazioni, inclusi prerequisiti come la licenza di Embedding Analytics o di Blocchi Viewer basati sulla capacità, consulta la pagina <a href="https://help.tableau.com/current/api/embedding_api/it-it/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">Personalizzare e controllare l’accesso ai dati</a> (in inglese) nella Guida dell’API di incorporamento di Tableau v3.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2"><code>https://tableau.com/groups</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Accesso su richiesta - attestazione (specifica il nome del gruppo)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Solo per l’<i>incorporamento di flussi di lavoro</i>.<p>Il valore deve corrispondere al nome di uno o più gruppi di Tableau Cloud. Per maggiori informazioni, inclusi prerequisiti come la licenza di Embedding Analytics o di Blocchi Viewer basati sulla capacità, consulta la pagina <a href="https://help.tableau.com/current/api/embedding_api/it-it/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">Personalizzare e controllare l’accesso ai dati</a> (in inglese) nella Guida dell’API di incorporamento di Tableau v3.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Appartenenza ai gruppi dinamica</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Solo per l’<i>incorporamento di flussi di lavoro</i>.<p>Il valore deve corrispondere al nome di uno o più gruppi di Tableau Cloud. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/online/it-it/to_add_users_groups.htm#assertions" class="xref">Appartenenza ai gruppi dinamica con le asserzioni</a>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Attributo utente)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Valori degli attributi utente)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Solo per l’<i>incorporamento di flussi di lavoro</i>.<p>È possibile includere attributi utente nel token Web JSON. Quindi, quando le funzioni degli attributi utente vengono utilizzate in contenuti incorporati, Tableau controlla il contesto dell’utente autenticato e determina quali dati possono essere visualizzati in fase di esecuzione.</p><p><b>Note:</b></p><ul><li><p>Consulta la Guida dell’<a href="https://help.tableau.com/current/api/embedding_api/it-it/docs/embedding_api_user_attributes.html#known-issues" target="_blank">API di incorporamento di Tableau versione 3</a> per informazioni sui <i>problemi noti</i> e sulle <i>limitazioni</i> che potrebbero interessare il tuo flusso di lavoro.</p></li><li><p>Affinché l’attributo utente funzioni, 1) devi abilitare l’impostazione <span class="uicontrol">Controlla accesso utente nei workflow di autenticazione</span> e 2) l’autore del contenuto deve creare una <a href="https://help.tableau.com/current/pro/desktop/it-it/functions_functions_user.htm#user_attributes" target="_blank">funzione per gli attributi utente</a>.</p></li><li>Gli attributi utente sono sensibili alle maiuscole e minuscole.</li></ul></td></tr></tbody></table>

#### Token JWT di esempio

Ecco alcuni token JWT di esempio nei linguaggi Java e Python. Gli esempi Java e Python utilizzano rispettivamente la libreria nimbus-jose-jwt e la libreria PyJWT.

**Java**

import com.nimbusds.jose.\*;
import com.nimbusds.jose.crypto.\*;
import com.nimbusds.jwt.\*;

import java.util.\*;

...

String secret = "secretvalue";
	String kid = "connectedAppSecretId";
	String clientId = "connectedAppClientId";
	List<String> scopes = new
ArrayList<>(Arrays.asList("tableau:views:embed"));
	String username = "user@domain.com";
	JWSSigner signer = new MACSigner(secret);
	JWSHeader header = new
JWSHeader.Builder(JWSAlgorithm.HS256).keyID(kid).customParam("iss", clientId).build();
	JWTClaimsSet claimsSet = new JWTClaimsSet.Builder()
		.issuer(clientId)
		.expirationTime(new Date(new Date().getTime() + 60 \* 1000)) //expires in 1 minute
		.jwtID(UUID.randomUUID().toString())
		.audience("tableau")
		.subject("username")
		.claim("scp", scopes)
		.claim("https://tableau.com/oda", "true")
		.claim("https://tableau.com/groups", "Contractors", "Team C", "Group1", "Group2")
		.claim("Region", "East")
		.build();
	SignedJWT signedJWT = new SignedJWT(header, claimsSet);
	signedJWT.sign(signer);
	model.addAttribute("token", signedJWT.serialize());

**Python**

import jwt

token = jwt.encode(
	{
		"iss": connectedAppClientId,
		"exp": datetime.datetime.utcnow() + datetime.timedelta(minutes=5),
		"jti": str(uuid.uuid4()),
		"aud": "tableau",
		"sub": user,
		"scp": \["tableau:views:embed", "tableau:metrics:embed"\],
		        "https://tableau.com/oda":"true",
		        "https://tableau.com/groups": \["Contractors", "Team C", "Group1", "Group2"\],
		        "Region": "East"
	},
		connectedAppSecretKey,
		algorithm = "HS256",
		headers = {
		'kid': connectedAppSecretId,
		'iss': connectedAppClientId
        }
  )

Dopo aver configurato il token JWT, quando il codice viene eseguito dall’applicazione esterna, genererà un token.

### Fase 4. Fasi successive

#### Per l’incorporamento di flussi di lavoro

Dopo che il token JWT è stato configurato, devi aggiungere il codice di incorporamento alla tua applicazione esterna. Assicurati di includere il token JWT valido configurato nella fase 3 nel componente Web chiamato dall’applicazione esterna.

Per maggiori informazioni sull’incorporamento del contenuto di Tableau e sulle funzionalità supportate nell’incorporamento dei flussi di lavoro, consulta quanto segue:

- Incorpora il contenuto di Tableau utilizzando l’[API di incorporamento Tableau versione 3](https://help.tableau.com/current/api/embedding_api/en-us/index.html).
- Attributi utente per il controllo degli accessi basato su attributi (ABAC), l’accesso su richiesta e l’appartenenza ai gruppi dinamici, consulta l’argomento che spiega come [personalizzare e controllare l’accesso ai dati](https://help.tableau.com/current/api/embedding_api/it-it/docs/embedding_api_user_attributes.html) nell’API di incorporamento di Tableau versione 3.
- Incorpora le metriche. Consulta l’argomento [Incorporare le metriche nelle pagine Web](https://help.tableau.com/current/pro/desktop/it-it/embed_metrics.htm) nella Guida di Tableau. Nel mese di ottobre 2023 (Tableau 2023.3) è stata ritirata la possibilità di incorporare parametri.

**Nota:** affinché gli utenti possano eseguire correttamente l’autenticazione quando accedono ai contenuti incorporati, i browser devono essere configurati in modo da consentire i cookie di terze parti.

#### Per i workflow di autorizzazione dell’API REST

Dopo che il token JWT è stato configurato, è necessario aggiungere il token JWT valido alla richiesta di accesso all’API REST per l’accesso autorizzato. Per maggiori informazioni, consulta [Ambiti di accesso per le app connesse](https://help.tableau.com/current/online/it-it/connected_apps_scopes.htm).

#### Per i flussi di lavoro dell’API dei metadati

Dopo averlo configurato, devi aggiungere il token JWT valido alla richiesta di accesso all’API REST. Per maggiori informazioni, consulta [Ambiti di accesso per le app connesse](https://help.tableau.com/current/online/it-it/connected_apps_scopes.htm).

#### Per i token esterni per i flussi di lavoro SCIM

Dopo aver configurato il token Web JSON, è necessario aver configurato l’autenticazione SAML e aver abilitato la funzionalità di SCIM. Per maggiori informazioni, consulta [Configurare le app connesse con un trust diretto](#scim).

## Gestire un’app connessa

La pagina App connesse consente di gestire tutte le app connesse per il sito. Puoi eseguire attività come la creazione, l’eliminazione e la disabilitazione di app connesse, nonché revocare o generare nuovi segreti se i segreti esistenti sono stati compromessi.

1. In qualità di amministratore del sito, accedi a Tableau Cloud.
2. Dal riquadro di sinistra seleziona Impostazioni > App connesse.
3. Seleziona la casella di controllo accanto all’app connessa che desideri gestire ed esegui una o più delle seguenti operazioni:
    
    - **Genera un nuovo segreto** in base alla tempistica di rotazione specificata dai criteri di sicurezza della tua organizzazione. Per generare un segreto aggiuntivo, fai clic sul nome dell’app connessa, quindi sul pulsante Genera nuovo segreto. Un’app connessa può avere un massimo di due segreti. Entrambi i segreti possono essere attivi contemporaneamente, non scadono e rimangono validi fino all’eliminazione.
    - **Esamina i dettagli dell’app connessa** selezionando il nome dell’app connessa per vedere quando è stata creata, il relativo ID, gli ambiti del progetto e del dominio e i relativi segreti.
    - **Modifica l’ambito o il dominio del progetto**. Nel menu Azioni seleziona Modifica. Apporta le modifiche e seleziona Aggiorna.
        
        **Nota:** se modifichi gli ambiti del progetto o del dominio e il contenuto incorporato non esiste né nel nuovo progetto né nel nuovo dominio, la vista o la metrica incorporata non potrà essere visualizzata e agli utenti verrà mostrato un errore quando accedono al contenuto incorporato.
    - **Elimina un segreto** selezionando il nome dell’app connessa. Nella pagina dell’app connessa fai clic su Azioni accanto al segreto, quindi seleziona Elimina. Nella finestra di dialogo di conferma seleziona nuovamente Elimina.
        
        **Nota:** se il segreto dell’app connessa viene utilizzato da un’applicazione esterna, la metrica o la vista incorporata non può essere visualizzata dopo l’eliminazione del segreto. Per maggiori informazioni, consulta [Effetti della disabilitazione o dell’eliminazione di un’app connessa o dell’eliminazione di un segreto](#effects) di seguito.
    - **Disabilita un’app connessa**. Nel menu Azioni seleziona Disabilita. Se l’app connessa viene utilizzata da un’applicazione esterna, la metrica o la vista incorporata non può essere visualizzata dopo la disabilitazione dell’app connessa. Per maggiori informazioni, consulta [Effetti della disabilitazione o dell’eliminazione di un’app connessa o dell’eliminazione di un segreto](#effects) di seguito.
    
    ![Modulo che visualizza due codici client generati casualmente.](/tableau/current/it-it/online/it-it/Img/connectedapp_details.png)

### Effetti della disabilitazione o dell’eliminazione di un’app connessa o dell’eliminazione di un segreto

Per mostrare contenuto incorporato all’utente o abilitare l’accesso all’API REST tramite un’app connessa, l’app connessa deve essere abilitata e deve venire generato il relativo segreto. Se l’app connessa è utilizzata nell’applicazione esterna e viene disabilitata o eliminata, oppure il relativo segreto viene eliminato o sostituito, agli utenti verrà mostrato un errore 403.

Per evitare questo problema, assicurati che l’app di connessione sia abilitata e che il token JWT utilizzi l’ID e il valore del segreto corretti.

### Livello di accesso (solo incorporamento di flussi di lavoro)

Puoi selezionare uno dei due tipi di progetto durante la configurazione del livello di accesso di un’app connessa: Il livello di accesso controlla quali contenuti possono essere incorporati.

- **Tutti i progetti:** questa opzione consente di incorporare il contenuto in tutti i progetti.
- **Un solo progetto:** questa opzione consente di incorporare solo il contenuto nel progetto specificato. Se il progetto specificato contiene progetti nidificati, l’incorporamento del contenuto in tali progetti nidificati non è abilitato.

**Informazioni su più progetti**

A partire da febbraio 2024 (Tableau 2024.1), puoi abilitare il contenuto in più progetti per un’app connessa utilizzando solo l’API REST di Tableau. Per specificare i progetti, utilizza gli "ID progetto" nei metodi [Crea app connessa](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api_ref_connected_app.htm#create_connectedapp) o [Aggiorna app connessa](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api_ref_connected_app.htm#update_connectedapp).

**Nota:** quando sono configurati più progetti per l’app connessa, in Tableau viene visualizzato **Più progetti** come livello di accesso dell’app connessa. Se selezioni Un solo progetto o Tutti i progetti e aggiorni l’app connessa, l’opzione “Più progetti” non sarà più visibile. Se è necessario configurare nuovamente l’app connessa per più progetti, devi utilizzare l’API REST.

### Regole dell’elenco consentiti di dominio (solo incorporamento di flussi di lavoro)

L’elenco consentiti di dominio dell’app connessa ti consente di limitare l’accesso ai contenuti di Tableau incorporati a tutti i domini o ad alcuni domini oppure di escludere alcuni domini o bloccare tutti i domini.

**Importante:** ti consigliamo di utilizzare l’elenco consentiti dei domini come procedura consigliata di sicurezza per garantire che il contenuto di Tableau sia incorporato solo nelle posizioni consentite.

#### Opzioni per il dominio

Puoi selezionare una delle due opzioni durante la configurazione dell’elenco consentiti di dominio di un’app connessa:

- **Tutti i domini:** come opzione predefinita, questa opzione consente l’accesso illimitato al contenuto incorporato.
- **Solo domini specifici:** questa opzione ti offre la possibilità di limitare l’accesso al contenuto incorporato. Se utilizzi questa opzione, segui le regole di formattazione specificate nella sezione seguente, [Formattazione del dominio](#domain_formatting).

#### Formattazione del dominio

Nella casella di testo dell’elenco consentiti di dominio puoi inserire uno o più domini utilizzando gli esempi di formattazione seguenti.

**Nota:** le regole di formattazione del dominio si applicano anche quando si utilizzano i [metodi per le app connesse](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_connected_app.htm) dell’API REST di Tableau.

Ecco alcuni esempi di formattazione basati su scenari comuni:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Per specificare...</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Esempio</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Accesso al contenuto incorporato</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gamma di domini</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">*.myco.com</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Il contenuto incorporato è accessibile da tutti i sottodomini in myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tutte le porte</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com:*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Il contenuto incorporato è accessibile da tutte le porte in myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Porta specifica</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com:8080</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Il contenuto incorporato è accessibile solo dalla porta 8080 in myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Più domini discreti</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com<br>events.myco.com<br>ops.myco.com<br></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Il contenuto incorporato è accessibile da tutti e tre i domini.</p><p><b>Nota:</b> quando specifichi più domini, digita ciascun dominio su una nuova riga o separa i domini con uno spazio. Per l’API REST, i domini devono essere separati da uno spazio.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Solo traffico sicuro</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Il contenuto incorporato è accessibile in modo sicuro indipendentemente dal dominio.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Protezione del traffico verso tutte le porte per una gamma di domini</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://*myco.com:*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Il contenuto incorporato è accessibile in modo sicuro da tutte le porte in tutti i sottodomini di myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Nessun dominio</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">[nessun dominio]</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">L’accesso ai contenuti incorporati è bloccato.</td></tr></tbody></table>

### Problemi noti (solo incorporamento di flussi di lavoro)

Esistono alcuni problemi noti per l’utilizzo delle app connesse che verranno risolti in una versione futura.

- **Funzionalità della barra degli strumenti:** quando per il contenuto incorporato è definito il parametro toolbar, non tutte le funzionalità della barra degli strumenti funzioneranno. Per risolvere il problema, è consigliabile nascondere il parametro toolbar come nell’esempio seguente.
    
    <tableau-viz id='tab-viz' src='https://online.tableau.com/t/<your\_site>/...'
    	toolbar='hidden'>
    </tableau-viz>

- **Origini dati pubblicate:** le origini dati pubblicate impostate su Avvisa utente per le credenziali del database non verranno visualizzate. Per risolvere il problema, se possibile, è consigliabile che i proprietari delle origini dati incorporino le proprie credenziali del database.

- **Oggetti Chiedilo ai dati nelle dashboard incorporate:** gli oggetti Chiedilo ai dati nelle dashboard incorporate non verranno caricati. Nel mese di febbraio 2024 (Tableau 2024.1), Tableau ha ritirato Chiedilo ai dati.
- **Elenco consentiti per metriche e domini:** le viste delle metriche incorporate verranno visualizzate nonostante le restrizioni di accesso che potrebbero essere specificate negli elenchi consentiti per i domini delle app connesse. **Nota:** i dati delle metriche a cui si accede dalle barre degli strumenti delle viste incorporate funzioneranno come previsto. Nel mese di ottobre 2023 (Tableau 2023.3) è stata ritirata la possibilità di incorporare parametri.

## Risoluzione dei problemi

Puoi consultare [Risolvere i problemi relativi alle app connesse - Trust diretto](https://help.tableau.com/current/online/it-it/connected_apps_troubleshoot.htm) per errori che potrebbero essere associati all'app connessa e suggerimenti per la risoluzione dei problemi.