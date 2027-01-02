---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 49c0b3b2edb024277013b2a1f837a7c334a7c95672856fec44aa55c4e7c29770
title: Cosa ti serve per iniziare
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/ts_aws_prerequisites.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/ts_aws_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3dbd9719ba45f6f2b0299cb28aff1d88a5cd843d350ad2ab2f2010870555a41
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
    
    Per maggiori informazioni sulle opzioni di licenza di Tableau Server, consulta [Panoramica delle licenze](https://help.tableau.com/v0.0/server/it-it/license_server_overview.htm).
- (Facoltativo) Un dominio gestito da Amazon Route 53.
- (Facoltativo) Un certificato SSL gestito da Gestore di certificati AWS nell’area in cui distribuisci Tableau Server.
- Archiviazione in un’istanza di Amazon EC2 (consigliato un volume SSD generico (gp2)).
- (Facoltativo) Un indirizzo IP Elastic se non utilizzi ELB o Amazon Route53.