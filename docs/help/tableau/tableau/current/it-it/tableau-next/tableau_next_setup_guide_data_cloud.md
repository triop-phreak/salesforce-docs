---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da0f8ae5df6b0d7d605983a41996cdb3b1ceb0118afad01bb52f86ff7e72bd2e
title: Fase 6. Connettere, trasformare e armonizzare i dati in Data Cloud
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/tableau-next/tableau_next_setup_guide_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/it-it/tableau_next_setup_guide_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 209e0cd8dde546d85076316a6a08eefac68de92449c6fc1e90dcce9065170e4a
description: "Step 6 of Tableau Next setup: connect, transform, and harmonize data in Data 360."
products:
  - Tableau Next
---
[Passa al contenuto principale](#main-content)

# Fase 6. Connettere, trasformare e armonizzare i dati in Data Cloud

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

**Chi esegue questa fase?** Qualsiasi utente con l’insieme di autorizzazioni Architetto Data Cloud.

**Informazioni su questa fase:** Tableau Next si basa sui dati di Data Cloud. Per poter utilizzare tutte le funzionalità di Tableau Next, devi disporre di dati con cui lavorare. Tuttavia, queste fasi non devono necessariamente essere eseguite nell’ambito della configurazione.

**Nota:** Data Cloud è di per sé un prodotto complesso e potente. Poiché Data Cloud e Tableau Next non possono funzionare senza dati in Data Cloud, sono qui descritte le fasi necessarie per aggiungere dati in Data Cloud. Le informazioni in questa pagina sono di livello generale e non devono essere ritenute sufficienti per l’implementazione. Fai riferimento alla documentazione per tutti i dettagli e la descrizione completa delle fasi.

### Importare dati in Data Cloud

**Perché:** per iniziare a utilizzare Data Cloud, devi connettere un’origine dati. Durante l’inserimento dei dati, i dati vengono importati in Data Cloud nella loro forma originale e archiviati in un oggetto data lake (DLO).

Come fare

1. [Pianificare la strategia per Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm).
2. [Connettere i dati](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm).

Ulteriori informazioni: [Comprendere i termini di Salesforce e Data Cloud](https://help.tableau.com/current/online/it-it/tableau_next_sf_datacloud_terms.htm)

### Configurare gli oggetti modello di dati (DMO)

**Perché:** per creare, visualizzare e gestire gli oggetti modello di dati (DMO). I DMO sono fondamentali per Data Cloud. Acquisisci familiarità con le definizioni, i concetti e le risorse correlate agli oggetti modello di dati prima di crearli o utilizzarli.

Come fare

1. [Preparare e modellare i dati](https://help.salesforce.com/s/articleView?id=data.c360_a_prepare_and_model_data.htm).
2. [Creare, visualizzare e gestire i DMO](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm).

## Creare un modello semantico

**Perché:** Semantica Tableau è un nuovo livello di Data Cloud in cui puoi definire, gestire ed eseguire query su tutte le metriche aziendali. Operando sulla base delle origini dati di Data Cloud, Semantica Tableau alimenta tutte le esperienze di consumo che ricavano i dati da Data Cloud. Viene applicata a tutte le origini dati che connetti o inserisci in Data Cloud e funge da unica fonte di verità per tutti i livelli di consumo.

Come fare

1. In Data Cloud, nella scheda Livello semantico, fai clic su **Nuovo modello**.
2. Seleziona **Inizia con un nuovo modello**, quindi fai clic su **Avanti**.
3. Seleziona gli oggetti dati per il modello semantico.
4. Deseleziona gli eventuali campi che non desideri includere nel modello semantico.
5. Fai clic su **Avanti**, quindi immetti le informazioni sul modello.
6. Assegna al modello un nome descrittivo e un nome API e, se lo desideri, immetti una descrizione. Dopo la creazione del modello non potrai modificare il nome API.
7. Fai clic su **Crea**.
8. Dopo aver creato il modello, puoi aggiungere oggetti dati e modificare le definizioni.

Per ulteriori informazioni: [Creazione di un modello semantico in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_create.htm&type=5)

## Abilitare Preparazione per agente Analytics

**Perché:** operazione in genere facoltativa, ma obbligatoria per Concierge. Esegui questa attività per verificare la preparazione del tuo modello e contrassegnarlo come maturo e pronto per l’uso da parte dell’agente Analytics.

Come fare

1. In Data Cloud, nella scheda Livello semantico, seleziona il modello semantico pertinente facendo clic sul nome corrispondente.
2. Nel Generatore di modelli semantici fai clic sull’icona degli Appunti ![Icona degli Appunti.](/tableau/current/it-it/tableau-next/it-it/Img/TabNext_Analytics_Agent_Readiness.png). Viene visualizzata la schermata Preparazione per agente Analytics.
3. Leggi ciascuna voce della checklist. In base al tuo giudizio personale, seleziona la casella corrispondente a ciascuna voce per confermare che il modello semantico soddisfa i criteri consigliati.
4. Il pulsante Abilita si attiverà solo dopo che avrai selezionato tutte le caselle.
5. Il Generatore di modelli semantici visualizza un riquadro con l’informazione che un agente Analytics è autorizzato a rispondere alle domande in base al modello semantico.

Ulteriori informazioni: [Abilitazione della preparazione degli agenti Analytics](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)

## Il gioco è fatto!

Congratulazioni! Hai importato dati in Data Cloud, hai configurato un oggetto modello di dati e hai creato un modello semantico per aggiungere contesto aziendale ai tuoi dati.

_Passa a_ [Fase 7. Preparare Tableau Next](https://help.tableau.com/current/tableau-next/it-it/tableau_next_setup_guide_build.htm)

## Risorse

- [Connettere dati](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm) in Data Cloud
- Video: [Guida di avvio rapido di Data Cloud](https://salesforce.vidyard.com/watch/FgGjA1fmzSzQR2o1u1UTmA?_gl=1*1mvf48h*_gcl_aw*R0NMLjE3NTc1NDMwMzUuQ2owS0NRand3NFRHQmhDS0FSSXNBRkxYbmRURDRDMi1kTE1RNFNPVW1GcW1YWTRDTU8wckxZTmh1U2VzUmRGdGZOX1lsb25rSUZVUFI5WWFBanZrRUFMd193Y0I.*_gcl_au*MjAwMzA0MzIxMC4xNzU2OTQxMDY1*_ga*OTM4NzQ1ODI0LjE3NTY5NDEwNjQ.*_ga_H6M98GGB18*czE3NTc1NTMzOTAkbzEzJGcxJHQxNzU3NTUzMzkxJGo1OSRsMCRoMA..)
- Trailhead: [Configurazione di Data Cloud per amministratori di sistema](https://trailhead.salesforce.com/content/learn/modules/customer-360-audiences-for-admins)
- [Guida introduttiva a Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm)
- [Limiti e linee guida di Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm)
- Trailhead: [Configurazione della navigazione](https://trailhead.salesforce.com/content/learn/modules/starting_force_com/starting_tour)
- Foglio di lavoro: [Checklist e considerazioni su Data Cloud](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/Data_Cloud_Checklist.pdf) (pdf)

- [Data Cloud: connettori e integrazioni](https://help.salesforce.com/s/articleView?id=data.c360_a_sources_targets.htm) (elenco completo dei connettori, dei servizi per i connettori, delle integrazioni e dei dati aziendali disponibili in modo nativo)
- [Configurare e gestire Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm)