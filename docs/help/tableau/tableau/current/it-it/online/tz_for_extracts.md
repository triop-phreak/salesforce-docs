---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0eb3e828413de949ea6d52be7924db1cf86a55f511d0953f49bcc5d54be28378
title: Impostare il fuso orario del sito per le estrazioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/online/it-it/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ad90e9af6cf2435f3eccd9a9897542d864aa30aaa9bd972ce0b4a8ff45dda42
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Modificare le impostazioni dell’ora

Esistono due configurazioni relative all’ora che potrebbero risultare utili quando lavori con Tableau Cloud.

## Impostare il fuso orario del sito per le estrazioni

Il fuso orario predefinito per le origini dati basate su estrazioni in un sito è UTC (tempo coordinato universale). Gli amministratori del sito possono impostare un fuso orario diverso.

Per impostare il fuso orario del sito per le estrazioni:

1. Accedi a Tableau come amministratore.
2. Nel sito che desideri configurare fai clic su `Settings`.
3. Nella sezione `Site Time Zone for Extracts` seleziona un fuso orario e quindi fai clic su `Save`.

Nei campi calcolati, funzioni come NOW() o TODAY() utilizzano il fuso orario. Per maggiori informazioni sulle estrazioni, consulta [Estrarre i dati](https://help.tableau.com/current/pro/desktop/it-it/extracting_data.htm) nella Guida di Tableau Desktop.

L’impostazione del fuso orario, oltre a essere utilizzata per le origini dati basate sulle estrazioni, influisce anche sulle estrazioni interne. Ad esempio, quando Tableau si connette a origini dati basate su file come i file di testo, viene creata internamente un’estrazione in modo automatico. Allo stesso modo, ciò accade quando Tableau utilizza un’estrazione interna per integrare dati provenienti da origini diverse.

L’impostazione del fuso orario influisce anche sulla modalità di rendering delle didascalie dei filtri date relative.

**Nota:** quando visualizzi una cartella di lavoro in un browser, le didascalie del filtro date relative (ad esempio, “Ultimi 7 giorni”) vengono visualizzate in base al fuso orario locale. Tuttavia, il rendering dei file esportati (Download > Immagine o Download > PDF) viene eseguito nel pod Tableau Cloud, che utilizza il fuso orario del pod. Questo può far sì che la didascalia esportata di un filtro venga visualizzata in modo diverso rispetto al tuo browser, con una differenza fino a un giorno. Questo influisce solo sul testo della didascalia, i dati sottostanti rimangono accurati. Per mantenere la coerenza delle didascalie tra la visualizzazione nel browser e quella successiva all’esportazione, utilizza un filtro **Intervallo di date** con date di inizio e di fine fisse.

## Sincronizzare l’orologio del computer con UTC

I timestamp visualizzati nel sito Tableau Cloud mostrano l’ora UTC (tempo coordinato universale) del pod in cui è distribuito il sito. Per assicurarti che l’ora sul computer corrisponda all’ora utilizzata dal sito, puoi sincronizzare l’orologio di sistema del computer con l’orario UTC utilizzando uno dei seguenti suggerimenti:

- Se il computer è distribuito in Amazon Web Services (AWS), puoi sincronizzare l’orologio di sistema del computer utilizzando origini NTP (Network Time Protocol), come descritto nel post di blog [Keeping Time With Amazon Time Sync Service](https://aws.amazon.com/blogs/aws/keeping-time-with-amazon-time-sync-service/) sul sito Web di AWS.
- Se il computer è distribuito all’esterno di AWS, puoi sincronizzare l’orologio di sistema del computer utilizzando un server di riferimento ora del National Institute of Standards and Technology (NIST), come descritto nella pagina [Set your computer clock via the Internet using tools built into the operating system](https://www.nist.gov/pml/time-and-frequency-division/time-distribution/internet-time-service-its) sul sito Web del NIST.