---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 994518fc8e124b68a94e234e6319562381a24c0a4cced2a18f745155709cbbd8
title: Visualizza modello di dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/viewdatamodel.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/viewdatamodel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50fa6f7940573a93363283232c55a9a5a1abb8124f986d18f444177738040c26
description: Use View Data Model to understand the structure of your data source.
---
[Passa al contenuto principale](#main-content)

# Utilizzare Visualizza modello di dati per comprendere l’origine dati

Visualizza modello di dati ti consente di esaminare la struttura della tua origine dati direttamente nel contesto della visualizzazione. Invece di spostarti tra una visualizzazione e la scheda dell’origine dati per verificare la correlazione tra le tabelle, puoi aprire una finestra di dialogo mentre sei in una scheda foglio. Analogamente all’editor di calcolo, questa finestra di dialogo consente di interagire con la visualizzazione mentre è aperta.

## Attivare Visualizza modello di dati

Per accedere alla finestra di dialogo Visualizza modello di dati, apri il menu Foglio di lavoro e seleziona Visualizza modello di dati.

- In alternativa, usa la scorciatoia da tastiera CTRL+MAIUSC+I (Windows) o Comando+MAIUSC+I (Mac).

Viene visualizzata una finestra di dialogo che mostra il modello di dati dell’origine dati attiva come ausilio visivo durante la creazione delle visualizzazioni.

![Interfaccia utente di creazione di Tableau con la finestra di dialogo Visualizza modello di dati aperta](/tableau/current/it-it/public/desktop/it-it/Img/viewdatamodel.png)

## Utilizzare Visualizza modello di dati

**Nascondi tabelle inutilizzate**

Se l’opzione Nascondi tabelle inutilizzate è attivata, l’aggiunta o la rimozione di campi nella visualizzazione comporterà l’aggiornamento automatico del diagramma Visualizza modello di dati. Questo può essere particolarmente utile per [comprendere la correlazione a livello di campo nelle origini di dati con più tabelle di base](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/it-it/datasource_mfr_multiple_base_tables.htm%23fieldlevel-relatedness-in-the-analysis&sa=D&source=docs&ust=1732549180113477&usg=AOvVaw3EpjTNuL_nmSIkkr5zC28v).

**Visualizzare la tabella da cui proviene un campo**

Seleziona un campo in uno spazio per vedere il modello di dati che evidenzia la relativa tabella nativa. In questa immagine, il campo **Bus Rider** nello spazio Colore proviene dalla tabella **Students**, come indicato dal bagliore intorno a quella tabella.

![](/tableau/current/it-it/public/desktop/it-it/Img/viewdatamodel_indicatedtable.png "Effetto bagliore intorno alla tabella pertinente nella finestra di dialogo Visualizza modello di dati")

**Sola lettura**

Visualizza modello di dati è di sola lettura e non consente di esaminare i dettagli del modello di dati, ad esempio le clausole di relazione o le impostazioni delle opzioni di prestazioni per una relazione oppure il livello fisico sottostante di una tabella. Questi dettagli sono disponibili solo nella scheda Origine dati.

## Utilizzare più origini dati

Visualizza modello di dati mostra l’origine dati attiva. L’origine dati considerata attiva dipende dalla presenza o meno di un campo nella visualizzazione.

- **Se la scheda foglio include almeno un campo in uso**, la finestra di dialogo mostrerà sempre tale origine dati, indipendentemente dall’origine dati selezionata nel riquadro Dati.
    - Il modello di dati non può essere visualizzato per le origini dati del cubo o per i fogli di lavoro con combinazione dei dati attiva.
- **Se la scheda foglio è vuota**, la finestra di dialogo Visualizza modello di dati mostrerà qualsiasi origine dati selezionata nel riquadro Dati. È possibile passare da un’origine dati all’altra per visualizzare a turno ciascun modello di dati.
- **Se sono presenti livelli mappa** che interessano più origini dati, il livello mappa attivo determina l’origine dati attiva.

## Nascondi tabelle inutilizzate

Con l’interruttore Nascondi tabelle inutilizzate puoi passare dalla visualizzazione completa dell’intera origine dati a una versione ridotta che mostra solo le tabelle in uso nella visualizzazione. In questo contesto, _in uso_ significa che la tabella:

- contiene un campo nella visualizzazione
- è una tabella pass-through utilizzata per correlare campi utilizzati nella visualizzazione con tabelle che non presentano una relazione diretta tra loro.

![finestra di dialogo Visualizza modello di dati che mostra tre tabelle quando nella visualizzazione sono in uso solo due campi](/tableau/current/it-it/public/desktop/it-it/Img/viewdatamodel_passthroughtable.png)

In questo caso, la visualizzazione è costituita da due campi, uno della tabella Inventario e uno della tabella Sottocategoria. La tabella Prodotti è presente quando l’opzione Nascondi tabelle inutilizzate è attivata perché le tabelle Inventario e Sottocategoria sono entrambe correlate a Prodotti ma non direttamente tra loro. Prodotti è una tabella pass-through ed è richiesta nel diagramma del modello di dati.

**Nota**: l’opzione Nascondi tabelle inutilizzate non è disponibile per i fogli di lavoro vuoti.