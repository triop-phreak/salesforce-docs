---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a895444afbf2d2993e8f024eef28769b4c6645dec700072cddd0cfe75a8783b
title: Distribuzione autonoma di Tableau Server su Microsoft Azure in un ambiente distribuito
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ts_azure_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ts_azure_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c83ca6741e833a101bfce5c0c1eeb9d6985efcec2b2a11a5ba91252076e237f
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Distribuzione autonoma di Tableau Server su Microsoft Azure in un ambiente distribuito

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server-linux/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Puoi eseguire Tableau Server su due macchine virtuali (VM) in un ambiente distribuito, noto anche come cluster. Tuttavia, se desideri eseguire Tableau Server in un ambiente distribuito con disponibilità elevata (HA), devi avviare almeno tre macchine virtuali (VM) Microsoft Azure dello stesso tipo e capacità e configurarle come nodi "worker". Per farlo devi disporre di tre macchine virtuali Microsoft Azure e in ogni istanza deve essere installato Tableau Server. Un’istanza è configurata come nodo principale, mentre le altre due istanze sono configurate come nodi aggiuntivi.

Segui questa procedura per installare e distribuire Tableau Server su un cluster di tre macchine virtuali Microsoft Azure in una configurazione a disponibilità e scalabilità elevata.

## 1: Crea una rete virtuale di Azure (VNet)

Devi disporre di una rete virtuale di Azure (VNet) con una sottorete privata che coinvolga tre aree di disponibilità. Per informazioni su come pianificare e creare una VNet con sottoreti pubbliche e private, consulta [Rete virtuale di Azure](https://docs.microsoft.com/it-it/azure/virtual-network/virtual-network-vnet-plan-design-arm), [Pianificare e creare reti virtuali di Azure](https://docs.microsoft.com/it-it/azure/virtual-network/virtual-networks-create-vnet-arm-pportal) e [Creare una rete virtuale con più sottoreti](https://docs.microsoft.com/it-it/azure/virtual-network/virtual-networks-overview) nel sito Web di Microsoft Azure.

## (Facoltativo) 2: Crea un servizio Azure Active Directory per la VNet

Segui i passaggi riportati in [Abilitare Azure Active Directory Domain Services tramite il portale di Azure](https://docs.microsoft.com/it-it/azure/active-directory-domain-services/active-directory-ds-getting-started) nel sito Web di Microsoft Azure, per creare una directory Samba completamente gestita in Microsoft Azure. Quando crei una directory con Microsoft Active Directory, il servizio Azure Active Directory crea due server di directory e server DNS. I server di directory vengono creati in sottoreti diverse della rete virtuale per la ridondanza, in modo che la directory rimanga accessibile anche se si verifica un errore.

Utilizza la sottorete privata all’interno della VNet Azure per creare la Microsoft Active Directory, in modo da poter eseguire Tableau Server nelle aree di disponibilità.

**Nota:** se vuoi utilizzare SSL con la distribuzione, utilizza Microsoft Azure Application Gateway anziché Microsoft Azure Load Balancer.

![Schema di una distribuzione multiarea per Tableau Server in Microsoft Azure.](/tableau/current/it-it/server-linux/it-it/Img/ts_azure_three_zone_primary_worker.png)

## 3: Distribuisci tre macchine virtuali di Azure

Distribuisci tre macchine virtuali di Microsoft Azure in tre [aree di disponibilità](https://docs.microsoft.com/it-it/azure/availability-zones/az-overview#regions-that-support-availability-zones). Assicurati di selezionare un’area che supporti le aree di disponibilità. Seleziona una macchina virtuale che soddisfi i [requisiti di sistema](https://help.tableau.com/current/server-linux/it-it/ts_azure_virtual_machine_selection.htm) per Tableau Server. Usa un nodo come server iniziale e due nuovi nodi come server aggiuntivi. Tutte le istanze devono essere dello stesso tipo e capacità.

Dopo avere avviato le macchine virtuali di Microsoft Azure, collegati alle VM da una delle istanze di RDGW (Remote Desktop Gateway) usando le credenziali che hai decrittografato per l’account di amministrazione locale.

## 4: Installare e configurare Tableau Server

Installa Tableau Server nelle macchine virtuali Microsoft Azure avviate nel fase [Distribuzione autonoma di Tableau Server su Microsoft Azure in un ambiente distribuito](#Step3) e configura le istanze come server iniziale e il resto come server aggiuntivi. Per maggiori informazioni sull’installazione e la configurazione di Tableau Server in un server iniziale e in server aggiuntivi, consulta [Installare e configurare nodi aggiuntivi](https://help.tableau.com/current/server-linux/it-it/install_additional_nodes.htm).

Utilizza un host bastion per gestire l’accesso alle macchine virtuali all’interno della rete virtuale. Per maggiori informazioni, consulta [Pianificare un ambiente bastion](https://docs.microsoft.com/it-it/microsoft-identity-manager/pam/planning-bastion-environment) sul sito Web di Microsoft Azure.

## 5: Crea un servizio Azure Load Balancer per il cluster di Tableau Server

Leggi la [Informazioni su Azure Load Balancer](https://docs.microsoft.com/it-it/azure/active-directory-domain-services/active-directory-ds-getting-started) nel sito Web Microsoft Azure e segui i passaggi per avviare un servizio di bilanciamento del carico all’interno della rete virtuale Azure (VNet).

1. Crea e avvia un bilanciamento del carico lato Internet o un bilanciamento del carico accessibile internamente:
    
    - Per avviare un servizio di bilanciamento del carico pubblico, con connessione a Internet, segui la procedura riportata in [Bilanciare il carico delle macchine virtuali tra zone di disponibilità con un servizio Load Balancer Standard tramite il portale di Azure](https://docs.microsoft.com/it-it/azure/load-balancer/tutorial-load-balancer-standard-public-zone-redundant-portal) sul sito Web di Microsoft Azure e selezionare le due sottoreti pubbliche. Assicurati di configurare il servizio di bilanciamento del carico con SSL, come spiegato in [Configurare un gateway applicazione con la terminazione SSL tramite il portale di Azure](https://docs.microsoft.com/it-it/azure/application-gateway/application-gateway-ssl-portal) nel sito Web di Microsoft Azure.
    - Per avviare un servizio di bilanciamento del carico accessibile internamente, segui la procedura riportata in [Creare un servizio di bilanciamento interno del carico nel portale di Azure](https://docs.microsoft.com/it-it/azure/load-balancer/load-balancer-get-started-ilb-arm-portal) sul sito Web di Microsoft Azure e seleziona le due sottoreti private.
2. Verifica che il gruppo di sicurezza sia configurato per consentire l’accesso solo dalla porta 80 o 443 e solo a host o intervalli di host che devono accedere a Tableau Server.
3. Specifica il percorso del ping come /.
4. Seleziona le istanze di Tableau Server e verifica che **Attiva bilanciamento del carico tra più aree** sia selezionato in modo che il servizio di bilanciamento del carico possa bilanciare il traffico tra le istanze in diverse aree di disponibilità.
5. Aggiorna Tableau Server in modo che utilizzi il bilanciamento del carico. Per maggiori informazioni, consulta [Aggiungere un bilanciamento del carico](https://help.tableau.com/current/server-linux/it-it/distrib_lb.htm) nella Guida di Tableau Server.