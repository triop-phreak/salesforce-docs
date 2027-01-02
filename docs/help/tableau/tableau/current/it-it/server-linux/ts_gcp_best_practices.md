---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2f58e8549fddc45eda65d773ef11b65ae5b9511f492d8b6b76dde8938151d8c
title: Best practice per installare Tableau Server su Google Cloud Platform
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ts_gcp_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ts_gcp_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bf9b1cbbf19cc76d62601660a1634799f62ae3f82fd53376108dfbd01876daa5
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Best practice per installare Tableau Server su Google Cloud Platform

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server-linux/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Le seguenti procedure consigliate migliorano l’esperienza di installazione di Tableau Server nel cloud.

- Leggi la sezione [Pianificare la distribuzione](https://help.tableau.com/current/server-linux/it-it/plan.htm) di Tableau Server.
- Leggi le indicazioni per Tableau Server su [Prerequisiti per Google Cloud Platform](https://help.tableau.com/current/server-linux/it-it/ts_gcp_prerequisites.htm).
- Consulta l’[Checklist per il miglioramento della sicurezza](https://help.tableau.com/current/server-linux/it-it/security_harden.htm) di Tableau Server.
- Se non sei esperto di cloud, usa la [versione gratuita di Google Cloud Platform](https://cloud.google.com/free/) per acquisire familiarità con il cloud prima di distribuire Tableau Server su Google Cloud Platform.
- Leggi le [procedure consigliate per le organizzazioni aziendali](https://cloud.google.com/docs/enterprise/best-practices-for-enterprise-organizations) di Google Cloud Platform.
- Leggi e assicurati di aver compreso la [topologia di rete](https://cloud.google.com/vpc/docs/vpc) di Google Cloud Platform e come crearla.

## Mantenere bassi i costi

Google Cloud Platform offre servizi basati su cloud su base pay-as-you-go. I costi sono determinati dai servizi utilizzati e dalla quantità di tempo di utilizzo. Diverse combinazioni di tipi di istanza e di dimensioni hanno costi diversi. Per maggiori informazioni sui prezzi dei servizi, consulta [Prezzi di Google Cloud Platform](https://cloud.google.com/pricing/). Puoi stimare il costo mensile totale usando il [Calcolatore di prezzo di Google Cloud Platform](https://cloud.google.com/products/calculator/). Puoi anche confrontare l’uso in sede rispetto al cloud utilizzando il [calcolatore del costo totale di proprietà di Google Cloud Platform](https://cloud.google.com/pricing?authuser=0&hl=fi#calculators).

Per monitorare e controllare i costi di utilizzo in modo continuativo, puoi impostare allarmi di fatturazione in modo che Google Cloud Platform ti avvisi se i costi mensili di Google Cloud Platform superano la soglia che hai specificato. Per maggiori informazioni, consulta [Impostare budget e avvisi](https://support.google.com/cloud/answer/6293540?visit_id=0-636416330629139015-862362861&rd=1) sul sito Web di Google.