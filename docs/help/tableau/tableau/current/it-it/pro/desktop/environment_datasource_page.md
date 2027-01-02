---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1555e42f29630064b5f441c41f194ce797b11170730ff6696a4ce3a1343a2f2
title: Pagina Origine dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/environment_datasource_page.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/environment_datasource_page.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 141ffa74e9e980bc0094a2f8ba0b3df8028a38f5413388f95cd121a87f413a8c
description: "Understand the Data Source page areas: left pane, canvas, data grid, and metadata grid."
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Pagina Origine dati

Durante l’analisi in Tableau puoi modificare l’origine dati in modo flessibile. Questa operazione può essere eseguita nella pagina Origine dati, a cui Tableau ti indirizza dopo che hai stabilito la connessione iniziale ai dati. Puoi inoltre accedere alla pagina Origine dati selezionando la scheda **Origine dati** da qualsiasi punto della cartella di lavoro.

La pagina Origine dati è generalmente composta da quattro aree principali: riquadro di sinistra, canvas, griglia dei dati e griglia dei metadati o semantica.

![Pagina Origine dati che identifica le quattro aree principali: riquadro di sinistra, canvas, griglia dei dati e griglia dei metadati.](/tableau/current/it-it/pro/desktop/it-it/Img/environ_workspace_datasource_page.png)

**A.** [Riquadro di sinistra](#Left): mostra l’origine dati collegata e altri dettagli sui dati.

**B.** [Canvas](#Canvas) (livello logico): il canvas viene aperto con il livello logico, in cui puoi creare relazioni tra tabelle logiche.

**C.** [Canvas](#Canvas) (livello fisico): fai doppio clic su una tabella nel livello logico per passare al livello fisico, in cui puoi aggiungere join e unificazioni tra le tabelle.

**D.** [Griglia dei dati](#Data): mostra le prime 1.000 righe dei dati contenuti nell’origine dati di Tableau.

**E.** [Griglia dei metadati](#Metadata): mostra i campi dell’origine dati sotto forma di righe.

[Torna all’inizio](#top)

* * *

## Riquadro di sinistra

Nel riquadro di sinistra della pagina Origine dati vengono mostrati i dettagli relativi ai dati, ovvero i dati a cui è collegato Tableau Desktop. Puoi inoltre utilizzare il riquadro a sinistra per aggiungere altre connessioni all’origine dati per creare join tra database.

- Per i dati basati su file, il riquadro di sinistra mostra il nome del file e i fogli di lavoro all’interno del file.
- Per i dati di tipo relazionale, il riquadro di sinistra mostra il server, il database o lo schema e le tabelle nel database.
- Per i dati del cubo (multidimensionali), il riquadro di sinistra non viene visualizzato.

## Canvas

Quando ti connetti a origini dati relazionali e basate su file in Tableau, puoi trascinare le tabelle nell’area del canvas per iniziare a configurare l’origine dati. Il canvas è diviso in due livelli concettuali: un livello logico e un livello fisico. Per impostazione predefinita, viene mostrato il livello logico, che mostra le relazioni tra le tabelle logiche. Per passare al livello fisico, fai doppio clic su una tabella logica e inizia a creare join e unificazioni tra le tabelle nel livello fisico.

Le tabelle logiche possono avere descrizioni che vengono visualizzate nelle relative informazioni. Queste informazioni vengono visualizzate solo nella scheda Origine dati.

Per aggiungere una descrizione, seleziona una tabella nel canvas e fai clic sull’icona di modifica (matita) accanto alla descrizione nel riquadro inferiore.

![informazioni di una tabella con una descrizione del campo e un'evidenziazione intorno alla sezione Descrizione del riquadro inferiore](/tableau/current/it-it/pro/desktop/it-it/Img/environ_workspace_datasource_tabledescriptions.png)

Per il Web authoring tutti i collegamenti in una descrizione sono live e si può fare clic per aprirli direttamente.

**Cubi**

Quando utilizzi origini dati cubo, la sezione superiore della pagina Origine dati mostrerà i cataloghi, le query e i cubi disponibili che è possibile utilizzare. In questo modo puoi connetterti e analizzare i dati provenienti dalle origini dati cubo all’interno di Tableau.

### Aggiornamento dell’origine dati

Puoi aggiornare i dati quando cambiano, a seconda del tipo di dati a cui sei connesso. Ad esempio, se sei connesso a un’estrazione dati, puoi aggiornarla selezionando il pulsante **Aggiorna** accanto all’area Connessione sul lato sinistro del riquadro.

Per maggiori informazioni sulle opzioni di aggiornamento, consulta [Aggiornare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/refreshing_data.htm).

Per maggiori informazioni sugli aggiornamenti delle estrazioni di dati di Tableau, consulta [Aggiornare le estrazioni](https://help.tableau.com/current/pro/desktop/it-it/extracting_refresh.htm).

## Griglia dei dati

Per analizzare i campi e le prime righe di dati all’interno dell’origine dati di Tableau, utilizza la griglia dei dati. La griglia dei dati consente di apportare modifiche semantiche all’origine dati di Tableau, ad esempio ordinare o nascondere campi, rinominare campi, creare calcoli e aggiungere alias. Quando lavori nel livello logico, puoi visualizzare i dati specifici per la tabella selezionata.

Il livello fisico mostra i dati uniti risultanti da join e unificazioni. Per il connettore dati Web, le origini dati di tipo relazionale e basate su file in modalità Estrazione, la griglia consente di accedere ai dati delle estrazioni, compresi i calcoli di sola estrazione.

- Nel livello logico vengono visualizzati i dati relativi alla tabella selezionata.
- Nel livello fisico vengono visualizzati i dati uniti in base ai join e alle unificazioni.

Selezionare i campi

Per selezionare più campi nella griglia, seleziona una colonna, quindi trascina il mouse per selezionare più colonne.

Per selezionare tutti i campi, fai clic sull’area nell’angolo in alto a sinistra della griglia, come in questo esempio.

![Diagramma che mostra dove fare clic nell’angolo in alto a sinistra della griglia per selezionare tutti i campi.](/tableau/current/it-it/pro/desktop/it-it/Img/environ_workspace_datasource_preview_click.png)

**Nota:** la griglia non viene visualizzata per i dati del cubo (multidimensionali).

## Griglia dei metadati

La griglia dei metadati mostra i campi dell’origine dati sotto forma di righe, consentendo di analizzare la semantica e di eseguire diverse attività, tra cui rinominare i campi o nascondere più campi. Quando sei connesso al cubo o ad alcuni dati di sola estrazione, la griglia dei metadati viene visualizzata per impostazione predefinita.