---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c7b240b02268cda98173772960244babc9afeca0afcf46b34a43b482d26f751
title: Firebird 3
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_firebird.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_firebird.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 55983cb93353b49ccc8d97d9ae470e099d58d91fc50bb55268912d35af5e13d4
description: Connect Tableau to a Firebird 3 database and set up the data source.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Firebird 3

Questo articolo descrive come connettere Tableau a un database Firebird e impostare l’origine dati.

**Nota:** nella versione 2020.1, il connettore Firebird 3 ha sostituito il connettore Firebird. Se utilizzi una versione precedente di Tableau, vai alla pagina della [Guida di Tableau](https://www.tableau.com/it-it/support/help) e seleziona la versione desiderata dall’elenco a discesa a sinistra. Cerca quindi "Firebird" per trovare le informazioni sul connettore.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Nome del server che ospita il database a cui ci si vuole connettere
- Posizione del database
- Nome utente e password

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e, in Connetti, seleziona Firebird 3. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    
    1. Immetti il nome del server che ospita il database.
    2. Inserisci il database o vai alla posizione del database.
    3. Immetti il nome utente e la password, quindi seleziona Accedi.
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Per ulteriore assistenza, contatta l’amministratore di rete o l’amministratore del database.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Seleziona una tabella, trascinala nell’canvas e quindi seleziona la scheda foglio per avviare l’analisi.

A partire dalla versione 2019.2, il connettore Firebird non supporta più connessioni SQL personalizzate.

## Accedere su Mac

Se usi Tableau Desktop su un Mac, quando immetti il nome del server per connetterti, utilizza un nome di dominio completo, come mydb.test.ourdomain.lan, invece di un nome di dominio relativo, come mydb o mydb.test.

In alternativa, aggiungi il dominio all’elenco dei domini di ricerca per il computer Mac. In questo modo, quando ti connetterai, dovrai specificare solo il nome del server. Per aggiornare l’elenco dei domini di ricerca, vai su Preferenze di sistema > Rete > Avanzate, quindi apri la scheda DNS.

## Aggiornare un’estrazione Firebird

A partire dalla versione 10.5, Tableau ha modificato il formato delle estrazioni nel formato .hyper. La modifica del formato richiede che le estrazioni di Firebird siano aperte e salvate utilizzando una versione precedente di Tableau prima che possano essere usate con la versione corrente di Tableau o che siano aggiornate al formato .hyper. Quando apri e salvi l’estrazione di Firebird in una versione precedente di Tableau, l’estrazione Firebird verrà aggiornata al formato .tde. Per eseguire l’aggiornamento di un’estrazione Firebird, segui la procedura descritta di seguito.

1. Ottieni una versione precedente di Tableau Desktop. Per ottenere una versione precedente di Tableau Desktop, consulta la pagina di Tableau [Sito di download alternativi](https://www.tableau.com/it-it/support/esdalt).
2. Installa la versione precedente di Tableau Desktop e quindi utilizzala per aprire l’estrazione Firebird.
3. Salva l’estrazione.
4. Apri l’estrazione aggiornata di Firebird utilizzando la versione corrente di Tableau Desktop. L’estrazione dovrebbe funzionare come previsto.

**Nota:** a partire dalla versione 10.5, Tableau utilizza il formato .hyper. È possibile aggiornare l’estrazione da un file .tde a un formato .hyper selezionando Dati > Estrazione > Aggiorna. Per maggiori informazioni, consulta [Upgrade delle estrazioni al formato .hyper](https://help.tableau.com/current/pro/desktop/it-it/extracting_upgrade.htm). Per le versioni di Tableau 2024.3 e successive, non è più possibile sutilizzare o aggiornare i file .tde.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.