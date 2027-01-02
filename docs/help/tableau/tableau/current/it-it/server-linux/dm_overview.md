---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75312f3af61d6ba1f0fd0eb54dcee3184d1c0cb4550eabd767e7803840155d3e
title: Informazioni su Data Management
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/dm_overview.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/dm_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a2cd9baa3d6d65022a9f661baf9e79b6107686829722f44461a272b605c0b20
description: "Overview of Data Management features: Catalog, Prep Conductor, and virtual connections."
products:
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Informazioni su Data Management

**Importante:** a partire dal 16 settembre 2024, Data Management non sarà più disponibile come opzione aggiuntiva indipendente. Le funzionalità di Data Management sono disponibili solo se tale componente è stato acquistato in precedenza oppure se si acquistano determinate edizioni in licenza: Tableau Enterprise, Tableau Cloud+ o Tableau+ Bundle (disponibile per Tableau Cloud) oppure Tableau Enterprise o Tableau Server+ (disponibile per Tableau Server).

Data Management è una raccolta di caratteristiche e funzionalità che aiuta i clienti a gestire i contenuti e gli asset di dati di Tableau nel loro ambiente Tableau Server o Tableau Cloud.

A partire da Tableau Server 2019.1 e Tableau Cloud 2019.3, è disponibile Tableau Prep Conductor che consente di pianificare e monitorare i flussi.

A partire da Tableau 2019.3, Tableau Catalog è incluso in Data Management, rendendo disponibili una serie di funzioni aggiuntive nello spazio di gestione dei dati.Puoi utilizzare Tableau Catalog per scoprire i dati, curare gli asset di dati, comunicare la qualità dei dati, eseguire analisi di impatto e monitorare la derivazione dei dati utilizzati nel contenuto di Tableau.

A partire da Tableau 2021.4, a sono state aggiunte ulteriori funzionalità di governance e sicurezza a Data Management: connessioni virtuali e criteri dati.Utilizzando l’editor delle connessioni virtuali, puoi creare:

- Connessioni virtuali che forniscono un punto di accesso centrale condivisibile ai dati.
- Criteri dati per applicare la sicurezza a livello di riga a livello di connessione.

## Funzionalità di Data Management

La tabella seguente elenca le funzionalità per Data Management, tra cui Tableau Catalog, Tableau Prep Conductor, Connessioni virtuali e Criteri dati.

### Tableau Catalog

<table style="width: 100%;" class="table--plain"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 50%;"></colgroup><thead><tr><th><strong>Funzionalità</strong></th><th colspan="2">Descrizione</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/it-it/dm_perms_assets.htm#perms" class="xref">Autorizzazioni per i metadati</a></td><td colspan="2"><span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> consente di impostare autorizzazioni per controllare chi può visualizzare e gestire le risorse esterne e quali metadati sono mostrati attraverso la derivazione.</td></tr><tr><td>Esperienza di connessione estesa: individuazione dei dati</td><td colspan="2">Quando esegui attività di authoring sul Web o in <a href="https://help.tableau.com/current/pro/desktop/it-it/examples_tableauserver.htm" target="_blank">Tableau Desktop</a>, ora puoi cercare e connetterti a database e tabelle specifici utilizzati dalle origini dati e dalle cartelle di lavoro pubblicate su <a href="https://help.tableau.com/current/server/it-it/creator_connect.htm" target="_blank">Tableau Server</a> o sul sito di <a href="https://help.tableau.com/current/online/it-it/creator_connect.htm" target="_blank">Tableau Cloud</a>.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/it-it/search.htm">Ricerca estesa</a></td><td colspan="2"><span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> espande la ricerca in modo da includere i risultati in base a colonne, database e tabelle.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/it-it/tags.htm" target="_blank">Assegnare tag alle risorse esterne</a></td><td colspan="2">Puoi classificare gli elementi in Tableau Server e Tableau Cloud tramite tag, aiutando gli utenti a filtrare le risorse esterne (database, file, tabelle e colonne).</td></tr><tr><td><a href="https://help.tableau.com/current/server/it-it/datasource_certified.htm" target="_blank">Certificare database e tabelle</a></td><td colspan="2">Aiuta gli utenti a trovare dati affidabili che soddisfano gli standard che hai stabilito certificando database e tabelle.</td></tr><tr><td><a href="https://help.tableau.com/current/server/it-it/dm_dqw.htm">Impostare avvisi sulla qualità dei dati</a></td><td colspan="2">Puoi impostare avvisi per avvisare gli utenti di problemi di qualità dei dati, come dati non aggiornati o deprecati.</td></tr><tr><td><a href="https://help.tableau.com/current/server/it-it/dm_lineage.htm" target="_blank">Derivazione e analisi di impatto</a></td><td colspan="2">Lo strumento Derivazione tiene traccia dell’origine dei dati.Puoi usarlo per analizzare l’impatto delle modifiche ai dati, identificare quali utenti potrebbero essere interessati e <a href="https://help.tableau.com/current/server/it-it/dm_lineage.htm#email" target="_blank">inviare e-mail ai proprietari</a> di una cartella di lavoro, un’origine dati o un flusso o ai contatti associati a un database o a una tabella per inviare aggiornamenti relativi ai dati.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/it-it/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information">Dettagli dati</a></td><td colspan="2">Consenti agli utenti di comprendere più a fondo una visualizzazione pubblicata esaminando informazioni sui dati utilizzati.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/it-it/qs_content_page.htm#add-or-edit-descriptions">Aggiungere descrizioni alle risorse</a></td><td colspan="2">Aiuta gli utenti a trovare i dati che stanno cercando aggiungendo descrizioni a database, tabelle e colonne.</td></tr><tr><td rowspan="3">Risorse per sviluppatori</td><td><a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_metadata.htm" target="_blank">Metodi dei metadati dell’API REST di Tableau</a></td><td>Aggiungi, aggiorna e rimuovi risorse esterne a livello di programmazione e aggiungi ulteriori metadati, come le descrizioni, a contenuti di Tableau e risorse esterne.</td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/en-us/index.html" target="_blank">API dei metadati di Tableau</a></td><td><p>Esegui query sui metadati a livello di programmazione dal contenuto pubblicato su Tableau Server o Tableau Cloud.Aggiorna specifici metadati a livello di codice utilizzando i <a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_metadata.htm" target="_blank">metodi per i metadati</a> nell’API REST di Tableau Server.</p><p>Nota: <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> richiede <span class="mc-variable Variables.DM_sku variable">Data Management</span> per accedere all’API dei metadati, a differenza di <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>.Questo requisito è stato introdotto con Tableau Cloud di ottobre 2026.Se all’epoca utilizzavi l’API dei metadati senza <span class="mc-variable Variables.DM_sku variable">Data Management</span>, puoi continuare a farlo fino a giugno 2027.</p></td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/en-us/docs/meta_api_start.html#explore-the-metadata-api-schema-using-graphiql" target="_blank">GraphiQL</a></td><td><p>Puoi esplorare e testare le query sullo schema dell’API dei metadati utilizzando uno strumento interattivo nel browser denominato GraphiQL.</p><p>Nota: <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> richiede <span class="mc-variable Variables.DM_sku variable">Data Management</span> per accedere a GraphiQL, a differenza di <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>.Questo requisito è stato introdotto con Tableau Cloud di ottobre 2026.Se all’epoca utilizzavi l’API dei metadati senza <span class="mc-variable Variables.DM_sku variable">Data Management</span>, puoi continuare a farlo fino a giugno 2027.</p></td></tr></tbody></table>

