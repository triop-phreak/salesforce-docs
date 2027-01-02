---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 135211741e4a776de65f3d0de88464a9af821928056c803b057f7ea18a7485b0
title: Attivare IA in Tableau per il tuo sito
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/sites_gai_server.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/sites_gai_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 94fe2dac7a5ad5ed5c9990429dd96984ee4433eaa451890242bc49ea5f7ace4e
description: Turn on AI in Tableau for your Tableau Server site.
products:
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Attivare l’intelligenza artificiale per il tuo sito Tableau Server

_Supportato in Tableau Server versione 2025.3 e successive._

**Nota**: non è necessaria capacità aggiuntiva per gli ambienti basati su core quando si utilizza Tableau Agent in Tableau Server.

Per informazioni sulla configurazione di Tableau Agent per Tableau Cloud, consulta [Attivare l’intelligenza artificiale per il tuo sito Tableau Cloud](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm).

Come amministratore di Tableau Server, puoi configurare le funzionalità di intelligenza artificiale generativa per il tuo sito.L’abilitazione di IA in Tableau consente agli utenti di interagire con Tableau Agent attraverso Web authoring, Tableau Prep e le dashboard (versione 2026.3 e successive) per semplificare l’analisi dei dati e creare calcoli. Consente inoltre di comprendere la funzione di ciascuna dashboard, ottenere informazioni dettagliate e porre domande sui dati di ognuna.

A partire dalla versione 2025.3, Tableau Server supporta la connessione diretta ai modelli di IA e a partire dalla versione 2026.3 puoi anche instradare le richieste tramite Gateway personalizzato (beta).

Per maggiori informazioni sull’utilizzo di Tableau Agent, consulta le seguenti risorse:

