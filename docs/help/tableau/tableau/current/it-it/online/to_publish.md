---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18f73df0b5afbeec7cd2dce3032461d444d3d555b92f19a4594933d7ad5e952a
title: Gestire i dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_publish.md
canonical_url: https://help.tableau.com/current/online/it-it/to_publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 766a86705341f06394c7ace6ced8d708026960f311e72e92ea3fcd86e8781689
description: Plan and manage publishing content to your Tableau Cloud site.
---
[Passa al contenuto principale](#main-content)

# Gestire i dati

Dopo aver configurato il sito Tableau Cloud con il logo e le opzioni di autenticazione, puoi iniziare a organizzare il framework dei _contenuti_ per il modo in cui tu e i tuoi utenti desiderate condividere i dati Tableau. Per popolare il sito Tableau Cloud con contenuti (dati, report e così via), tu o i professionisti dei dati dell’organizzazione _pubblicate_ tale contenuti. A seconda del tipo di licenza, gli utenti possono connettersi e pubblicare contenuti da Tableau Desktop o dall’ambiente di modifica web Tableau Cloud.

I tipi di contenuti che è possibile pubblicare includono origini dati autonome che possono essere condivise dagli utenti tra più cartelle di lavoro, e cartelle di lavoro contenenti connessioni dati _incorporate_ con viste basate su tali dati. Ognuno di questi tipi presenta vantaggi e svantaggi, descritti nelle [Pubblicazione delle risorse](#publishing-resources-user-help-links) sottostanti.

## Determinare le esigenze di pubblicazione dell’organizzazione

Come amministratore del sito, prima di aprire il sito per la pubblicazione, valuta la quantità di preparazione necessaria per il livello di utilizzo di Tableau Cloud:

- Se non disponi di requisiti rigorosi per l’accesso ai dati, ad esempio se disponi di pochi utenti che condividono gli stessi dati, puoi utilizzare le [Pubblicazione delle risorse](#publishing-resources-user-help-links), iniziare con i passaggi di pubblicazione e modificare le procedure di pubblicazione e gestione del contenuto man mano che procedi.
- Se gli utenti utilizzano Tableau in aree distinte dell’organizzazione o se disponi di una popolazione di utenti di Tableau di grandi dimensioni, è consigliabile utilizzare le [Pubblicazione delle risorse](#publishing-resources-user-help-links) per creare un ambiente di prova e risolvere i problemi di accesso e rivelabilità. È comunque possibile modificare le procedure man mano che si procede, ma non è così facile farlo dopo l’apertura del sito a un gruppo di utenti attivi di grandi dimensioni.
    
    Esempi di fattori aggiuntivi che potrebbe essere necessario prendere in considerazione sono l’autorizzazione (autorizzazioni per chi ottiene l’accesso a cosa), la sicurezza dei dati e i requisiti di conformità, riducendo al minimo l’esigenza degli utenti di contattarti per essere aiutati quando non capiscono dove pubblicare o trovare i loro dati e così via. Per maggiori informazioni, consulta [Configurare progetti, gruppi, insiemi di gruppi e autorizzazioni per il self-service gestito](https://help.tableau.com/current/online/it-it/projects_data_gov.htm).

### Riepilogo del processo di pubblicazione

In Tableau Desktop, apri la cartella di lavoro o la connessione dati che desideri caricare in Tableau Cloud e accedi al menu Server per pubblicarla.

Durante la procedura di pubblicazione, accedi a Tableau Cloud, immettendo l’indirizzo Tableau Cloud (https://online.tableau.com) e le credenziali.

I passaggi di pubblicazione richiedono di prendere decisioni relative alle modalità di accesso all’origine dati o alla cartella di lavoro da parte tua e delle altre persone dell’organizzazione. In alcuni casi, ciò può comportare alcuni livelli di complessità e consente di comprendere in che modo questi livelli si adattano. Utilizza gli argomenti riportati negli elenchi seguenti per determinare il livello di complessità necessario e per stabilire le linee guida per la pubblicazione appropriate.

### Pubblicazione delle risorse

Queste risorse fanno parte della Guida dell’utente Tableau e si aprono in una nuova finestra del browser.

- **Concetti relativi alla pubblicazione**
    
    [Prepararsi per la pubblicazione di una cartella di lavoro](https://help.tableau.com/current/pro/desktop/it-it/publish_workbooks_prepare.htm)
    
    [Pubblicare origini dati e cartelle di lavoro](https://help.tableau.com/current/pro/desktop/it-it/publish_overview.htm)
    
    [Best practice per le origini dati pubblicate](https://help.tableau.com/current/pro/desktop/it-it/publish_datasources_about.htm)
- **Passaggi di pubblicazione di base per la collaborazione informale**
    
    [Semplici passaggi per condividere una cartella di lavoro](https://help.tableau.com/current/pro/desktop/it-it/publish_workbooks_share.htm)
- Pianificazione dell’origine dati e passaggi di pubblicazione per soddisfare gli standard in materia di conformità e sicurezza, creando una "fonte di verità" dati e usando le pratiche migliori
    
    [Pianificare l’origine dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_plan.htm "Apre l’articolo collegato in una nuova scheda del browser")
    
    [Pubblicare un’origine dati](https://help.tableau.com/current/pro/desktop/it-it/publish_datasources.htm)
    
    [Pubblicare una cartella di lavoro](https://help.tableau.com/current/pro/desktop/it-it/publish_workbooks_howto.htm)

## Limite di archiviazione di Tableau Cloud

Un sito ha un limite di archiviazione di 1 TB per le cartelle di lavoro e le estrazioni. Il limite di archiviazione non è configurabile. Per le aziende che necessitano di più spazio di archiviazione, la licenza di Tableau o Tableau Enterprise potrebbe rappresentare la soluzione ideale. Per maggiori informazioni, consulta [Informazioni sui modelli di licenza](https://help.tableau.com/current/online/it-it/license_product_keys.htm).

Per maggiori informazioni tecniche su Tableau Cloud, vedi le [Specifiche tecniche](https://www.tableau.com/it-it/products/techspecs#online) del sito web di Tableau.

## Supporto per la connessione dati di Tableau Cloud

È possibile pubblicare le origini dati e le cartelle di lavoro utilizzando connessioni dirette (live) o connessioni di estrazioni al database sottostante. È inoltre possibile pubblicare origini dati multi-connessione che utilizzano o entrambi i tipi di connessione. Le connessioni al database definite nella cartella di lavoro o nell’origine dati determinano la modalità di pubblicazione e mantenimento dei dati aggiornati in Tableau Cloud.

Se hai familiarità con i tipi di connessione e desideri un elenco più specifico di tipi di dati e le relative connessioni supportate, consulta [Mantenere i dati aggiornati](https://help.tableau.com/current/online/it-it/to_keep_data_fresh.htm). In caso contrario, continua a leggere.

### Tipi di connettori che supportano connessioni dirette (live) a Tableau Cloud

Quando utilizzi connessioni live, le cartelle di lavoro pubblicate e le origini dati riflettono sempre il contenuto corrente del database sottostante.

Tableau Cloud supporta le connessioni live a:

- Google BigQuery, i dati Amazon Redshift o i dati basati su SQL ospitati su una piattaforma cloud; ad esempio, Amazon RDS, Microsoft SQL Azure o un servizio simile.
    
    Per le connessioni dirette ai dati cloud, è in genere necessario aggiungere Tableau Cloud all’elenco autorizzato del fornitore di dati.
- Dati relazionali locali, ad esempio SQL Server o Oracle, quando si utilizza Tableau Bridge per mantenere la connessione.
    
    Per maggiori informazioni su Tableau Bridge, consulta [Utilizzare Bridge per mantenere aggiornati i dati](https://help.tableau.com/current/online/it-it/qs_refresh_local_data.htm).

È possibile incorporare le credenziali del database in connessioni live in modo che tutti gli utenti che hanno accesso al contenuto pubblicato possano visualizzare i dati sottostanti. In alternativa, è possibile richiedere agli utenti di fornire le proprie credenziali del database. In tal caso, anche se possono aprire il contenuto pubblicato nel server, devono accedere al database sottostante per visualizzarlo.

### Tipi di connettori che supportano le connessioni di estrazione

Per qualsiasi tipo di dati a cui Tableau può connettersi, gli utenti possono pubblicare le estrazione con credenziali del database incorporate e impostare pianificazioni di aggiornamento ricorrenti.

È possibile creare un’estrazione in Tableau Desktop, prima di avviare il processo di pubblicazione, per avere un controllo più preciso sulla definizione della connessione. È possibile eseguire questa operazione se si desidera pubblicare un campionamento dei dati oppure impostare l’aggiornamento incrementale. In caso contrario, Tableau crea l’estrazione durante la pubblicazione e sarà possibile eseguire solo aggiornamenti completi.

Dopo che Tableau ha completato il passaggio di pubblicazione, viene illustrato come eseguire la procedura per impostare una pianificazione per l’aggiornamento dei dati. Se l’origine dati o la cartella di lavoro Tableau si collega ai dati sottostanti nel cloud, gli aggiornamenti vengono eseguiti direttamente da Tableau Cloud. Se i dati sottostanti si trovano nella rete locale, utilizza Tableau Bridge.

Per maggiori informazioni su Tableau Bridge, consulta [Utilizzare Bridge per mantenere aggiornati i dati](https://help.tableau.com/current/online/it-it/qs_refresh_local_data.htm).

## Altri articoli in questa sezione