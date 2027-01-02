---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ba888a86afbe35640fc661eafaeffaaae505613c904c0debfdf6c2f4aa23124
title: Requisiti distribuiti
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/distrib_requ.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/distrib_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b7275a34ff4c9a4e8196898a8648fe922a77ed7fd76f62f3f06647a18e1ed67
description: Review hardware, software, and networking requirements for a multi-node Tableau Server cluster.
---
[Passa al contenuto principale](#main-content)

# Requisiti distribuiti

Prima di iniziare a configurare un cluster di Tableau Server, verifica che soddisfi i requisiti seguenti.

## Hardware

Sebbene i computer utilizzati nel cluster debbano soddisfare i requisiti descritti in [Prima dell’installazione...](https://help.tableau.com/current/server-linux/it-it/requ.htm), non devono essere identici.

## Linee guida hardware per l’alta disponibilità

Ecco alcune linee guida per i sistemi usati per il [failover e l’alta disponibilità](https://help.tableau.com/current/server-linux/it-it/distrib_ha.htm):

- **Failover - tre computer**: per configurare un cluster che fornisca supporto per il failover per i processi di archivio file e di repository, sono necessari almeno tre computer o macchine virtuali di cui uno per il nodo iniziale di Tableau Server e due per i nodi aggiuntivi.
- **Più gateway - tre computer e un bilanciamento del carico**: l’aggiunta di più processi gateway all’installazione di Tableau Server e l’utilizzo di un bilanciamento del carico per distribuire automaticamente le richieste a tali gateway consentono di aumentare ulteriormente l’affidabilità di Tableau. Per configurare un cluster che fornisca supporto per il failover e più di un gateway, devi aggiungere un bilanciamento del carico davanti al cluster a tre nodi.
- **Supporto per il failover e di più gateway - tre computer e un bilanciamento del carico**: per configurare un cluster che fornisce quanto sopra indicato, oltre al supporto per più gateway, sono necessari almeno tre computer o macchine virtuali e un bilanciamento del carico davanti al cluster.
- **Alta disponibilità - tre computer e un bilanciamento del carico**: per configurare l’alta disponibilità, è necessario disporre delle risorse descritte in precedenza.
- **Computer iniziali**: se configuri l’alta disponibilità, il nodo iniziale di Tableau Server potrebbe eseguire alcuni processi di server o nessuno di essi. Di conseguenza, il computer che funge da nodo iniziale non necessita di un numero di core pari a quelli che eseguono i nodi aggiuntivi. Sarà tuttavia necessario disporre di spazio su disco adeguato per i backup, poiché il computer iniziale viene utilizzato durante i processi di backup e ripristino. Oltre alla quantità di spazio necessaria per il file di backup, è necessario uno spazio su disco temporaneo. Per i dettagli sui requisiti dello spazio su disco, consulta [Utilizzo dello spazio su disco per il backup e il ripristino](https://help.tableau.com/current/server-linux/it-it/db.htm#backupDiskSpace).

## Requisiti software per server multi-nodo

- Tutti i nodi di un’installazione multi-nodo devono essere in esecuzione con la stessa versione di Tableau Server.
- Tutti i nodi in un cluster multi-nodo devono avere lo stesso tipo di sistema operativo e la stessa versione principale di tale sistema operativo. Ad esempio, tutti i nodi RHEL 9.
    
    Non è possibile installare un’istanza multi-nodo di Tableau Server su una combinazione di nodi Linux e Windows.

## Percorso di installazione

Tieni presente i seguenti requisiti e limitazioni:

- I percorsi di installazione e della directory dei dati di Tableau Server devono essere gli stessi in tutti i nodi di un cluster.
- Puoi specificare un percorso di installazione non predefinito nelle distribuzioni di tipo RHEL, ma non puoi modificare il percorso su Ubuntu. Per maggiori informazioni, consulta [Directory di installazione](https://help.tableau.com/current/server-linux/it-it/requ.htm#InstallDir).
- Durante l’inizializzazione di Tableau, puoi specificare un percorso non predefinito per la directory dei dati. Per maggiori informazioni, consulta [Directory dati](https://help.tableau.com/current/server-linux/it-it/requ.htm#Data).

## Reti e porte

- **Porte**: come per qualsiasi sistema distribuito, i computer o le macchine virtuali che utilizzi devono essere in grado di comunicare tra loro. Per informazioni sulla gestione del mapping delle porte da parte di Tableau Services Manager, consulta [Porte di Tableau Services Manager](https://help.tableau.com/current/server-linux/it-it/ports.htm).
- **Latenza**: la latenza della rete tra i nodi del server può influire sulle prestazioni di Tableau Server. Tieni presenti i possibili problemi di latenza, soprattutto se si verificano problemi di prestazioni. Per ridurre la latenza della rete, puoi adottare misure come il posizionamento dei gateway e delle origini dati in prossimità di Tableau Server.
- **Indirizzi IP statici**: qualsiasi computer che esegue Tableau Server, sia che si tratti di un’installazione su server singolo o come parte di un cluster, deve disporre di un indirizzo IP statico.
- **Individuabile**: ogni nodo del cluster deve essere individuabile da altri computer del nodo utilizzando DNS o un file host locale.
- **Fuso orario e ora**: ogni nodo del cluster deve trovarsi nello stesso fuso orario, con gli orologi di sistema sincronizzati. Ciò può verificarsi automaticamente. Se, ad esempio, i nodi sono tutti inclusi nel dominio Active Directory, in genere il controller di dominio gestisce tale operazione. Se non sei certo che il cluster soddisfi questo requisito, rivolgiti agli esperti IT interni.

## Procedure consigliate

Ecco alcuni aspetti da tenere presenti prima di iniziare a installare e configurare:

- **Indirizzi IP o i nomi dei computer**: come indicato in precedenza, ogni computer nel cluster deve utilizzare un indirizzo IP statico.
- **Backup**: prima di apportare modifiche significative al sistema, la creazione di un backup rientra tra le procedure consigliate. Per conoscere la procedura, consulta [Eseguire il backup dei dati di Tableau Server](https://help.tableau.com/current/server-linux/it-it/db_backup.htm).

## SSL

Se prevedi di configurare SSL per un cluster di Tableau Server ad alta disponibilità con più gateway e un bilanciamento del carico ([maggiori informazioni](https://help.tableau.com/current/server-linux/it-it/distrib_ha.htm)), verifica che il certificato SSL utilizzato sia stato rilasciato per il nome host del bilanciamento del carico. Per altri dettagli, consulta [Configurare SSL per il traffico HTTP esterno da e verso Tableau Server](https://help.tableau.com/current/server-linux/it-it/ssl_config.htm).