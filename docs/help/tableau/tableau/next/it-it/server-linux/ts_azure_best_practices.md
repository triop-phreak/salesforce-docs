---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8b7108a375261dccd71cf6e04de09549f72f77e6b2358da6a50cd9162db9cdd
title: Best practice per installare Tableau Server su Microsoft Azure
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/ts_azure_best_practices.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/ts_azure_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 27543e751cb4aa29e6b93c0d864ac541eb484ccecd75588927f8b80169ab48b0
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Best practice per installare Tableau Server su Microsoft Azure

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server-linux/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Le seguenti procedure consigliate migliorano l’esperienza di installazione di Tableau Server nel cloud.

- Leggi la sezione [Pianificare la distribuzione](https://help.tableau.com/v0.0/server-linux/it-it/plan.htm) di Tableau Server.
- Leggi [Cosa ti serve per iniziare](https://help.tableau.com/v0.0/server-linux/it-it/ts_azure_prerequisites.htm).
- Consulta l’[Checklist per il miglioramento della sicurezza](https://help.tableau.com/v0.0/server-linux/it-it/security_harden.htm) di Tableau Server.
- Se non sei esperto di cloud, usa la [versione gratuita di Azure](https://azure.microsoft.com/it-it/free/) per acquisire familiarità con il cloud prima di distribuire Tableau Server su Microsoft Azure.
- Leggi e assicurati di aver compreso la [topologia di rete](https://docs.microsoft.com/it-it/azure/architecture/reference-architectures/hybrid-networking/) di Microsoft Azure e come crearla.

## Mantenere bassi i costi

Microsoft Azure offre servizi basati su cloud su base pay-as-you-go. I costi sono determinati dai servizi utilizzati e dalla quantità di tempo di utilizzo. Diverse combinazioni di tipi di istanza e di dimensioni hanno costi diversi. Per maggiori informazioni sui prezzi dei servizi, consulta [Prezzi di Azure](https://azure.microsoft.com/it-it/pricing/calculator/). Puoi stimare il costo mensile totale usando il [Calcolatore di prezzo di Microsoft Azure](https://azure.microsoft.com/it-it/pricing/calculator/). Puoi anche confrontare l’uso in sede rispetto al cloud utilizzando il [calcolatore del costo totale di proprietà di Microsoft Azure](https://azure.microsoft.com/it-it/pricing/tco/calculator/).

Per monitorare e controllare i costi di utilizzo in modo continuativo, puoi impostare avvisi di fatturazione in modo che Microsoft Azure ti avvisi se i costi mensili di Microsoft Azure superano la soglia che hai specificato. Per maggiori informazioni, consulta [Impostare avvisi di fatturazione o di credito per gli abbonamenti di Microsoft Azure](https://docs.microsoft.com/it-it/azure/billing/billing-getting-started) sul sito Web di Microsoft Azure.