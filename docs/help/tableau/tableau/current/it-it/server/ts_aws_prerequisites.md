---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7b25aec2ade2f98072c08227aba4ae214a77a38b6df58be0edbaf46c14207bf
title: Cosa ti serve per iniziare
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/ts_aws_prerequisites.md
canonical_url: https://help.tableau.com/current/server/it-it/ts_aws_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b9e3fc213c4915d5c5969b42f791f2d665cb94875e223c937e33b91d9d04a3a7
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Cosa ti serve per iniziare

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Per distribuire Tableau Server su AWS, devi disporre di quanto segue:

- Un account AWS.
- Una coppia di chiavi Amazon EC2.
    
    Per maggiori informazioni, consulta [Coppie di chiavi di Amazon EC2 e istanze di Windows](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-key-pairs.html) nella _Guida per l’utente di Amazon EC2 per le istanze Windows_ sul sito Web di AWS.
- Una licenza di Tableau Server.
    
    - Per una distribuzione Tableau Server indipendente, è necessario [contattare il reparto vendite](https://www.tableau.com/it-it/about/contact#contact_sales) per ottenere un codice prodotto.
    - Per una distribuzione basata su cluster, devi disporre di una licenza basata sugli utenti (che copre tutti gli utenti autorizzati di Tableau Server), di una licenza basata su core (con un minimo di 16 core), o di una licenza in abbonamento per Tableau Server. Per ottenere un codice prodotto, contatta [il reparto vendite](https://www.tableau.com/it-it/about/contact#contact_sales).
    
    Per maggiori informazioni sulle opzioni di licenza di Tableau Server, consulta [Panoramica delle licenze](https://help.tableau.com/current/server/it-it/license_server_overview.htm).
- (Facoltativo) Un dominio gestito da Amazon Route 53.
- (Facoltativo) Un certificato SSL gestito da Gestore di certificati AWS nell’area in cui distribuisci Tableau Server.
- Archiviazione in un’istanza di Amazon EC2 (consigliato un volume SSD generico (gp2)).
- (Facoltativo) Un indirizzo IP Elastic se non utilizzi ELB o Amazon Route53.