### Tableau Prep Conductor

| Funzionalità | Descrizione |
| --- | --- |
| Pianificare attività di flusso nella Guida di [Tableau Cloud](https://help.tableau.com/current/online/it-it/prep_conductor_online_schedule_flow_task.htm) o [Tableau Server](https://help.tableau.com/current/server/it-it/prep_conductor_schedule_flow_task.htm). | Puoi creare attività di flusso pianificate per eseguire un flusso in un determinato momento o su base ricorrente. |
| [Monitorare l’integrità e le prestazioni del flusso](https://help.tableau.com/current/server-linux/it-it/prep_conductor_monitor_flow.htm) | Imposta notifiche e-mail a livello di sito o di server in caso di errori dei flussi, visualizza e riprendi le attività dei flussi sospese e visualizza gli errori e gli avvisi. |
| [Viste amministrative per i flussi](https://help.tableau.com/current/server-linux/it-it/prep_conductor_admin_views.htm) | Utilizza le viste amministrative per monitorare le attività relative ai flussi, la cronologia delle prestazioni e lo spazio su disco utilizzato a livello di server o di sito. |
| API REST di Tableau - [metodi dei flussi](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm) | Pianifica i flussi a livello di programmazione. |

### Connessioni virtuali e criteri dati

| Funzionalità | Descrizione |
| --- | --- |
| [Creare una connessione virtuale](https://help.tableau.com/current/server-linux/it-it/dm_vconn_create_conn.htm) | Un tipo di contenuto di Tableau che ti consente di creare una connessione riutilizzabile condivisibile a dati curati. |
| [Creare un criterio dati per la sicurezza a livello di riga](https://help.tableau.com/current/server-linux/it-it/dm_vconn_create_rlspolicy.htm) | Utilizza l’editor delle connessioni virtuali per creare criteri dati con condizioni dei criteri che applicano la sicurezza a livello di riga ai dati a livello di connessione. |
| [Testare la sicurezza a livello di riga con Anteprima come utente](https://help.tableau.com/current/server-linux/it-it/dm_vconn_test_preview.htm) | Testa il criterio dati con Anteprima come utente per assicurarti che gli utenti possano vedere solo i propri dati. |
| [Pianificare gli aggiornamenti delle estrazioni per una connessione virtuale](https://help.tableau.com/current/server-linux/it-it/dm_vconn_extract.htm) | Crea una pianificazione di aggiornamento delle estrazioni per le tabelle nella tua connessione, in modo da assicurarti che i dati siano aggiornati per qualsiasi contenuto che utilizza la connessione virtuale. |

## Altri articoli in questa sezione