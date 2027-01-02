---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f11efad2549107c620f9c86ea4e708977b9c614719fd7b4a988f98c5cbc63914
title: Impostare il fuso orario del sito per le estrazioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00a11bccd9131e97bb1863c996431a5c3ab0d88db881b7603bdcfed733870f01
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Impostare il fuso orario del sito per le estrazioni

Il fuso orario predefinito per le origini dati basate su estrazioni in un sito è UTC (tempo coordinato universale). Gli amministratori del server possono impostare un fuso orario diverso.

Per impostare il fuso orario del sito per le estrazioni:

1. Accedi a Tableau come amministratore.
2. Nel sito che desideri configurare fai clic su `Settings`.
3. Nella sezione `Site Time Zone for Extracts` seleziona un fuso orario e quindi fai clic su `Save`.

Nei campi calcolati, funzioni come NOW() o TODAY() utilizzano il fuso orario. Per maggiori informazioni sulle estrazioni, consulta [Estrarre i dati](https://help.tableau.com/current/pro/desktop/it-it/extracting_data.htm) nella Guida di Tableau Desktop.

L’impostazione del fuso orario, oltre a essere utilizzata per le origini dati basate sulle estrazioni, influisce anche sulle estrazioni interne. Ad esempio, quando Tableau si connette a origini dati basate su file come i file di testo, viene creata internamente un’estrazione in modo automatico. Allo stesso modo, ciò accade quando Tableau utilizza un’estrazione interna per integrare dati provenienti da origini diverse.

L’impostazione del fuso orario influisce anche sulla modalità di rendering delle didascalie dei filtri date relative.

**Nota:** quando visualizzi una cartella di lavoro in un browser, le didascalie del filtro date relative (ad esempio, “Ultimi 7 giorni”) vengono visualizzate in base al fuso orario locale. Tuttavia, il rendering dei file esportati (Download > Immagine o Download > PDF) viene eseguito nel pod Tableau Cloud, che utilizza il fuso orario del pod. Questo può far sì che la didascalia esportata di un filtro venga visualizzata in modo diverso rispetto al tuo browser, con una differenza fino a un giorno. Questo influisce solo sul testo della didascalia, i dati sottostanti rimangono accurati. Per mantenere la coerenza delle didascalie tra la visualizzazione nel browser e quella successiva all’esportazione, utilizza un filtro **Intervallo di date** con date di inizio e di fine fisse.