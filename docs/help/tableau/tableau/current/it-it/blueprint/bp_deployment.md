---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91792919210c91d3c26d56722107f76599e373de409a3bf0e5d68c1e8bc1567c
title: Distribuzione di Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/blueprint/bp_deployment.md
canonical_url: https://help.tableau.com/current/blueprint/it-it/bp_deployment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1291c46e7e576aa32a7df2c89fd160b43500ba91d8f74c16261d533b50d32283
description: Blueprint overview of planning a Tableau deployment to solve business problems at any scale.
---
[Passa al contenuto principale](#main-content)

# Distribuzione di Tableau

> [!TIP]
> 
> Questo contenuto fa parte di Tableau Blueprint, un framework di valutazione della maturità che ti consente di approfondire e migliorare l’utilizzo dei dati nella tua organizzazione per aumentarne un impatto. Per iniziare il tuo percorso, esegui la [valutazione](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment) (in inglese).

È il momento ideale per dare priorità ai dati e all’analisi. La tua azienda, indipendentemente dalle dimensioni, sta acquisendo dei dati e molto probabilmente ne analizza solo una parte per risolvere i problemi aziendali, ottenere vantaggi a livello competitivo e favorire la trasformazione interna. Con l’espansione dirompente dei dati aziendali, delle tecnologie dei database e della richiesta di competenze nel campo dell’analisi, le organizzazioni più efficaci in ambito IT si stanno concentrando sulle modalità per agevolare l’operatività self-service, distribuendo e gestendo Tableau Server su larga scala, ma anche organizzando, armonizzando e unificando diversi tipi di origini dati per consentire a business user e utenti esperti di creare e consumare contenuti.

Tableau assegna la priorità alla flessibilità, per adattarsi alla tua architettura aziendale, anziché imporla. Tableau Server e Tableau Cloud valorizzano i tuoi investimenti attuali in soluzioni tecnologiche e si integrano nella tua infrastruttura IT per mettere a disposizione dei tuoi utenti una piattaforma di analisi moderna self-service. Con le opzioni locale, nel cloud e in hosting, c’è una versione di Tableau perfetta per le tue esigenze. Ecco di seguito un confronto tra i tre tipi:

<table style="width: 100%;"><colgroup><col><col><col></colgroup><thead><tr><td>Tipo</td><td>Vantaggi</td><td>Svantaggi</td></tr></thead><tbody><tr><td>Tableau Server - Locale</td><td><p>Pieno controllo sull’hardware e sul software</p><p>Infrastruttura e dati rimangono dietro il firewall</p></td><td><p>Necessità di amministratori dedicati per gestire l’hardware e il software</p><p>Necessità di infrastruttura aggiuntiva per l’accesso fuori dalla rete (mobile, esterno)</p></td></tr><tr><td>Tableau Server - Cloud pubblico (IaaS)</td><td><p>Pieno controllo sul software e sull’hardware gestito</p><p>L’infrastruttura si trova nello stesso posto dei dati (per la migrazione sul cloud)</p><p>Flessibilità di potenziare o alleggerire l’hardware in base alle necessità</p></td><td><p>Necessità di amministratori dedicati per gestire il software</p><p>Necessità di infrastruttura aggiuntiva per l’accesso fuori dalla rete (mobile, esterno)</p></td></tr><tr><td>Tableau Cloud (SaaS)</td><td><p>Soluzione completamente in hosting (hardware, upgrade software)</p><p>Veloce da distribuire</p><p>Facile accesso per il pubblico esterno</p></td><td><p>Un singolo sito in ambiente multi-tenant</p><p>I cubi non sono supportati</p><p>Nessun accesso per gli account guest</p></td></tr></tbody></table>

Nella fase di scoperta, il personale IT ha completato il [Sondaggio sull’architettura aziendale di Tableau](https://help.tableau.com/current/blueprint/it-it/bp_enterprise_architecture.htm) per il tipo di distribuzione corrispondente e ha acquisito i dati del [Sondaggio sui dati e sull’analisi di Tableau](https://help.tableau.com/current/blueprint/it-it/bp_data_analytics_survey.htm) dai diversi reparti e team dell’organizzazione. Il Sondaggio sull’architettura aziendale ti aiuta a individuare gli standard e i processi aziendali per la tecnologia e le piattaforme che integrerai in Tableau.

In base ai ruoli e alle responsabilità dell’organizzazione, Tableau Server deve essere installato da un amministratore di sistema e dall’amministratore di Tableau Server designato in coordinamento con i ruoli IT opportuni. Per Tableau Cloud eseguirai l’integrazione con la tecnologia esistente e configurerai le impostazioni del sito. Il Sondaggio sui dati e sull’analisi, completato dai team aziendali, individua (e assegna loro le priorità) i casi d’uso relativi ai dati, le dimensione del pubblico di destinazione e gli utenti. Le informazioni acquisite grazie ai due sondaggi ti aiuteranno a pianificare la strategia di distribuzione, comprese le operazioni di dimensionamento, installazione e configurazione per Tableau Server o di integrazione e configurazione per Tableau Cloud. Oltre all’installazione di Tableau Server o alla configurazione di Tableau Cloud gli amministratori dovranno anche pianificare l’installazione del software client di Tableau Prep Builder, Tableau Desktop, Tableau Mobile e Tableau Bridge per Tableau Cloud, in base alle esigenze.

Questo documento tratta le procedure consigliate per l’integrazione dei sistemi e la distribuzione. Ti aiuterà a predisporre la strategia di distribuzione. Prima dell’installazione di Tableau Server, consulta le sezioni Pianificare la distribuzione ([Windows](https://help.tableau.com/current/server/it-it/plan.htm) | [Linux](https://help.tableau.com/current/server-linux/it-it/plan.htm)) e Configurazioni di base consigliate ([Windows](https://help.tableau.com/current/server/it-it/server_baseline_config.htm) | [Linux](https://help.tableau.com/current/server-linux/it-it/server_baseline_config.htm)). Per la documentazione completa, consulta la sezione Introduzione a Tableau Server ([Windows](https://help.tableau.com/current/server/it-it/get_started_server.htm) | [Linux](https://help.tableau.com/current/server-linux/it-it/get_started_server.htm)). Gli amministratori IT di grandi organizzazioni possono consultare anche la [Guida alla distribuzione di Tableau Server per le organizzazioni di grandi dimensioni](https://help.tableau.com/current/guides/enterprise-deployment/it-it/edg_intro.htm), che offre indicazioni prescrittive per la distribuzione nell’ambito di scenari aziendali, nel contesto di un’architettura di riferimento. L’architettura di riferimento rispecchia le distribuzioni aziendali standard di settore. Abbiamo testato l’architettura di riferimento per verificare la conformità ai benchmark di sicurezza, scalabilità e prestazioni, a loro volta conformi alle procedure consigliate standard di settore.

Per la configurazione e l’amministrazione del sito di Tableau Cloud, visita la sezione dedicata all’[amministrazione di un sito](https://help.tableau.com/current/online/it-it/to_site_startup.htm).

## Altri articoli in questa sezione