---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a93229e4a4865f7ca8af9624bc712f3b5a410980ec3e338b59a6e21d9ef705c5
title: Distribuzione autonoma di Tableau Server su Google Cloud Platform in un ambiente distribuito
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ts_gcp_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ts_gcp_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7bb5a95d2eca65437a8c64206e6427d0b97439a12d3fd254fba7a6c2910cad07
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Distribuzione autonoma di Tableau Server su Google Cloud Platform in un ambiente distribuito

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server-linux/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Puoi eseguire Tableau Server su due macchine virtuali (VM) in un ambiente distribuito, noto anche come cluster. Tuttavia, se desideri eseguire Tableau Server in un ambiente distribuito con disponibilità elevata, devi avviare almeno tre macchine virtuali Google Compute Engine (GCE) dello stesso tipo e capacità e configurarle come nodi aggiuntivi. Per farlo devi disporre di tre macchine virtuali Google Compute Engine e in ogni istanza deve essere installato Tableau Server. Un’istanza è configurata come nodo iniziale, mentre le altre due istanze sono configurate come nodi aggiuntivi.

Segui questa procedura per installare e distribuire Tableau Server su un cluster di tre macchine virtuali Google Compute Engine in una configurazione a disponibilità e scalabilità elevata.

## 1: Crea un cloud privato virtuale (VPC) per Google Cloud Platform

Devi disporre di un cloud privato virtuale (VPC) personalizzato per Google Cloud Platform con una sottorete privata e una sottorete pubblica tra tre diverse aree. Per informazioni su come pianificare e creare una rete VPC personalizzata con sottoreti personalizzate, consulta [Utilizzare le reti VPC](https://cloud.google.com/vpc/docs/using-vpc) sul sito Web Google.

![Diagramma di tre aree di disponibilità.](/tableau/current/it-it/server-linux/it-it/Img/ts_gcp_three_zone.png)

## Fase 1: creare un progetto conforme a HIPAA di Google Cloud Platform

Facendo riferimento all’esercitazione [Setting up a HIPAA-aligned Google Cloud project](https://cloud.google.com/solutions/setting-up-a-hipaa-aligned-project) e basandosi su Cloud Healthcare Data Protection Toolkit, questa architettura consente di creare in pochi passaggi un’infrastruttura basata su Google Cloud gestendo la configurazione come codice. Il diagramma seguente illustra in che modo l’architettura consente di soddisfare le procedure consigliate per la sicurezza e la conformità utilizzando blocchi predefiniti riutilizzabili: uno script di configurazione di Google Cloud Cloud Deployment Manager e modelli di configurazione con parametri.

![Diagramma di tre aree di disponibilità.](/tableau/current/it-it/server-linux/it-it/Img/ts_gcp_three_zone.png)

## 2: Distribuisci tre macchine virtuali Google Compute Engine

Distribuisci tre macchine virtuali Google Compute Engine dello stesso tipo e capacità nella sottorete privata, con ogni macchina virtuale nell’area corretta. Seleziona le macchine virtuali che soddisfano i [requisiti di sistema](https://help.tableau.com/current/server-linux/it-it/ts_gcp_virtual_machine_selection.htm) per Tableau Server. Installa Tableau Server su ciascuna macchina virtuale Google Compute Engine e usa un nodo come server iniziale e i due altri nodi come server aggiuntivi.

Per maggiori informazioni sull’installazione di Tableau Server in un ambiente Linux distribuito, consulta [Installazioni di Tableau Server distribuite e ad alta disponibilità](https://help.tableau.com/current/server-linux/it-it/distrib_ha.htm) e [Installare e configurare nodi aggiuntivi](https://help.tableau.com/current/server-linux/it-it/install_additional_nodes.htm).

![Schema dell’architettura con tre aree principali.](/tableau/current/it-it/server-linux/it-it/Img/ts_gcp_three_zone_primary_worker.png)

## 3: Crea un servizio di bilanciamento del carico di Google Cloud Platform per il cluster di Tableau Server

Leggi [Setting up a load balancer](https://cloud.google.com/iap/docs/load-balancer-howto) (Impostare un servizio di bilanciamento del carico) sul sito Web di Google e segui la procedura per avviare un bilanciamento del carico nel tuo cloud privato virtuale Google Cloud Platform.

1. Crea e avvia un bilanciamento del carico lato Internet o un bilanciamento del carico accessibile internamente:
    
    - Per avviare un servizio di bilanciamento del carico pubblico, con connessione a Internet, segui la procedura riportata in [Setting Up HTTP(S) Load Balancing](https://cloud.google.com/compute/docs/load-balancing/http/) sul sito Web di Google e seleziona le due subnet pubbliche. Assicurati di configurare il servizio di bilanciamento del carico con SSL, come spiegato in [SSL Certificates](https://cloud.google.com/compute/docs/load-balancing/http/ssl-certificates) (Certificati SSL) nel sito Web di Google.
    - Per avviare un servizio di bilanciamento del carico accessibile internamente, segui la procedura riportata in [Setting Up Internal Load Balancing](https://cloud.google.com/compute/docs/load-balancing/internal/) nel sito Web di Google e seleziona le due sottoreti private.
2. Verifica che le regole firewall della rete VPC siano configurate per consentire l’accesso solo dalla porta 80 o 443 e solo a host o intervalli di host che devono accedere a Tableau Server. Per maggiori informazioni sulle regole firewall, consulta [Firewall Rules Overview](https://cloud.google.com/vpc/docs/firewalls) nel sito Web di Google.
3. Specifica il percorso del ping come /.
4. Seleziona le istanze di Tableau Server e segui le istruzioni riportate in [Creating Cross-Region Load Balancing](https://cloud.google.com/compute/docs/load-balancing/http/cross-region-example) nel sito Web di Google in modo che il servizio possa bilanciare il traffico tra le istanze nelle diverse aree.
5. Aggiorna Tableau Server in modo che utilizzi il bilanciamento del carico. Per maggiori informazioni, consulta [Aggiungere un bilanciamento del carico](https://help.tableau.com/current/server-linux/it-it/distrib_lb.htm) nella Guida di Tableau Server.