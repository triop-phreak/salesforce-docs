---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: abbf299b6e1732163bd9df605a63b9007ae8b8fbd5b29f4ae98fa65a8d4b572b
title: "Creator: Preparare i dati sul Web"
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/pro/desktop/creator_data_prep.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/it-it/creator_data_prep.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 39457a52ee03ea08a246e4d268a897c0821d2dbe874abb259e5873184afb57b2
description: As a Creator, prepare data on the web using the Data Source page in Tableau Cloud or Server.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Preparare i dati sul Web

Dopo esserti collegato ai dati su Tableau Cloud o Tableau Server, puoi usare la pagina Origine Dati per impostare l’origine dati e preparare i dati per l’analisi.I dati formattati in una modalità compatibile con Tableau sono fondamentali per creare una vista o eseguire l’analisi all’interno di Tableau, oltre che per comunicare le informazioni giuste alle persone idonee.

In questo articolo viene descritto come preparare i dati nel browser con Tableau Cloud o Tableau Server.Le funzionalità per la preparazione dei dati da analizzare disponibili nel browser sono in buona parte le stesse di quelle offerte in Tableau Desktop. Per informazioni sulle differenze specifiche tra i due prodotti, consulta [Confronto tra le funzionalità di Web Authoring e Tableau Desktop](https://help.tableau.com/v0.0/pro/desktop/it-it/server_desktop_web_edit_differences.htm).

**Nota per mantenere i dati aggiornati**: se ti connetti a un **flat file** (Excel o testo) pubblicato, i dati non verranno aggiornati anche se vengono modificati.Se i dati si trovano in un **server locale** e vengono pubblicati sul Web attraverso Tableau Desktop, saranno resi come un’estrazione e non saranno aggiornati.Se necessiti di mantenere aggiornati i dati pubblicati sul Web attraverso Tableau Desktop, puoi usare Tableau Bridge.Per saperne di più su questi requisiti, consulta [Mantenere i dati aggiornati](https://help.tableau.com/current/online/it-it/to_keep_data_fresh.htm) e [Utilizzare Bridge per mantenere aggiornati i dati](https://help.tableau.com/v0.0/pro/desktop/it-it/qs_refresh_local_data.htm).

## Visitare la pagina Origine dati

![Riquadro dell’origine dati in Tableau Cloud.](/tableau/next/it-it/pro/desktop/it-it/Img/online_datasource.png)

La pagina Origine dati è suddivisa in quattro parti: 

### A: Pannello di sinistra

Mostra i dettagli sulla connessione dati.Ad esempio, per i dati basati su Excel, il pannello di sinistra mostra il nome della cartella di lavoro di Excel e i fogli contenuti al suo interno.Per i database, il pannello di sinistra visualizza il server, il database o lo schema e le tabelle all’interno del database.

### B: Canvas

Una vota connesso alla maggior parte dei dati relazionali e basati su file, puoi trascinare una o più tabelle nell’canvas al fine di unirle per l’analisi.

Nell’canvas puoi anche unire tabelle provenienti dalla stessa o da più origini dati

### C: Griglia di dati

Puoi utilizzare la griglia dati per rivedere o rinominare i campi, creare calcoli, visualizzare in anteprima le modifiche e altro ancora.

### D: Griglia di metadati

Per visualizzare i campi dell’origine dati come righe, seleziona il pulsante griglia metadati.Questa vista è utile per comprendere la struttura dell’origine dati.

## Impostare le origini dati

Dopo esserti collegato ai dati, usa la pagina Origine Dati per impostare l’origine dati e preparare i dati per l’analisi.Sono disponibili numerose configurazioni facoltative che puoi applicare prima di avviare l’analisi.Le configurazioni applicate nella pagina Origine Dati creano l’origine dati che Tableau utilizza per l’interpretazione dei dati e l’interazione con gli stessi.

[Pianificare l’origine dati](https://help.tableau.com/v0.0/pro/desktop/it-it/datasource_plan.htm)

[Correlare i dati](https://help.tableau.com/v0.0/pro/desktop/it-it/relate_tables.htm)

[Connettersi a una query SQL personalizzata](https://help.tableau.com/v0.0/pro/desktop/it-it/customsql.htm)

[Creare un join dei dati](https://help.tableau.com/v0.0/pro/desktop/it-it/joining_tables.htm)

[Unificare i dati](https://help.tableau.com/v0.0/pro/desktop/it-it/union.htm)

[Convertire un campo in un campo data](https://help.tableau.com/v0.0/pro/desktop/it-it/data_dateparse.htm)

[Ruotare i dati da colonne a righe](https://help.tableau.com/v0.0/pro/desktop/it-it/pivot.htm)

[Pulire dati importati da Excel, CSV, PDF e Fogli Google con Interprete dei dati](https://help.tableau.com/v0.0/pro/desktop/it-it/data_interpreter.htm)

### Modificare e ordinare i campi nella griglia dati

Puoi modificare i campi nella griglia dati.Puoi rinominare i campi, raggrupparli, creare alias e campi calcolati, modificare il tipo di dati e convertirli in una misura.

[Ottimizzazione del rilevamento del tipo di campo e dell’assegnazione dei nomi](https://help.tableau.com/v0.0/pro/desktop/it-it/data_clean_adm.htm)

[Introduzione ai calcoli in Tableau](https://help.tableau.com/v0.0/pro/desktop/it-it/calculations_calculatedfields_create.htm)

[Convertire un campo in un campo data](https://help.tableau.com/v0.0/pro/desktop/it-it/data_dateparse.htm)

[Tipi di dati](https://help.tableau.com/v0.0/pro/desktop/it-it/datafields_typesandroles_datatypes.htm)

[Tipi di campi: Dimensioni e misure, blu e verde](https://help.tableau.com/v0.0/pro/desktop/it-it/datafields_typesandroles.htm)

## Gestire le origini dati

[Modificare le origini dati](https://help.tableau.com/v0.0/pro/desktop/it-it/howto_connect.htm)

[Aggiornare le origini dati](https://help.tableau.com/v0.0/pro/desktop/it-it/refreshing_data.htm)

[Sostituire le origini dati](https://help.tableau.com/v0.0/pro/desktop/it-it/connect_basic_replace.htm)

[Chiudere le origini dati](https://help.tableau.com/v0.0/pro/desktop/it-it/close_connection.htm)

[Salvare le origini dati](https://help.tableau.com/v0.0/pro/desktop/it-it/export_connection.htm)

[Eseguire le istruzioni SQL iniziali](https://help.tableau.com/v0.0/pro/desktop/it-it/connect_basic_initialsql.htm)