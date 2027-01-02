---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c5fb48aeb7995b112c19250efc5f70871295f5975aca674abebc12c17b18efb
title: Pianificare la distribuzione di Data Connect
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/data_connect_get_started.md
canonical_url: https://help.tableau.com/current/online/it-it/data_connect_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 748693d67faf5891416d004c82da1e0405cc660d5a56231273547b04299a9bc2
description: Plan a Data Connect deployment, covering infrastructure, networking, and capacity.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Pianificare la distribuzione di Data Connect

A partire da settembre 2025, Tableau Data Connect non è più disponibile per le nuove distribuzioni. Per i clienti esistenti è consigliabile eseguire la migrazione della distribuzione di Data Connect a [Private Connect](https://help.tableau.com/current/online/it-it/private_connect_migrate_from_bridge.htm) o [Tableau Bridge](https://help.tableau.com/current/online/it-it/data_fresh_sync_section.htm). Data Connect verrà ritirato in futuro.

Data Connect è un servizio in abbonamento a pagamento disponibile per i clienti di Tableau Cloud Enterprise e Tableau+. Dopo aver acquistato Data Connect, l’amministratore del sito potrà configurare il servizio nella pagina delle impostazioni di Tableau Cloud.

### Specifiche dell’infrastruttura

- **Elaborazione**: posizione per l’hosting di Data Connect. Può essere un sistema bare metal o una VM e può trovarsi in una rete privata o nel cloud.
- **Sistema operativo (SO)**: installazione aggiornata e con patch di una distribuzione Linux supportata.
- **Archiviazione**: spazio di archiviazione allocato per ospitare il sistema operativo, Data Connect e le estrazioni create durante l’esecuzione degli aggiornamenti.
- **Rete**: il computer deve essere in grado di connettersi all’origine dati e a due posizioni nella rete Internet pubblica.

### Specifiche dei nodi

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 460px;"></colgroup><tbody><tr><td>Numero di nodi</td><td><p>Carico di lavoro di produzione minimo: tre nodi per rete</p><p>Carico di lavoro minimo di sviluppo/test: un nodo per rete</p></td></tr><tr><td>vCPU</td><td>Minimo: 8 vCPU<br>Consigliato: almeno 16 vCPU</td></tr><tr><td>Memoria</td><td>Minimo: 16 GB<br>Consigliato: almeno 64 GB</td></tr><tr><td>Volume radice</td><td><p>Minimo: 100 GB</p><p>Consigliato: 200 GB</p></td></tr><tr><td>Volume variabile</td><td><p>Minimo: 100 GB</p><p>Consigliato: 200 GB</p></td></tr><tr><td><p>Archiviazione (a due dischi)</p><p><b>Importante</b>: il disco secondario deve essere vuoto e non formattato.</p></td><td><p>Disco principale <br>Minimo: 200 GB di spazio su disco <br>Consigliato: almeno 300 GB</p><p>Disco secondario<br>Minimo: 200 GB<br>Consigliato: almeno 500 GB</p></td></tr><tr><td>Autorizzazione</td><td>Accesso root all’host</td></tr></tbody></table>

### Sistema operativo Linux

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Distribuzioni supportate</td><td>RHEL-8<br>RHEL-9<br>Ubuntu-20.04<br>Ubuntu-22.04</td></tr></tbody></table>

### Specifiche di rete

Per ulteriori informazioni sulle relazioni dei componenti di Data Connect, consulta [Architettura](https://help.tableau.com/current/online/it-it/data_connect_about_overview.htm#Architec).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Filtro del proxy</td><td>Consulta <a href="https://help.tableau.com/current/online/it-it/to_bridge_security.htm">Filtro del proxy di inoltro facoltativo</a>.</td></tr><tr><td>Comunicazione bidirezionale con Tableau Cloud sulla porta 443 (livello applicazione)</td><td rowspan="2">L’intervallo di indirizzi IP è univoco per ogni pod Tableau Cloud. Per determinare l’intervallo di indirizzi IP, consulta <a href="https://help.tableau.com/current/pro/desktop/it-it/publish_tableau_online_ip_authorization.htm" target="_blank">Autorizzare l’accesso ai dati cloud pubblicati su Tableau Cloud</a>.</td></tr><tr><td>Richieste in uscita per la convalida della certificazione sulla porta 80 (livello applicazione)</td></tr><tr><td>Autenticazione client TLS in uscita sulla porta 443 con autenticazione TLS reciproca <br>(livello orchestrazione)</td><td>52.42.211.235<br>52.10.6.79 <br>35.167.70.143</td></tr><tr><td>Elenco in uscita dei nomi di dominio completi (FQDN)<br>(livello orchestrazione)</td><td>tunnel.rafay-edge.net<br>api.rafay.dev<br>control.rafay.dev<br>fluentd-aggr.rafay-edge.net<br>influxdb01.core.rafay-edge.net<br>debug.core.rafay-edge.net<br>edge.core.rafay-edge.net<br>registry.rafay-edge.net<br>app.rafay.dev<br>console.rafay.dev<br>*.connector.kubeapi-proxy.rafay.dev<br>*.user.kubeapi-proxy.rafay.dev<br>event.core.rafay-edge.net<br>repo.rafay-edge.net<br>*.connector.cdrelay.rafay.dev<br>*.user.cdrelay.rafay.dev<br>*.connector.infrarelay.rafay.dev<br>*.user.infrarelay.rafay.dev</td></tr><tr><td><p>Rete interna</p></td><td><p>I nodi del cluster avranno bisogno dello stesso accesso di rete all’origine dati richiesto da <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p></td></tr><tr><td><p>Regole di rete in entrata</p><p>Per abilitare la comunicazione tra i nodi all’interno del tuo ambiente, configura le regole di rete sui nodi per queste porte.<br></p></td><td><p>Intervalli di porte:</p><ul><li>53, TCP</li><li>6443, TCP</li><li>2379-2380, TCP</li><li>10250, 10255, TCP</li><li>10259, 10251, TCP</li><li>10257, 10252, TCP</li><li>30000-32767, TCP</li><li>8285, 8472, UDP</li><li>8500, TCP</li><li>8600, UDP</li><li>8301, TCP/UDP</li><li>9099, TCP</li><li>5656, TCP</li><li>4789, UDP</li></ul></td></tr><tr><td>Autorizzazioni di Tableau Cloud</td><td>Ruolo amministratore del sito e credenziali per accedere all’origine dati.</td></tr><tr><td>Origine dati</td><td>Un metodo di autenticazione per l’origine dati attualmente supportato da Data Connect e accessibile alla rete dal cluster.</td></tr></tbody></table>

### Accesso ai database

Data Connect utilizza i connettori Tableau per connettersi a database diversi al fine di garantire l’aggiornamento dei dati. Alcuni di questi connettori richiedono driver per comunicare con i database. Per ottenere i driver per i connettori supportati da Data Connect, visita la pagina di [download dei driver](http://www.tableau.com/it-it/support/drivers) di Tableau e filtra in base a Linux. Data Connect supporta solo driver Linux. Assicurati di seguire le istruzioni elencate per ciascun database.

### Autenticazione dei database

I dati sottostanti a cui si connette un’origine dati, un flusso di Tableau Prep Conductor o una connessione virtuale spesso richiedono l’autenticazione. Se è necessaria l’autenticazione, il Publisher o il proprietario può specificare come ottenere le credenziali database.

#### Origini dati

Le opzioni di configurazione dell’autenticazione per le origini dati sono: _Avvisa utente_ o _Password incorporata_.

- Se l’origine dati è impostata su Avvisa utente, le credenziali database non vengono archiviate con la connessione. Ciò significa che un utente che apre l’origine dati (o la cartella di lavoro che utilizza l’origine dati) deve immettere le proprie credenziali database per accedere ai dati.
- Se un’origine dati è impostata con la password incorporata, le credenziali database vengono salvate con la connessione e utilizzate da chiunque acceda all’origine dati (o aggiorna l’origine dati).

Per maggiori informazioni, consulta [Impostare credenziali per l’accesso ai dati pubblicati](https://help.tableau.com/current/pro/desktop/it-it/publishing_sharing_authentication.htm).

#### Tableau Prep Conductor e connessioni virtuali

Le credenziali database vengono memorizzate in un flusso di Prep o in una connessione virtuale. Per i flussi di Prep le credenziali vengono utilizzate quando viene eseguito un flusso di Prep Conductor. Per le connessioni virtuali queste credenziali vengono utilizzate da chiunque acceda alla connessione virtuale.

Per maggiori informazioni sulla gestione delle credenziali dell’origine dati, consulta [Data Connect](https://help.tableau.com/current/online/it-it/data_connect_security.htm).

## Pianificazione della capacità

Gli amministratori hanno a disposizione diversi strumenti per gestire la capacità dei propri carichi di lavoro in Data Connect.

![I componenti del servizio Data Connect includono rete privata, pool, cluster e nodi.](/tableau/current/it-it/online/it-it/Img/data_connect_object_relationship.png)

### Gestione dei cluster

I cluster Data Connect sono un cluster di nodi che accedono ai dati all’interno di una rete privata specificata. Tali nodi possono accedere a tutti i database all’interno della propria rete per i quali sono stati configurati. Tutti i client Bridge su tutti i nodi del cluster possono gestire i carichi di lavoro per tutti i siti che hanno accesso al cluster. Per aumentare la capacità di un cluster, è possibile aggiungere nodi al cluster per aumentare la velocità effettiva o aumentare le dimensioni del computer (CPU, memoria e così).

### Bilanciamento del carico con i pool

Ogni cluster utilizza un pool per bilanciare il carico del traffico tra tutti i client Bridge nel cluster. La presenza di più nodi all’interno di ciascun cluster garantisce la disponibilità di più client Bridge per gestire il traffico associato al pool. Per ogni dominio aggiunto a un pool, tutto il traffico verso quel dominio viene bilanciato sul cluster. Non è possibile aggiungere domini a più di un pool in un sito. Questa progettazione garantisce che il traffico venga instradato in modo appropriato.

### Limiti del sito

Per garantire un’esperienza ottimale a tutti i clienti su Tableau Cloud, sono previsti limiti del sito per i processi forniti da Data Connect. I limiti applicati sono gli stessi di quelli applicati per Tableau Bridge, perché Data Connect distribuisce Tableau Bridge per tuo conto per gestire le query sul database. Per maggiori informazioni su tali limiti, consulta [Capacità del sito Bridge](https://help.tableau.com/current/online/it-it/to_bridge_site_capacity.htm).

Per maggiori informazioni sulla pianificazione della capacità, scarica il white paper relativo all’[accesso ai dati della tua rete privata con Tableau Cloud](https://www.tableau.com/it-it/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide) (in inglese).