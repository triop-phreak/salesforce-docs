---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42d43abe6284c1334b3855da2c0e7c1a2eb288d3ca78425587563d1f85c4a390
title: Estensioni delle tabelle
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ts_table_extensions.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ts_table_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89b0538145f958a282fb3161568e0ba4f5bb7eb638b789eae20b5bd0792c901c
description: Create table extensions with analytics extension scripts on Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Estensioni delle tabelle

Le estensioni delle tabelle consentono di creare nuove tabelle di dati con uno script di estensioni di analisi. Puoi scrivere uno script TabPy o Rserve personalizzato e, facoltativamente, aggiungere una o più tabelle di input. Le estensioni delle tabelle sono supportate da Tableau Cloud, Tableau Server e Tableau Desktop. Questo documento è incentrato su Tableau Server.

**Nota:** i dati si aggiornano ogni volta che apri una cartella di lavoro o aggiorni un’origine dati.

### Vantaggi

Le estensioni delle tabelle offrono i seguenti vantaggi sia per gli utenti nuovi che per quelli esperti.

- Elaborazione dei dati più veloce
- Editor di low-code
- Si integra con [Chiedilo ai dati](https://help.tableau.com/current/server/it-it/ask_data.htm) e [Interpreta i dati](https://help.tableau.com/current/server/it-it/explain_data_basics.htm)
- Si integra con TabPy e Rserve
- I risultati possono essere utilizzati per creare dashboard o visualizzazioni.

## Prerequisiti

Prima di poter utilizzare le estensioni delle tabelle, devi completare l’elenco seguente.

- Configurare un’estensione di analisi
    - Per le fasi di configurazione delle connessioni con le estensioni di analisi, consulta [Configurare le connessioni con le estensioni di analisi](https://help.tableau.com/current/server/it-it/config_r_tabpy.htm).
- Pubblica la tua cartella di lavoro.

## Creare un’estensione della tabella

Per creare una nuova estensione della tabella, completa le fasi seguenti.

1. Apri una cartella di lavoro pubblicata.

**Nota:** la cartella di lavoro deve essere pubblicata prima di poter aggiungere un’estensione di tabella.

3. In **Fogli**, scegli **Nuova estensione tabella**.
    
    ![menù connessioni](/tableau/current/it-it/server-linux/it-it/Img/new_table_extension.png)
4. (Facoltativo) Trascina i fogli nel riquadro Estensione della tabella.
5. In **Scegli una connessione** , seleziona un’estensione di analisi.
    
    ![menù a discesa delle estensioni di analisi](/tableau/current/it-it/server-linux/it-it/Img/choose_analytics_extension.png)
6. In **Script**, inserisci il tuo script.
7. Seleziona **Applica**.
8. Scegli **Aggiorna ora** e i risultati verranno visualizzati nella scheda **Tabella di output**.
    
    ![tabella dei risultati di output](/tableau/current/it-it/server-linux/it-it/Img/table_extension_output_table.png)
9. Nel campo **Nome** immetti un nome univoco per la nuova estensione della tabella.
10. Vai alla scheda del foglio e pubblica la cartella di lavoro per salvarla.

**Nota:** se modifichi la tabella di input, devi premere nuovamente **Applica** prima di poter visualizzare o utilizzare i dati aggiornati della tabella di output.

> [!TIP]
> 
> **Suggerimento per la risoluzione dei problemi**: se l’estensione della tabella riscontra un errore, prova a utilizzare il pulsante circolare **Aggiorna** **origine** **dati**, situato accanto al pulsante **Salva**.

### **Estensioni tabella ed Estensioni di analisi**

Tableau ha alcune caratteristiche diverse con "estensione" nel nome. Sebbene alcuni di questi prodotti non siano correlati, le estensioni delle tabelle e le estensioni di analisi lo sono. La funzione estensioni della tabella si basa su una connessione con estensioni di analisi per funzionare. Vediamo in dettaglio ogni funzione.

#### Estensioni delle tabelle

La funzione estensioni della tabella ti consente di creare calcoli della cartella di lavoro che inviano i dati e uno script di elaborazione alla tua estensione di analisi. I risultati generati vengono visualizzati come tabella nella scheda Origine dati e come misure e dimensioni nella cartella di lavoro.

#### Estensioni di analisi

La funzione estensioni di analisi ti consente di estendere i calcoli dinamici di Tableau con linguaggi di programmazione come Python, strumenti esterni e piattaforme esterne. Dopo aver creato una connessione a un’estensione di analisi, puoi comunicare con il server esterno tramite i campi calcolati. Per maggiori informazioni, consulta [Configurare le connessioni con le estensioni di analisi](https://help.tableau.com/current/server/it-it/config_r_tabpy.htm).