- [Creare viste ed esplorare i dati con Tableau Agent](https://help.tableau.com/current/pro/desktop/it-it/desktop_einstein.htm)
- [Creare flussi di Tableau Prep con Tableau Agent](https://help.tableau.com/current/prep/it-it/prep_einstein.htm)
- [Tableau Agent nelle dashboard (Beta)](https://help.tableau.com/current/pro/desktop/it-it/dashboard_narratives_overview.htm)

## Considerazioni

IA in Tableau in Tableau Server si basa sulla connessione al tuo provider LLM e sull’utilizzo di questo.Quando configuri IA in Tableau per Tableau Server, tieni presente quanto segue:

### PII e sicurezza dei dati

Diversamente da quanto avviene in Tableau Cloud, in una distribuzione di Tableau Server IA in Tableau può connettersi al provider LLM selezionato direttamente o tramite un gateway personalizzato (versione 2026.3 e successive).Le tue richieste non utilizzano Einstein Trust Layer e le funzionalità di governance dei dati associate, tra cui il mascheramento integrato delle informazioni di identificazione personale (PII).Tableau invia la domanda dell’utente e un piccolo campione casuale di valori di ciascun campo al tuo account presso il provider LLM.Per maggiori informazioni, consulta [IA in Tableau e fiducia](https://help.tableau.com/current/tableau/it-it/tableau_gai_einstein_trust.htm).

### Fatturazione

Quando ti connetti a Tableau Agent in Tableau Server, utilizzi la tua istanza del provider LLM.Poiché i tuoi dati vengono trasmessi tramite questa connessione dedicata, le tue richieste non vengono elaborate tramite Einstein Trust Layer né comportano alcun costo associato.Il tuo utilizzo verrà fatturato direttamente, in base al tuo contratto specifico con il provider LLM.

### Conformità aziendale

Invece di connetterti direttamente al tuo provider LLM, a partire da Tableau Server versione 2026.3 puoi configurare Gateway personalizzato (beta).Ciò ti consente di instradare il traffico IA al modello di tua scelta e di applicare criteri quali la registrazione personalizzata e la limitazione del numero di richieste, nonché i criteri di rete “zero trust”.

Per consentire il tracciamento e il controllo dell’utilizzo, Tableau invia l’identità dell’utente richiedente al gateway sotto forma di intestazioni HTTP personalizzate per ogni richiesta `/chat/completions` e `/embeddings`. In questo modo puoi misurare direttamente l’utilizzo e la popolazione degli utenti attivi da quanto viene ricevuto dal gateway, anziché fare affidamento sui log di Tableau Server.

**Nota**: l’identità è contenuta nelle intestazioni, non nel corpo, della richiesta.In questa versione beta, il corpo della richiesta utilizza una specifica API personalizzata, che non contiene un campo utente.Aggrega i log in base alle intestazioni, non in base al payload.

Per la versione beta, dovrai aggiungere un gateway intermedio conforme alla specifica dell’API della versione beta, in modo che il gateway LLM possa utilizzare le richieste provenienti da Tableau Agent.Per maggiori informazioni, consulta [https://github.com/tableau/rest-api-samples/tree/master/llm-open-connector-beta](https://github.com/tableau/rest-api-samples/tree/master/llm-open-connector-beta).

Per le richieste di identità utente Tableau include le seguenti intestazioni:

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><b>Intestazione della richiesta</b></td><td><b>Descrizione</b></td></tr><tr><td><code>Tableau-User</code></td><td>Nome visualizzato dell’utente</td></tr><tr><td><code>Tableau-UserEmail</code></td><td>Indirizzo e-mail dell’utente</td></tr><tr><td>T<code>ableau-SiteName</code></td><td>Nome del sito Tableau</td></tr><tr><td><code>Tableau-LLMModel</code></td><td>Modello richiamato</td></tr></tbody></table>

**Ricerca “best-effort”**: il tracciamento richiede una ricerca riuscita.Ad esempio `Tableau-UserEmail` è una ricerca best-effort.Se questa intestazione non è presente e viene omessa in base alla configurazione del server, la ricerca non riesce ma la richiesta ha comunque esito positivo.Per ottenere un tracciamento accurato, crea statistiche sull’utilizzo e sugli utenti attivi utilizzando un’intestazione che sia sempre presente, ad esempio `Tableau-User`.

## Prerequisiti per abilitare l’IA in Tableau Server

Per configurare e attivare Tableau Agent per Tableau Server, ti serve quanto segue:

- Il ruolo Amministratore Tableau Server.L’impostazione del sito IA in Tableau è specifica del sito e, se attivata, consente a tutti gli utenti con accesso a quel sito di utilizzare la funzionalità di intelligenza artificiale.
- Un account presso un provider LLM attivo o un endpoint Gateway personalizzato.A seconda del metodo di autenticazione, una distribuzione attiva con chiavi API, URL di endpoint o credenziali OAuth
- La tua chiave API.Ti servirà per connettere Tableau Server al provider LLM OpenAI o Azure OpenAI o al tuo gateway personalizzato quando utilizzi la modalità di autenticazione con chiave API.È opportuno seguire le procedure consigliate dagli standard di sicurezza e ruotare la chiave API con regolarità.
- Se utilizzi Azure OpenAI, un modello di chat/completamento e incorporamento distribuito in Azure.
- I modelli LLM che Tableau Agent dovrà utilizzare per completare attività come la comprensione delle richieste degli utenti e l’emissione di output pertinente.A partire dalla versione 2026.3, se utilizzi una connessione diretta a OpenAI, puoi accettare le impostazioni predefinite suggerite.Puoi inoltre selezionare i tuoi modelli.Se utilizzi Azure OpenAI o una connessione a un gateway personalizzato, devi selezionare i tuoi modelli.
    
    Per ottenere risultati ottimali, Tableau consiglia i seguenti modelli:
    
    - Comprensione delle richieste degli utenti (modello per attività di dimensioni o durata ridotta): gpt-4o-mini o versione successiva
    - Esecuzione di attività di analisi (ragionamenti complessi o modello di grandi dimensioni): gpt-4o o versione successiva o Claude Sonnet 4.6 o versione successiva
    - Elaborazione del contesto dei dati (modello di incorporamento): text-embedding-3-small o un modello di incorporamento simile di dimensioni ridotte supportato dal provider LLM.
- Se utilizzi un proxy di inoltro con Tableau Server, devi configurarlo per la comunicazione con il modello LLM.Per i dettagli, consulta [Configurare un proxy di inoltro](#configure_fwd_proxy) più avanti.

## Connessioni supportate

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><b>Tipo di connessione</b></td><td><b>Host/provider supportato</b></td><td><b>Modalità di autenticazione supportate</b></td></tr><tr><td><b>OpenAI</b></td><td>API OpenAI</td><td>Chiave API</td></tr><tr><td><b>Azure OpenAI</b> (Tableau Server versione 2026.2 e successive)</td><td>Servizio Microsoft Azure OpenAI</td><td>Chiave API</td></tr><tr><td><b>Gateway personalizzato (beta)</b> (Tableau Server versione 2026.3 e successive)</td><td>Qualsiasi modello</td><td>Nessuna autenticazione, chiave API, OAuth</td></tr></tbody></table>

## Funzionalità disponibili

In Tableau Server sono disponibili le seguenti funzioni di IA in Tableau:

- Tableau Agent nell’ambiente di creazione: consente di creare visualizzazioni o di completare attività per tuo conto tramite un’interfaccia utente conversazionale: consenti agli utenti di esplorare i dati, creare visualizzazioni e calcoli e scoprire informazioni dettagliate con l’aiuto di Tableau Agent nel Web authoring di Tableau Server e in Tableau Desktop (versione 2025.3 e successive).Per maggiori informazioni su Tableau Agent, consulta [Esplorare i dati con Tableau Agent](https://help.tableau.com/current/online/it-it/web_author_einstein.htm).
- Tableau Agent nelle dashboard (beta): richiede Tableau Server+.Non disponibile se utilizzi un gateway personalizzato con autenticazione OAuth.Per attivare questa funzionalità, devi aderire alla versione beta.Consenti agli utilizzatori e agli autori di dashboard di ottenere rapidamente una panoramica della propria dashboard o informazioni dettagliate sulle visualizzazioni all’interno di essae di porre domande sui propri dati tramite Domande e risposte sulla dashboard.In qualità di autore di dashboard, puoi attivare o disattivare ogni funzionalità a livello di dashboard.Puoi anche configurare Informazioni dettagliate della dashboard in modo da includere o escludere determinati fogli di lavoro oppure concentrarti solo su determinati tipi di informazioni dettagliate.Per maggiori informazioni, consulta [Tableau Agent nelle dashboard (beta)](https://help.tableau.com/current/pro/desktop/it-it/dashboard_narratives_overview.htm).
    
    **Nota**: Tableau Agent nelle dashboard richiede che gli utenti dispongano delle funzionalità delle autorizzazioni Accesso all’IA e Query sui dati completi per tutte le cartelle di lavoro in cui desiderano utilizzare Tableau Agent.L’autorizzazione Query sui dati completi garantisce a Tableau Agent l’accesso ai dati sottostanti necessari per il suo funzionamento.Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/online/it-it/permissions.htm#DashboardAgent).
- Tableau Agent in Tableau Prep: suggerisce fasi per la pulizia e la trasformazione dei tuoi dati: consente agli utenti di pulire i propri dati, creare campi calcolati e generare flussi con l’aiuto di Tableau Agent.Questa funzionalità è disponibile nel Web authoring di Tableau Prep, in Tableau Server e in Tableau Prep Builder (versione 2025.3 e successive).Per maggiori informazioni su Tableau Agent in Tableau Prep, consulta [Creare flussi di Tableau Prep con Tableau Agent](https://help.tableau.com/current/prep/it-it/prep_einstein.htm).

## Configurare IA in Tableau

Le fasi per la configurazione di IA in Tableau e le informazioni da inserire variano in base al provider LLM selezionato.È supportata la configurazione di un provider LLM diverso per ogni sito.

### Fase 1. Connettersi al provider LLM o al gateway personalizzato

1. Accedi a Tableau Server come amministratore del server.
2. Nel sito in cui desideri attivare le funzioni di intelligenza artificiale generativa seleziona Impostazioni.
3. In IA in Tableau, fai clic su Connetti.
    
    ![Impostazione del sito Tableau Server per la connessione a un provider LLM.](/tableau/current/it-it/server-linux/it-it/Img/tab_gai_server_connect_264.png)
4. Nella finestra di dialogo Connetti a LLM seleziona il tuo provider dall’elenco a discesa Provider LLM.
    
    ![Finestra di dialogo Connetti a LLM in Tableau Server con le opzioni per il provider del modello LLM.](/tableau/current/it-it/server-linux/it-it/Img/tab_gai_server_connect_dropdown_264.png)
5. A seconda della selezione effettuata, esegui le operazioni indicate di seguito:
    
    - OpenAI: immetti la Chiave API.
    - Azure OpenAI: immetti la Chiave API e il Nome risorsa.
        
        **Nota**: puoi trovare il Nome risorsa del portale Azure OpenAI nell’URL dell’endpoint Azure OpenAI.Ad esempio, se l’URL è “https://acme-jsmith.openai.azure.com/”, il Nome risorsa è “acme-jsmith”.Per assistenza nella risoluzione dei problemi, consulta [Risolvere i problemi relativi all’integrazione Azure OpenAI](#Troubleshoot).
    - Gateway personalizzato (beta): accetta la dichiarazione di non responsabilità per aderire alla versione beta.
        
        - Immetti l’URL del gateway personalizzato (ad esempio: https://gateway.example.com/v1).
            
            **Nota**: assicurati di utilizzare la versione corretta per l’URL del tuo gateway personalizzato.
        - Seleziona la Modalità di autenticazione:
            
            - Nessuna autenticazione: seleziona questa opzione se il gateway è protetto da regole di rete interne (ad esempio, elenco di IP consentiti o perimetro VPC/VPN).
            - Chiave API: immetti il token o la chiave richiesta dal gateway API interno.
            - OAuth: specifica i dettagli richiesti per i client OAuth:
                
                - ID client e Segreto client: credenziali dell’applicazione generate dal provider di identità.
                - URL di reindirizzamento: endpoint di callback richiesto da Tableau Server.Immetti un URL valido che termini con `/auth/add_oauth_token` (esempio: `https://<your-server-name>/auth/add_oauth_token`).Se utilizzi HTTP anziché HTTPS, il nome di dominio deve essere `localhost`.
                - File di configurazione OAuth: carica un file di configurazione XML personalizzato configurato per il tuo IdP.Per maggiori informazioni, consulta [Elementi XML](https://tableau.github.io/connector-plugin-sdk/docs/oauth#xml-elements) (in inglese) in Tableau Connector SDK.
6. Fai clic su Connetti.

### Fase 2. Configurare le impostazioni del modello

Se utilizzi OpenAI, seleziona i modelli consigliati (selezionati per impostazione predefinita), quindi fai clic su Applica.Per prestazioni ottimali Tableau consiglia questi modelli.I modelli vengono aggiornati automaticamente ogni volta che Tableau cambia il modello consigliato.

Se utilizzi Azure OpenAI o un gateway personalizzato, devi selezionare i modelli.Per Azure OpenAI i modelli selezionati devono essere prima distribuiti e denominati.Qualunque sia il nome che utilizzi per il modello distribuito, corrisponde al nome che digiterai nei campi del modello.Potrai quindi immettere questo nome nel campo.

Devi inoltre gestire i modelli selezionati manualmente e aggiornare l’impostazione quando questi modelli non sono più supportati, per evitare che gli utenti perdano l’accesso a Tableau Agent.

1. Fai clic su Modifica modelli.
2. Nella finestra di dialogo Impostazioni dei modelli seleziona o immetti gli ID modello specifici forniti dall’host o dal gateway LLM:
    
    - Comprendi le richieste degli utenti: seleziona o immetti l’identificatore della versione più leggera del modello (ad esempio, gpt-4o-mini o versione successiva).
    - Crea visualizzazioni, campi calcolati e genera flussi: seleziona o immetti l’identificatore del modello di ragionamento primario (ad esempio, gpt-4o o Claude Sonnet 4.6).
    - Elabora contesto dati: seleziona o immetti l’identificatore del modello di incorporamento (ad esempio, text-embedding-3-small).
        
        ![Finestra di dialogo Impostazioni dei modelli per Tableau Server.](/tableau/current/it-it/server-linux/it-it/Img/tab_gai_server_models_264.png)
3. Fai clic su Applica.

### Fase 3. Attivare le funzionalità di IA per gli utenti

**Nota**: Tableau Agent nelle dashboard richiede Tableau Server versione 2026.3 o successiva o Tableau Server+ e non è disponibile in caso di utilizzo di un gateway personalizzato con autenticazione OAuth.

1. In Impostazioni IA per funzionalità fai clic su Attiva per ogni funzionalità che desideri rendere disponibile agli utenti di questo sito (Tableau Agent nel Web authoring, Tableau Agent in Tableau Prep, Tableau Agent nelle dashboard (beta)).
2. Fai clic su Salva nella parte superiore della pagina Impostazioni.
    
    ![Impostazioni del sito IA in Tableau per Tableau Server.](/tableau/current/it-it/server-linux/it-it/Img/tab_gai_server_AI_site_setting_264.png)

## Esperienza di autenticazione dell’utente finale (gateway OAuth)

Quando un gateway personalizzato viene configurato tramite OAuth, agli utenti finali che accedono a Tableau Agent viene richiesto di accedere al gateway LLM e consentire l’accesso a Tableau Agent.

1. Quando apri Tableau Agent in una cartella di lavoro o in una sessione di authoring e digiti una domanda, il riquadro dell’agente visualizza Accedi al gateway LLM.
2. Se fai clic su Accedi, si apre la schermata di accesso al provider OAuth o di identità della tua organizzazione in una finestra del browser separata.
3. Una volta autenticato, l’utente viene reindirizzato di nuovo a Tableau e può interagire con Tableau Agent.

## Configurare un proxy di inoltro

Se Tableau Server è configurato per la connessione a Internet tramite un proxy di inoltro, puoi configurare Tableau Server in modo che contatti il modello LLM tramite le impostazioni relative all’host proxy e alle porte.

Per eseguire le modifiche usa il comando, [tsm configuration set](https://help.tableau.com/current/server/it-it/cli_configuration_tsm.htm#TSMSet).

- Per gli host proxy HTTPS, utilizza le seguenti coppie chiave-valore:
    
    `-k tomcat.https.proxyHost -v host.domain`
    
    `-k tomcat.https.proxyPort -v port_number`
    
    Ad esempio, se il server proxy è all’indirizzo https://proxy.esempio.lan:8443, esegui i seguenti comandi:
    
    `tsm configuration set -k tomcat.https.proxyHost -v proxy.example.lan`
    
    `tsm configuration set -k tomcat.https.proxyPort -v 8443`
    
    `tsm pending-changes apply`
    
    L’operazione riavvierà Tableau Server.Tienilo presente quando configuri l’ambiente di produzione.
- Per gli host proxy HTTP, utilizza le seguenti coppie chiave-valore:
    
    `-k tomcat.http.proxyHost -v host.domain`
    
    `-k tomcat.http.proxyPort -v port_number`
    
    Dopo aver impostato queste chiavi, esegui
    
    `tsm pending-changes apply`
    
    L’operazione riavvierà Tableau Server.Tienilo presente quando configuri l’ambiente di produzione.

## Risolvere i problemi relativi all’integrazione Azure OpenAI

Se riscontri errori durante la configurazione o la connessione di Azure OpenAI per Tableau Agent, segui la procedura seguente per testare l’accesso alla rete, verificare i nomi delle distribuzioni e risolvere i codici di errore API più comuni.

### Verificare la connettività di rete e l’accesso all’API

Esegui i comandi curl direttamente da un terminale o dal prompt dei comandi sul computer host di Tableau Server per verificare che i criteri di sicurezza, i proxy e i certificati della rete consentano la comunicazione in uscita verso Azure.

#### Testare l’individuazione dei modelli

Usa il seguente comando curl per verificare che Tableau Server possa raggiungere l’endpoint della risorsa Azure ed elencare i modelli:

**Nota**: puoi trovare il Nome risorsa del portale Azure OpenAI nell’URL dell’endpoint Azure OpenAI.Ad esempio, se l’URL è “https://acme-jsmith.openai.azure.com/”, il Nome risorsa è “acme-jsmith”.

**Windows**

Comando PowerShell:

$env:RESOURCE\_NAME ="<RESOURCE\_NAME>"
$env:API\_KEY ="<YOUR\_API\_KEY>"

curl.exe -sS -i "https://$env:RESOURCE\_NAME.openai.azure.com/openai/v1/models"\`
-H "api-key: $env:API\_KEY" 

**MacOS**

curl -sS -i
"https://<RESOURCE\_NAME>.openai.azure.com/openai/v1/models" \\
	-H "api-key: <YOUR\_API\_KEY>"

#### Testare i completamenti delle chat (inferenza)

Usa il seguente comando curl per verificare che la tua distribuzione specifica possa generare risposte:

**Windows**

Comando PowerShell:

$env:RESOURCE\_NAME ="<RESOURCE\_NAME>"
$env:API\_KEY ="<YOUR\_API\_KEY>"
$env:DEPLOYMENT\_NAME ="<DEPLOYMENT\_NAME>

curl.exe -sS -i -X POST
"https://$env:RESOURCE\_NAME.openai.azure.com/openai/v1/chat/completions" \`
-H "Content-Type: application/json" \`
-H "api-key: $env:API\_KEY"	\`		
--% -d "{\\"model\\": \\"%DEPLOYMENT\_NAME%\\", \\"messages\\": \[{\\"role\\": \\"user\\", \\"content\\": \\"Test connection\\"}\], \\"max\_completion\_tokens\\": 100}"

**MacOS**

curl -sS -i -X POST
"https://<RESOURCE\_NAME>.openai.azure.com/openai/v1/chat/completions" \\
	-H "Content-Type: application/json" \\
	-H "api-key: <YOUR\_API\_KEY>" \\
	-d '{
		"model": "<DEPLOYMENT\_NAME>",
		"messages: \[
		  {"role": "user", "content": "Test connection"}
		\],
		"max\_completion\_tokens": 100
	  }'

### Confermare il nome della distribuzione rispetto al nome del modello di base

Un errore di configurazione comune consiste nell’immettere il nome del modello di base (ad esempio, gpt-4o) in Impostazioni sito di Tableau anziché il nome della distribuzione di Azure personalizzato (ad esempio, tableau-gpt-4o).

- **Nome del modello di base**: modello LLM sottostante fornito da OpenAI (ad esempio, gpt-4o, text-embedding-3-large).
- **Nome della distribuzione di Azure**: alias personalizzato assegnato al modello al momento della creazione in Azure OpenAI Studio o Azure AI Foundry.

> [!IMPORTANT]
> 
> **Importante**: immetti sempre il nome esatto della distribuzione in Impostazioni sito di Tableau sia per i modelli di chat sia per quelli di incorporamento.Assicurati che la versione del modello assegnata alla distribuzione sia supportata da Tableau Server.

### Codici di errore più comuni e relative risoluzioni

Trova la soluzione degli errori più comuni.

- **HTTP 500/UNKNOWN\_ERROR**: non è possibile recuperare i modelli
    
    - **Causa probabile**: problema di accesso alla rete, endpoint non configurato correttamente o blocco del certificato sul computer host.
    - **Azione**: esegui il comando curl descritto nella sezione [Testare l’individuazione dei modelli](#Test_model_discovery) dall’host di Tableau Server.Verifica le impostazioni del proxy e del firewall ed esamina l’output di tsm e i log di back-end del server.
        
        **Risorse aggiuntive**:
        
        - [tsm security](https://help.tableau.com/current/server/it-it/cli_security_tsm.htm)
        - [Servizio di esplorazione dei contenuti di Tableau Server](https://help.tableau.com/current/server/it-it/server_process_content-exploration.htm)
- **HTTP 404**: DeploymentNotFound
    
    - **Causa probabile**: il nome della distribuzione specificato nelle impostazioni non esiste nella risorsa Azure.
    - **Azione**: assicurati di utilizzare il nome della distribuzione di Azure personalizzato (ad esempio: tableau-gpt-4o) anziché il nome del modello di base (ad esempio: gpt-4o).
- **HTTP 401/403**: Non autorizzato/Non consentito
    
    - **Causa probabile**: la chiave API non è valida o mancano le autorizzazioni del ruolo Controllo degli accessi basato su ruolo Azure.
    - **Azione**: verifica la chiave API in Impostazioni sito di Tableau Server.Assicurati che la chiave o l’identità gestita disponga delle autorizzazioni attive per la risorsa Azure OpenAI.