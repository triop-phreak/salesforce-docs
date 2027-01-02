---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77deff98ebed2a8504a7d381a4d545bd4ae646b0a13034393cdc6941473b1012
title: Connettori creati con Tableau Connector SDK
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_connector_sdk.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_connector_sdk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40ed5e7903e64bc64a7adab0d40fb179cf4d01f7b29eb2434e1b4b2a681f2d3e
description: Use and install connectors built with the Tableau Connector SDK from the Tableau Exchange.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Connettori creati con Tableau Connector SDK

Tableau dispone di un’ottima connettività che consente di visualizzare dati praticamente ovunque.Oltre alle decine di connettori integrati e ai connettori aggiuntivi creati dai partner (disponibili in [Tableau Exchange](https://extensiongallery.tableau.com/)), Tableau offre gli strumenti per creare un connettore personalizzato con Tableau Connector SDK.

**Nota:** i connettori creati con Tableau Connector SDK sono talvolta denominati plug-in, perché si "collegano" a Tableau in modo da consentire la connessione ai dati.

## Informazioni su Tableau Connector SDK e sui file dei connettori

Puoi utilizzare Tableau Connector SDK per creare e personalizzare un connettore.I connettori creati dai partner (realizzati da te o da qualcun altro) in genere supportano la maggior parte delle funzionalità dei connettori Tableau incorporati.Queste includono la [definizione di un’origine dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), la [visualizzazione dei dati](https://help.tableau.com/current/pro/desktop/it-it/getstarted_buildmanual_ex1basic.htm), la [pubblicazione su un server](https://help.tableau.com/current/pro/desktop/it-it/publish_overview.htm) (se il server dispone del connettore) e così via.

Ogni connettore è costituito da un insieme di file XML e JavaScript, compressi in un unico file .jar compresso e con un’estensione di file ".taco".Questo file TACO è firmato dallo sviluppatore utilizzando un’autorità di certificazione pubblica attendibile. I file XML e JavaScript sono file di configurazione che descrivono:

- Elementi dell’interfaccia utente necessari per raccogliere l’input dell’utente per la creazione di una connessione a un’origine dati
- Eventuali dialetti o personalizzazioni necessari per la connessione
- Come connettersi tramite il driver ODBC o JDBC

Un connettore sviluppato utilizzando Tableau Connector SDK è appropriato per la connessione a un driver ODBC o JDBC che si interfaccia tramite SQL.La tecnologia sottostante funziona in modo ottimale con i database relazionali.

## Supporto per connettori creati dai partner

i connettori creati dai partner non sono supportati direttamente da Tableau.Tuttavia, se hai bisogno di aiuto, sono disponibili risorse in cui puoi cercare maggiori informazioni.

- Alcune pagine dei partner su Tableau Exchange forniscono un collegamento diretto al Supporto per aiutarti.
- Cerca un collegamento al supporto o un file README sulla pagina Download del driver associata al tuo connettore.
- Contatta gli autori del connettore tramite il collegamento al Sito Web dello sviluppatore in Tableau Exchange.

## Creare un connettore personalizzato

Per creare un connettore personalizzato, usa gli strumenti e le istruzioni nel repository di [Tableau Connector SDK](https://github.com/tableau/connector-plugin-sdk) in GitHub.

**Nota:** se trovi un problema relativo all’SDK o a un campione di sviluppo, [invia un problema su GitHub](https://github.com/tableau/connector-plugin-sdk/issues).

## Inviare un connettore a Tableau Exchange

Se desideri inviare il tuo connettore a Tableau Exchange, segui la [procedura descritta in Tableau Connector SDK](https://tableau.github.io/connector-plugin-sdk/docs/gallery-submission).

## Utilizzare un connettore creato con Tableau Connector SDK

Dopo aver creato un connettore con Tableau Connector SDK, segui questa procedura per utilizzarlo con Tableau:

1. Scarica il file del connettore, \[nome connettore\].taco.
2. Posiziona il file .taco nella seguente directory (percorso predefinito):
    
    <table class="simple-table" style="width: 100%;"><colgroup><col style="width: 264px;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>Per <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>Per Tableau Prep Builder</th><th>Per Tableau Server, Tableau Prep Conductor, Tableau Prep Flow Authoring</th></tr><tr><td><ul><li>Windows - C:\Users\[Windows User]\Documents\My Tableau Repository\Connectors</li><li>macOS - /Users/[utente]/Documents/My Tableau Repository/Connectors</li></ul></td><td><ul><li>Windows: C:\Utenti\[Utente di Windows]\Documenti\Repository personale di Tableau Prep\Connettori</li><li>MacOS: /Utenti/Documenti/Repository personale di Tableau Prep/Connettori</li></ul></td><td><ul><li><p>Windows: C:\ProgramData\Tableau\Tableau Server\data\tabsvc\vizqlserver\Connectors</p></li><li><p>Windows: C:\ProgramData\Tableau\Tableau Server\data\tabsvc\flowminerva\Connectors</p></li><li><p>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\flowprocessor\Connectors</p></li><li><p>Linux: /opt/tableau/connectors</p></li></ul></td></tr></tbody></table>
3. Prima della connessione, installa il driver ODBC o JDBC.Segui le istruzioni di installazione del driver fornite dall’origine dai dati.

Una volta installato, il connettore verrà visualizzato nell’elenco dei connettori in Tableau.

## Connettere Tableau ai dati

1. Avvia Tableau e, in Connetti, seleziona il nome del connettore appena installato.Per un elenco completo dei connettori, seleziona Altro in A un server.
2. Immetti le informazioni richieste, quindi seleziona Accedi.
3. Attendi che il connettore recuperi i dati in Tableau.
4. Seleziona la scheda foglio per avviare l’analisi.

## Informazioni sull’ordine di caricamento per i connettori

Se un connettore ha la stessa classe di un connettore già registrato, il nuovo connettore verrà rifiutato.Questo significa che i connettori caricati prima hanno la precedenza quando due connettori condividono lo stesso nome di classe.

Tableau carica i connettori in base alla directory nell’ordine seguente:

1. Connettori Tableau integrati
2. Connettori situati in `C:\Program Files\Tableau\Connectors` (Windows) o`/opt/tableau/connectors` (Linux)
3. Connettori situati in `My Tableau Repository/Connectors`
4. (Facoltativo) Connettori nel percorso di sviluppo specificato da `-DConnectPluginsPath`

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.

- [Tableau Connector SDK](https://github.com/tableau/connector-plugin-sdk): trova informazioni e strumenti per creare e testare il tuo connettore personalizzato.
- [Utilizzare connettori creati dai partner da Tableau Exchange](https://help.tableau.com/current/pro/desktop/it-it/gallery_connectors.htm): trova e installa un connettore da Tableau Exchange.