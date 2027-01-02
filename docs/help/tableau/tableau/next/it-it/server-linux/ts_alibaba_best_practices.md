---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc41b2abfbc77833d6cb9e8a47275593dbe86881c5f3b41483f560b7fa1bb04e
title: Procedure consigliate per installare Tableau Server su Alibaba Cloud
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/ts_alibaba_best_practices.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/ts_alibaba_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cca0af79338b52b6825c6928cf9830f94a0c62a610398d82920828134e34c32d
description: This feature is retired.
---
[Passa al contenuto principale](#main-content)

# Procedure consigliate per installare Tableau Server su Alibaba Cloud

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
- Leggi le indicazioni per Tableau Server su [Prerequisiti per Alibaba Cloud](https://help.tableau.com/v0.0/server-linux/it-it/ts_alibaba_prerequisites.htm).
- Consulta l’[Checklist per il miglioramento della sicurezza](https://help.tableau.com/v0.0/server-linux/it-it/security_harden.htm) di Tableau Server.
- Se non sei esperto di cloud, usa la [versione di prova gratuita di Alibaba Cloud](https://www.alibabacloud.com/campaign/free-trial) per acquisire familiarità prima di distribuire Tableau Server su Alibaba Cloud.
- Leggi e assicurati di aver compreso la [topologia di rete](https://www.alibabacloud.com/help/doc-detail/34217.htm) di Alibaba Cloud e come crearla.

## Mantenere bassi i costi

Alibaba Cloud offre servizi basati su cloud su base pay-as-you-go. I costi sono determinati dai servizi utilizzati e dalla quantità di tempo di utilizzo. Diverse combinazioni di tipi di istanza e di dimensioni hanno costi diversi. Per ulteriori informazioni sui prezzi dei servizi, consulta [Prezzi di Alibaba Cloud](https://www.alibabacloud.com/pricing). Puoi stimare il costo mensile totale usando il [Calcolatore di prezzo di Alibaba Cloud](https://www.alibabacloud.com/pricing-calculator#/).

Per monitorare e controllare i costi di utilizzo in modo continuativo, puoi impostare un avviso di fatturazione per ricevere un’e-mail se i costi mensili di Alibaba Cloud superano la soglia di spesa specificata:

1. Nella console di Alibaba Cloud, fai clic su Billing Management.
2. Nella pagina Account Overview, accanto a Monthly Spending Alert, fai clic su Setting.
3. Nella finestra di dialogo Monthly Spending Alert, attiva gli avvisi di spesa mensile, immetti la soglia di spesa e imposta il destinatario dell’e-mail da informare quando la spesa raggiunge la soglia impostata.
4. Fai clic su Save.

Per maggiori informazioni su come tenere traccia delle tue spese, vedi [How to see the instance spending](https://www.alibabacloud.com/help/doc-detail/106929.htm) sul sito Web Alibaba.