---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a04870f564be6093f34d35dd390eb7937225866e1bf66eccf78b9732f47e9c4
title: Connettori creati con l’SDK connettore dati web 3.0
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/examples_wdc_connector_sdk.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/examples_wdc_connector_sdk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c483dafe4345c9f183afa710b8157b81acf3038d80b5a876b588d6c9f31f518
description: Use and build connectors with the Web Data Connector 3.0 SDK for web data and APIs.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Connettori creati con l’SDK connettore dati web 3.0

La 3.0 è l’ultima versione del connettore dati Web, la soluzione di Tableau per la connessione ai dati in applicazioni e servizi Web esposti tramite API anziché driver ODBC/JDBC.

L’SDK connettore dati Web 3.0 fornisce gli strumenti necessari per creare un proprio connettore personalizzato per i dati Web.Inoltre i connettori creati dai partner possono essere utilizzati da Tableau Exchange.

**Nota:** il connettore dati Web 3.0 era incluso nella versione 2022.3 di Tableau.

## Info su connettore dati web 3.0

A differenza delle precedenti iterazioni di connettore dati web e analogamente a Tableau Connector SDK, connettore dati web 3.0 consente di creare un connettore personalizzato per i dati web e di creare un pacchetto del connettore come file .taco.I connettori dati web 3.0 possono essere utilizzati come qualsiasi connettore basato su driver creato utilizzando Tableau Connector SDK e non richiedono l’hosting del connettore sul tuo server web.

Come altri connettori .taco, i connettori dati web 3.0 sono file .jar compressi e firmati contenenti una serie di file XML e Javascript/TypeScript.Questi file definiscono l’aspetto e il comportamento del connettore, inclusi:

- Un’interfaccia utente del connettore basata sul web
- Chiamate API per recuperare i dati dall’applicazione o dall’endpoint del servizio
- Istruzioni per mappare i dati recuperati negli estratti di Tableau.

### Limitazioni del connettore WDC 3.0

- Quando si utilizza un’origine dati WDC 3.0 in una connessione in Tableau, l’aggiunta di più connessioni ad altre origini dati _non_ è supportata.
- Connettore dati web 3.0 rimane di sola estrazione, ma per il resto consente di visualizzare i dati e pubblicare l’analisi come qualsiasi altra origine dati.

## Creare un connettore personalizzato

Per iniziare a creare il tuo connettore personalizzato, fai riferimento alla [documentazione ufficiale di connettore dati web 3.0](https://help.tableau.com/current/api/webdataconnector/en-us/index.html).

## Utilizzare un connettore creato con l’SDK connettore dati web 3.0

Dopo aver creato un connettore con l’SDK connettore dati web 3.0, segui questa procedura per utilizzarlo con Tableau:

1. Scarica il file del connettore, \[nome connettore\].taco.
2. Posiziona il file .taco nella seguente directory (percorso predefinito):
    - Per la versione 2021.2 e successive:<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 264px;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>Per <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>Per Tableau Prep Builder</th><th>Per Tableau Server</th></tr><tr><td><ul><li>Windows - C:\Users\[Windows User]\Documents\My Tableau Repository\Connectors</li><li>macOS - /Users/[utente]/Documents/My Tableau Repository/Connectors</li></ul></td><td><ul><li>Windows: C:\Utenti\[Utente di Windows]\Documenti\Repository personale di Tableau Prep\Connettori</li><li>MacOS: /Utenti/Documenti/Repository personale di Tableau Prep/Connettori</li></ul></td><td><ul><li><p>Windows: C:\Programmi\Tableau\Connectors</p></li><li><p>Linux: /opt/tableau/connectors</p></li></ul></td></tr></tbody></table>
    - Per la versione 2021.1 e precedenti:<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>Per <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>Per Tableau Prep Builder</th><th>Per Tableau Server, Tableau Prep Conductor, Tableau Prep Flow Authoring</th></tr><tr><td><ul><li>Windows - C:\Users\[Windows User]\Documents\My Tableau Repository\Connectors</li><li>macOS - /Users/[utente]/Documents/My Tableau Repository/Connectors</li></ul></td><td><ul><li>Windows: C:\Utenti\[Utente di Windows]\Documenti\Repository personale di Tableau Prep\Connettori</li><li>MacOS: /Utenti/Documenti/Repository personale di Tableau Prep/Connettori</li></ul></td><td><ul><li>Tableau Server:&nbsp;[Tableau_Server_Installation_Directory]/data/tabsvc/vizqlserver/Connectors</li></ul><p>Per abilitare il tuo connettore per Prep, devi anche aggiungere il tuo taco nelle seguenti posizioni:</p><ul><li>Tableau Prep Conductor: [Tableau_Server_Installation_Directory]/data/tabsvc/flowprocessor/Connectors</li><li>Tableau Prep Flow Authoring: [Tableau_Server_Installation_Directory]/data/tabsvc/flowqueryservice/Connectors</li></ul></td></tr></tbody></table>

**Nota:** una volta installato, il connettore verrà visualizzato nell’elenco dei connettori in Tableau.

Se trovi un problema relativo alla libreria dei connettori dati Web, al simulatore o a un campione di sviluppo, [segnala un problema su Github](https://github.com/tableau/wdc3/issues).

## Connettere Tableau ai dati

1. Avvia Tableau e, in Connetti, seleziona il nome del connettore appena installato.Per un elenco completo dei connettori, seleziona Altro in A un server.
2. Immetti le informazioni richieste, quindi seleziona Accedi.
3. Attendi che il connettore recuperi i dati in Tableau.
4. Seleziona la scheda foglio per avviare l’analisi.

## Ordine di caricamento per i connettori

Se un connettore ha la stessa classe di un connettore già registrato, il nuovo connettore verrà rifiutato.I connettori caricati prima hanno la precedenza quando due connettori condividono lo stesso nome di classe.

Tableau carica i connettori in base alla directory nell’ordine seguente:

1. Connettori Tableau integrati
2. Connettori situati in `C:\Program Files\Tableau\Connectors` (Windows) o`/opt/tableau/connectors` (Linux)
3. Connettori situati in `My Tableau Repository/Connectors`
4. (Facoltativo) Connettori nel percorso di sviluppo specificato da `-DConnectPluginsPath`

## Problemi noti (solo Tableau Server)

Quando si tenta di connettersi a un connettore basato su WDC 3.0 su Tableau Server, gli utenti potrebbero visualizzare il messaggio di errore "Tableau Server (versione <numero versione>) ha riscontrato un errore durante l'utilizzo di questo foglio di lavoro".

Questo errore si verifica perché il connettore basato su Web Data Connector 3.0 con cui è stata creata la cartella di lavoro non è compatibile con un Tableau Server multi-nodo.Questo problema è stato risolto in una versione di manutenzione.Per maggiori informazioni, consulta l'articolo della knowledge base [When web authoring using WDC 3.0-based Connectors, receiving HTTP 503 along with error "encountered an error"](https://issues.salesforce.com/issue/a028c00000yDv5zAAC/unable-to-use-the-connector-created-by-customers-as-the-taco-file-with-wdc-30-sdk-and-receiving-http-status-code-503).

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/public/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/public/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.

- [Tableau Connector SDK](https://github.com/tableau/connector-plugin-sdk): trova informazioni e strumenti per creare e testare il tuo connettore personalizzato.
- [Utilizzare connettori creati dai partner da Tableau Exchange](https://help.tableau.com/current/public/desktop/it-it/gallery_connectors.htm): trova e installa un connettore da Tableau Exchange.