---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c9293935e8be0ea4053ef3fe938e0414a305eb7ef224a4f5a58cf6cb7fc993b0
title: Distribuzione autonoma di Tableau Server su Alibaba Cloud in un ambiente distribuito
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ts_alibaba_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ts_alibaba_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54bf4df144869756dbc9eda2a7832cad5412e2c75f549d6c861586108e275719
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Distribuzione autonoma di Tableau Server su Alibaba Cloud in un ambiente distribuito

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server-linux/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Puoi eseguire Tableau Server su due macchine virtuali (VM) in un ambiente distribuito, noto anche come cluster. Tuttavia, se desideri eseguire Tableau Server in un ambiente distribuito con disponibilità elevata (HA), devi avviare almeno tre istanze di Alibaba Cloud Elastic Compute Service (ECS) dello stesso tipo e capacità e configurarle come nodi aggiuntivi. Per farlo devi disporre di tre istanze ECS in ognuna delle quali deve essere installato Tableau Server. Un’istanza è configurata come nodo iniziale, mentre le altre due istanze sono configurate come nodi aggiuntivi.

Segui questa procedura per installare e distribuire Tableau Server su un cluster di tre istanze ECS in una configurazione a disponibilità e scalabilità elevata.

## Fase 1: crea un cloud privato virtuale (VPC) Alibaba

Devi disporre di un cloud privato virtuale (VPC) Alibaba personalizzato con una sottorete privata e una sottorete pubblica tra tre diverse aree. Per informazioni su come pianificare e creare una rete VPC personalizzata con sottoreti personalizzate, consulta [Plan and design a VPC](https://www.alibabacloud.com/help/doc-detail/54095.htm) (Pianificare e progettare una rete VPC) sul sito Web di Alibaba.

![Architettura multiarea con subnet pubbliche e private in ogni area.](/tableau/current/it-it/server-linux/it-it/Img/ts_alibaba_three_zone.png)

## Fase 2: distribuisci tre istanze ECS

Distribuisci tre istanze ECS dello stesso tipo e capacità nella sottorete privata e distribuisci i nodi tra le aree disponibili. Seleziona le istanze che soddisfano i [requisiti di sistema](https://help.tableau.com/current/server-linux/it-it/ts_alibaba_virtual_machine_selection.htm) per Tableau Server. Installa Tableau Server su ciascuna istanza di ECS e utilizza un nodo come server iniziale e gli altri due nodi come server aggiuntivi.

Per maggiori informazioni sull’installazione di Tableau Server in un ambiente Linux distribuito, consulta [Installazioni di Tableau Server distribuite e ad alta disponibilità](https://help.tableau.com/current/server-linux/it-it/distrib_ha.htm) e [Installare e configurare nodi aggiuntivi](https://help.tableau.com/current/server-linux/it-it/install_additional_nodes.htm).

![Schema di rete che illustra l’architettura di distribuzione per Tableau Server su Alibaba Cloud.](/tableau/current/it-it/server-linux/it-it/Img/ts_alibaba_three_zone_primary_worker.png)

## Fase 3: crea un servizio di bilanciamento del carico server di Alibaba per il cluster di Tableau Server

Leggi [Implement high availability by using Server Load Balancer](https://www.alibabacloud.com/help/doc-detail/59331.html) sul sito Web di Alibaba e segui la procedura per avviare un servizio di bilanciamento del carico nel tuo cloud privato virtuale di Alibaba (VPC).

1. Crea e avvia un servizio di bilanciamento del carico pubblico rivolto a Internet. Seguire la procedura indicata in [Implement high availability by using Server Load Balancer](https://www.alibabacloud.com/help/doc-detail/59331.htm) (Implementare la disponibilità elevata utilizzando un servizio di bilanciamento del carico server) sul sito Web di Alibaba.
2. Verifica che il gruppo di sicurezza ECS sia configurato per consentire l’accesso solo dalla porta 80 o 443 e solo a host o intervalli di host che accederanno a Tableau Server. Per ulteriori informazioni sui gruppi di sicurezza ECS, consulta [Cases for configuring ECS security groups](https://www.alibabacloud.com/help/doc-detail/65408.html) sul sito Web di Alibaba.
3. Specifica il percorso del ping come /.
4. Seleziona le istanze di Tableau Server e segui le istruzioni riportate in [Achieve cross-region load balancing through Global Traffic Manager](https://www.alibabacloud.com/help/doc-detail/85980.html) nel sito Web di Alibaba, in modo che il servizio possa bilanciare il traffico tra le istanze nelle diverse aree.
5. Aggiorna Tableau Server in modo che utilizzi il bilanciamento del carico. Per maggiori informazioni, consulta [Aggiungere un bilanciamento del carico](https://help.tableau.com/current/server-linux/it-it/distrib_lb.htm) nella Guida di Tableau Server.