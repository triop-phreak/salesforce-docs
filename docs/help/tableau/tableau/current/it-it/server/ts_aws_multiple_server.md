---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd0671682f065451c88e52ad6a578fa6403d69d158b70249d3dcec6ff49f1f2c
title: Distribuire autonomamente Tableau Server su AWS in un ambiente distribuito
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/ts_aws_multiple_server.md
canonical_url: https://help.tableau.com/current/server/it-it/ts_aws_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 787c3c18474539d33578db206b5dbee11d29852734e507536dc11bfbcbdbad89
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Distribuire autonomamente Tableau Server su AWS in un ambiente distribuito

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Puoi eseguire Tableau Server su due macchine virtuali (VM) in un ambiente distribuito, noto anche come cluster. Tuttavia, se desideri eseguire Tableau Server in un ambiente distribuito con disponibilità elevata, devi avviare tre o più istanze di Amazon EC2 dello stesso tipo e capacità al tuo cloud virtuale privato Amazon e configurarle come nodi aggiuntivi.

Nello scenario seguente si presuppone che esistano tre istanze di Amazon EC2 con Tableau Server installato in ogni istanza. Un’istanza è configurata come nodo iniziale, mentre le altre due istanze sono configurate come nodi aggiuntivi.

Nei passaggi seguenti viene spiegato come installare e distribuire Tableau Server in un cluster di tre istanze Amazon EC2 in una configurazione a disponibilità elevata e scalabile.

## 1: Creare un cloud privato virtuale (VPC)

