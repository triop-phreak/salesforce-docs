---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1bc0be3dc5ee583eace649b88c0daf40a1a9cd750f7a7be27f34c9a933817d22
title: Procedure consigliate per installare Tableau Server su Amazon Web Services
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ts_aws_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ts_aws_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e49c2e1c022f405478b391384a05e8578d967d2d1999797454b81ea52b204075
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Procedure consigliate per installare Tableau Server su Amazon Web Services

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
- Leggi [Cosa ti serve per iniziare](https://help.tableau.com/current/server-linux/it-it/ts_aws_prerequisites.htm).
- Consulta l’[Checklist per il miglioramento della sicurezza](https://help.tableau.com/current/server-linux/it-it/security_harden.htm) di Tableau Server.
- Se non sei esperto di cloud, usa la [versione gratuita di AWS](https://aws.amazon.com/free/) per acquisire familiarità con il cloud prima di distribuire il Tableau Server su AWS.
- Leggi e assicurati di aver compreso la [topologia di rete in AWS](http://docs.aws.amazon.com/gettingstarted/latest/awsgsg-intro/gsg-aws-compute-network.html) e come crearla.
- Utilizza un’[interfaccia di rete elastica Amazon](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ElasticNetworkInterfaces.html) per fornire un indirizzo MAC statico per la tua istanza di Amazon EC2.

## Mantenere bassi i costi

AWS offre servizi basati su cloud su base pay-as-you-go. I costi sono determinati dai servizi utilizzati e dalla quantità di tempo di utilizzo. Diverse combinazioni di tipi di istanza e di dimensioni hanno costi diversi. Per maggiori informazioni sui prezzi dei servizi, consulta [Prezzi di AWS](https://aws.amazon.com/pricing/) sul sito Web di AWS. Puoi stimare il costo mensile totale usando il [Calcolatore semplice del costo mensile di AWS](http://calculator.s3.amazonaws.com/index.html) sul sito Web di AWS. Puoi anche confrontare l’uso in sede rispetto al cloud utilizzando i [Calcolatori del costo totale di proprietà](https://aws.amazon.com/tco-calculator/) sul sito Web di AWS.

Per monitorare e controllare i costi di utilizzo in modo regolare, puoi utilizzare Amazon CloudWatch per ricevere notifiche se i costi mensili di AWS raggiungono la soglia di spesa predefinita. Per maggiori informazioni, consulta [Monitorare i costi stimati con CloudWatch](http://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/gs_monitor_estimated_charges_with_cloudwatch.html) nella _Guida per l’utente di Amazon CloudWatch_.