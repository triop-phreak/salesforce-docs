---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51b8898064913d0913a70bcf510877db3d2afd8b955beb9352c582434ceeb1fb
title: Configurare OAuth di IAM Identity Center per Amazon Redshift
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/config_oauth_redshift_iam_idc.md
canonical_url: https://help.tableau.com/current/online/it-it/config_oauth_redshift_iam_idc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12bf4d3c97cd12a70daaabbc3a71c3ab8f55b28d5f86c5face503032ca08366e
description: Set up Amazon Redshift IAM Identity Center OAuth federation, with driver setup and troubleshooting.
products:
  - Tableau Server
  - Tableau Desktop
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Configurare OAuth di IAM Identity Center per Amazon Redshift

Queste istruzioni si riferiscono al servizio IAM IDC di AWS più recente. Per l’integrazione con il servizio IAM originale, consulta [Configurare OAuth di IAM per Amazon Redshift](https://help.tableau.com/current/online/it-it/config_oauth_redshift_iam.htm).

A seconda del provider di identità, sono necessari diversi passaggi per configurare l’integrazione. Questa è una panoramica generale. Tableau non può fornire istruzioni dettagliate su come configurare AWS o l’IdP, ma l’approccio complessivo è descritto di seguito.

Per alcuni esempi dettagliati di implementazione dell'autenticazione con Redshift, consulta "[Integrate Tableau and Okta with Amazon Redshift using AWS IAM Identity Center](https://aws.amazon.com/blogs/big-data/integrate-tableau-and-okta-with-amazon-redshift-using-aws-iam-identity-center/)" e "[Integrate Tableau and Microsoft Entra ID with Amazon Redshift using AWS IAM Identity Center](https://aws.amazon.com/blogs/big-data/integrate-tableau-and-microsoft-entra-id-with-amazon-redshift-using-aws-iam-identity-center/)".

**Nota**: al momento, i token di aggiornamento monouso (talvolta chiamati token di aggiornamento graduale o rotazione dei token di aggiornamento) non sono supportati per le connessioni OAuth a Tableau Cloud basate su Tableau Bridge. Il supporto per questi token è previsto per una versione futura.

## Fase 1. Configurare il token IDP

1. Crea i client OAuth nell’IdP per Tableau Desktop e Tableau Server o Tableau Cloud. Il client Desktop dovrebbe abilitare `PKCE` e utilizzare reindirizzamenti `http://localhost`.
2. Aggiungi eventuali attestazioni personalizzate richieste da utilizzare per l’autorizzazione dei ruoli.
3. Crea i file di configurazione OAuth di Tableau. Consulta la documentazione su [GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth "Documentazione su GitHub per la creazione dei file di configurazione OAuth di Tableau.") e gli [esempi](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth "Esempi su GitHub per la creazione dei file di configurazione OAuth di Tableau."). Siamo lieti di ricevere esempi per altri IdP.
    
    1. Assicurati di anteporre il prefisso “`custom_`” agli ID di configurazione OAuth di Tableau.
        
        **Nota:** gli ID di configurazione OAuth prevedono un limite massimo di 36 caratteri. ID più lunghi potrebbero non generare un errore, ma non funzioneranno.
    2. Se il tuo IdP supporta la porta localhost dinamica, disabilita `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL`. In caso contrario, assicurati di aggiungere diversi URL di callback localhost all’elenco consentiti nel file di configurazione e nell’IdP.
4. Installa i nuovi file di configurazione di Tableau OAuth nella cartella `OAuthConfigs` associata a ciascuna applicazione sugli host desktop (Tableau Desktop, Tableau Prep Builder, Tableau Bridge) e su ciascun sito Tableau Server e Tableau Cloud che utilizzerà OAuth.

## Fase 2. Configurare l’IDP e i ruoli in AWS

Consulta la documentazione di AWS per informazioni su come eseguire questa operazione.

## Fase 3. Eseguire la connessione a Redshift

1. Esegui la connessione a Redshift.
2. Seleziona OAuth per Autenticazione.
3. Seleziona Identity Center per Tipo di federazione.
4. (Facoltativo) Specifica lo spazio dei nomi di Identity Center, se necessario.

![](/tableau/current/it-it/online/it-it/Img/redshift_oauth_idc_connect.png "Finestra di dialogo per la connessione a Redshift")

Se configurato correttamente, verrai reindirizzato all’IdP per l’autenticazione e l’autorizzazione dei token per Tableau. Tableau riceverà un token di accesso e i token di aggiornamento. Invierà il token di accesso al driver per l’autenticazione.

## Token

Per impostazione predefinita, Redshift OAuth IAM IDC passa il token di accesso al driver. Per i clienti locali, compresi quelli che utilizzano Tableau Bridge, puoi invece utilizzare un file TDC per passare il token ID.

<connection-customization class='redshift' enabled='true' version='10.0'>
	<vendor name='redshift' />
	<driver name='redshift' />
	<customizations>
		<customization name='CAP\_OAUTH\_FEDERATE\_ID\_TOKEN' value='yes'/>
	</customizations>
</connection-customization>

Per maggiori informazioni sulla configurazione e l'installazione dei file .tdc, consulta [Personalizzare e ottimizzare una connessione](https://help.tableau.com/current/pro/desktop/it-it/connect_customize.htm) e [Utilizzare un file .tdc con Tableau Server](https://help.salesforce.com/s/articleView?id=001458291&type=1).

## Okta

Se si utilizza Okta, è meglio utilizzare un “server di autorizzazione personalizzato” anziché il “server di autorizzazione dell’organizzazione”. I server di autorizzazione personalizzati sono più flessibili. Per impostazione predefinita, viene creato un server di autorizzazione personalizzato denominato “predefinito”. L’URL di autorizzazione dovrebbe essere simile al seguente:

https://${yourOktaDomain}/oauth2/{authServerName}/v1/authorize

![](/tableau/current/it-it/online/it-it/Img/redshift_oauth_idc_okta_800x332.png)

## Aggiornare il driver

Per Redshift OAuth che utilizza il servizio IAM IDC, è necessario utilizzare almeno la versione 2.x del driver ODBC. Scarica la versione più recente del driver ODBC Redshift che si trova su [https://github.com/aws/amazon-redshift-odbc-driver/tags](https://github.com/aws/amazon-redshift-odbc-driver/tags "Download del driver per Redshift ODBC versione 2"). Tieni presente che non esiste ancora un driver v2 per OSX.

## Risoluzione dei problemi di OAuth per IAM IDC di Redshift

Il modo migliore per diagnosticare gli errori è rimuovere Tableau dal contesto. In alternativa, è possibile effettuare un test utilizzando il gestore driver o uno strumento simile. Questo serve solo per la risoluzione dei problemi: non dovresti usare un DSN o il connettore "Altro ODBC" per l'uso regolare di questa funzionalità. Per garantire la validità del test, i parametri devono essere gli stessi indicati di seguito, ad eccezione delle informazioni sul cluster, del database, del token e dello spazio dei nomi.

Se alla prima connessione viene visualizzato un messaggio di errore proveniente dal driver relativo a un token non valido/scaduto (sarà presente un codice di errore SQLState come \[28000\] o \[08001\] nel messaggio di errore), Tableau ha completato correttamente il flusso OAuth e si è verificato un problema nel driver. Questo significa che è presente una configurazione errata sul lato AWS o sul lato IdP. Il driver potrebbe inoltre restituire errori relativi alle autorizzazioni, anch’essi fuori dal controllo di Tableau.

Prima di iniziare il test, devi ottenere un token di accesso (predefinito per IAM IDC) o un token di aggiornamento (se personalizzato) da inviare al driver.

Ecco un esempio con Okta. Quasi tutti gli IdP offrono un metodo simile per eseguire questa operazione. Tieni presente che per utilizzare questo flusso devi aver abilitato il tipo di concessione della password per il proprietario della risorsa. Sostituisci l’URL l’IdP, il segreto client, l’ID client, il nome utente e la password.

curl -X POST "https://OKTA\_URL/v1/token" \\  
\-H 'accept: application/json' \\  
\-H "Authorization: Basic $(echo -n 'CLIENTID:CLIENTSECRET' | base64)" \\  
\-H "Content-Type: application/x-www-form-urlencoded" \\  
\-d "grant\_type=password&username=USER&password=PASSWORD&scope=openid"

Una volta ottenuto il token, puoi utilizzare un DSN per testarlo. Per Windows puoi utilizzare l’interfaccia utente del gestore driver ODBC. Su Linux puoi utilizzare lo strumento della riga di comando isql incluso con Tableau Server nella cartella customer-bin.

Tableau consiglia di non utilizzare altri plugin per i test, perché potrebbero non funzionare in un ambiente server. Utilizzano un profilo AWS fisso oppure richiedono l'accesso diretto a un browser.

Di seguito è riportato un esempio di utilizzo del gestore driver ODBC in Windows.

![](/tableau/current/it-it/online/it-it/Img/redshift_oauth_idc_troubleshoot.png)