Per la seguente procedura devi disporre di un cloud privato virtuale Amazon con almeno sei sottoreti (tre pubbliche e tre private) in aree di disponibilità diverse, come illustrato di seguito. Assicurati di utilizzare indirizzi IP statici per configurare gli indirizzi IP. Per informazioni su come creare un cloud privato virtuale con sottoreti pubbliche e private, consulta [Scenario 2: Cloud privato virtuale con sottoreti pubbliche e private](http://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_Scenario2.html) nella _Guida dell’utente di Amazon VPC_ nel sito Web di AWS.

![Schema di un cloud privato virtuale con tre aree di disponibilità.](/tableau/current/it-it/server/it-it/Img/ts_aws_three_az.png)

Avvia un’istanza di EC2 in ognuna delle tre sottoreti del tuo VPC da usare come gateway desktop remoti.

Per maggiori informazioni su come avviare e connetterti a un’istanza di Windows, consulta [Come iniziare a utilizzare le istanze Windows per Amazon EC2](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/EC2Win_GetStarted.html) nella _Guida per l’utente di Amazon EC2 per le istanze Windows_ sul sito Web di AWS.

## (Facoltativo) 2: Creare un servizio di directory AWS per il VPC

Segui la procedura descritta nella sezione [Creare una semplice directory AD](https://docs.aws.amazon.com/directoryservice/latest/admin-guide/how_to_create_simple_ad.html) nella _Guida per l’amministrazione del servizio di directory AWS_ nel sito Web di AWS per creare una directory Samba completamente gestita in AWS. Quando crei una directory con Microsoft AD, il servizio di directory AWS crea due server di directory e server DNS. I server di directory vengono creati in sottoreti diverse della VPC Amazon per la ridondanza, in modo che la directory rimanga accessibile anche se si verifica un errore.

Utilizza le due sottoreti private disponibili nel tuo VPC Amazon per creare il Microsoft AD in modo da poter eseguire Tableau Server in più aree di disponibilità.

## 3: Distribuire tre istanze di Amazon EC2

Distribuisci tre istanze di Amazon EC2 in tre aree di disponibilità, come mostrato nella figura seguente. Installa Tableau Server nel primo nodo come server iniziale e Tableau Server nei due nodi rimanenti come server aggiuntivi. Tutte le istanze devono essere dello stesso tipo e capacità.

Puoi eseguire il join automatico di queste istanze di Amazon EC2 nel dominio AD semplice creato nel passaggio 2 tramite la console o eseguendo la procedura riportata in [Join di un’istanza Windows a un dominio del servizio di directory](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-join-aws-domain.html) nella _Guida per l’utente di Amazon EC2 per istanze Windows_ nel sito Web di AWS.

![Schema di un’architettura multiarea in AWS.](/tableau/current/it-it/server/it-it/Img/ts_aws_three_az_primary_worker_691x603.png)

Dopo aver avviato le istanze di EC2, connettiti alle istanze da una delle istanze RDGW (Remote Desktop Gateway) usando le credenziali che hai decrittografato per l’account di amministrazione locale.

## 4: Installare e configurare Tableau Server

Installa Tableau Server nelle istanze di Amazon EC2 che hai avviato nel fase [Distribuire autonomamente Tableau Server su AWS in un ambiente distribuito](#Step3) e configura le istanze come un server iniziale e due server aggiuntivi. Per maggiori informazioni sull’installazione e la configurazione di Tableau Server su un server iniziale e due server aggiuntivi, consulta [Installare Tableau Server in nodi aggiuntivi](https://help.tableau.com/current/server/it-it/install_additional_nodes.htm).

**Nota:** quando si aggiungono ulteriori nodi in Amazon Web Services (AWS), potrebbe essere necessario modificare il file hosts di Windows in modo da aggiungere una voce per ciascuno dei nodi aggiuntivi. Questo perché il DNS non è in grado di risolvere i nomi di istanza di Elastic Compute Cloud (EC2).

Per modificare il file hosts di Windows:

1. Esegui Blocco note come amministratore.
2. Apri il file `C:\Windows\system32\drivers\etc\hosts`.
3. Aggiungi una voce nel file hosts per ciascuno dei nodi. Ogni voce deve includere l’indirizzo IP del nodo seguito dal nome di dominio.
4. Salva il file.

## 5: Creare un servizio di bilanciamento del carico per il cluster di Tableau Server

Segui i passaggi descritti in [Introduzione al bilanciamento elastico del carico](http://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/load-balancer-getting-started.html) nella _Guida al bilanciamento elastico del carico_ sul sito Web AWS per avviare un servizio di bilanciamento del carico all’interno della tua VPC.

1. [1: Selezionare un tipo di bilanciamento del carico](http://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/load-balancer-getting-started.html#select-load-balancer-type): se vuoi che il servizio di bilanciamento del carico sia pubblico, seleziona le due sottoreti pubbliche. In caso contrario, seleziona la casella di controllo **Crea un bilanciamento interno del carico** e scegli le due sottoreti private.
    
    Se scegli di esporre il servizio di bilanciamento del carico in un endpoint pubblico, configura il bilanciamento elastico del carico con SSL, come spiegato in [Creare un bilanciamento classico del carico con un listener HTTPS](http://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-create-https-ssl-load-balancer.html) nella _Guida al bilanciamento classico del carico per il bilanciamento elastico_ nel sito Web di AWS.
2. Nel fase [2: Configurare il servizio di bilanciamento del carico e il listener](http://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/load-balancer-getting-started.html#configure-load-balancer), all’interno della _Guida al bilanciamento elastico del carico_ sul sito Web di AWS, verifica che il gruppo di sicurezza sia configurato per consentire l’accesso solo dalla porta 80 o 443, con l’origine limitata agli host o a intervalli di host che devono accedere a Tableau Server.
3. Nel fase [4: Configurare il gruppo di destinazione](http://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/load-balancer-getting-started.html#configure-target-group), puoi specificare il percorso di ping con /.
4. Nel fase [5: Registrare le destinazioni con il gruppo di destinazione](http://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/load-balancer-getting-started.html#add-targets), seleziona le istanze di Tableau Server e assicurati di aver selezionato **Attiva bilanciamento del carico tra più aree** in modo che il servizio di bilanciamento del carico possa bilanciare il traffico tra le istanze in diverse aree di disponibilità.
5. Aggiorna Tableau Server in modo che utilizzi il bilanciamento del carico. Per maggiori informazioni, consulta [Aggiungere un bilanciamento di carico](https://help.tableau.com/current/server/it-it/distrib_lb.htm) nella Guida di Tableau Server.

In alternativa, puoi configurare nel seguente modo Tableau Server in modo che utilizzi un servizio di bilanciamento del carico.

1. Crea una sottorete per il servizio di bilanciamento del carico con un blocco CIDR con e una bitmask /27 per gli indirizzi IP da 32.
    
    **Nota:** gli indirizzi IP forniti dal bilanciamento elastico del carico sono dinamici, mentre per configurare Tableau Server è necessario un elenco di indirizzi IP statici. Per risolvere il problema, stiamo creando una sottorete con l’intervallo CIDR più piccolo possibile in modo che gli indirizzi IP del servizio di bilanciamento del carico rientrino in un set limitato.
    
    Per i passaggi successivi useremo l’interfaccia della riga di comando tsm, che è installata di default con Tableau Server. Puoi usare tsm per eseguire attività amministrative dalla riga di comando su Tableau Server. Per informazioni generali, consulta [Riferimento della riga di comando di tsm](https://help.tableau.com/current/server/it-it/tsm.htm) nella Guida di Tableau Server.
2. Nella directory bin di Tableau Server, immetti il comando seguente, tenendo presente che il nome è l’URL che verrà utilizzato per raggiungere Tableau Server tramite il servizio di bilanciamento del carico:
    
    `tsm configuration set gateway.public.host "name"`
3. Immetti il comando seguente tenendo presente che server1, server2 e così via sono gli indirizzi IP dell’intervallo CIDR di sottoreti specificato per il bilanciamento elastico del carico:
    
    `tsm configuration set gateway.trusted "server1,server2,..,server30"`
4. Applica le modifiche:
    
    `tsm apply-pending-changes`
    
    Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/current/server/it-it/cli_pending-changes.htm#pending-changes-apply).
5. Avvia il server per applicare le modifiche.
    
    `tsm start`