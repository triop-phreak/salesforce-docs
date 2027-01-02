---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d00fcce2114e252d209c30eb505eb7bed3d488f03514ce6857061a858efd92dc
title: Prima dell’installazione...
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/requ.md
canonical_url: https://help.tableau.com/current/server/it-it/requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e6af0a1d2dfe08ca20782a87a3a283ece36512387c8d436e8278c15b97fc097
description: Understand requirements and recommendations before installing Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Prima dell’installazione...

**Nota:** puoi trovare informazioni aggiuntive sulle specifiche tecniche per Tableau Server sul sito Web Tableau, [qui](http://www.tableau.com/it-it/products/techspecs#server "Specifiche tecniche del Tableau Server").

In questo argomento sono inclusi i requisiti e i suggerimenti da considerare prima dell’installazione del Tableau Server in un ambiente di produzione.

- Se sei un nuovo utente di Tableau Server e desideri distribuirlo nella tua organizzazione, ti consigliamo di distribuire Tableau Server come server singolo in un ambiente di prova. Il modo più semplice per eseguire un’installazione su server singolo è seguire i passaggi in [Installazione rapida](https://help.tableau.com/current/server/it-it/jumpstart.htm).
- Se distribuisci licenze Tableau Server in un cluster distribuito, esamina i [Requisiti distribuiti](https://help.tableau.com/current/server/it-it/distrib_requ.htm) oltre ai requisiti e ai suggerimenti descritti in questo argomento.

## Convalida del piano di distribuzione del server

Prima di iniziare a installare una nuova distribuzione di Tableau Server nella tua organizzazione, assicurati di valutare attentamente le opzioni a tua disposizione. Per la maggior parte delle organizzazioni, Tableau Cloudoffrirà una soluzione analitica più affidabile, funzionale ed economica rispetto a Tableau Server in self-hosting. Per informazioni sulla validità di Tableau Cloud per la tua organizzazione, consulta il post di blog [Should I move my analytics to the cloud?](https://www.tableau.com/it-it/blog/should-i-move-my-analytics-cloud)

Stai già eseguendo Tableau Server e vuoi eseguire la migrazione a Tableau Cloud? Vedi [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm).

## Raccomandazioni hardware per le installazioni di produzione

Nell’elenco seguente vengono descritte le raccomandazioni relative all’hardware _minimo_ per l’utilizzo in produzione di un’installazione a nodo singolo di Tableau Server:

**Importante:** questi suggerimenti sono indicazioni minime e potrebbero non rispecchiare i requisiti della tua installazione e della tua organizzazione. Ad esempio, esistono numerosi fattori che influiscono sui requisiti di spazio su disco, tra cui la pubblicazione o meno di estrazioni, flussi e il numero di cartelle di lavoro su Tableau Server. Per ulteriori informazioni sui fattori che potrebbero influire sui requisiti di spazio libero su disco, consulta [Requisiti di spazio su disco](https://help.tableau.com/current/server/it-it/requ_diskspace.htm).

<table class="table--plain"><colgroup><col><col style="width: 214px;"><col><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Tipo di installazione</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Processore</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Spazio libero su disco</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>Nodo singolo</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64 bit (chipset x86_64)</li><li>È necessario il supporto per i set di istruzioni SSE4.2 e POPCNT</li><li>I processori basati su ARM non sono supportati</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8 core (16 vCPU), 2,0 GHz o superiore</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Versione 2022.3 e successive:</p><ul><li>128 GB</li></ul><p>Dalla versione 2021.4.0 alla versione 2022.1.x:</p><ul><li>64 GB</li></ul><p>Versione 2021.3.x e precedenti:</p><ul><li>32 GB</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>50 GB</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Se aggiungi Tableau Prep Conductor all’installazione del server di Tableau Server, consigliamo di aggiungere un secondo nodo e di dedicarlo all’esecuzione di Tableau Server Prep Conductor. Questo nodo deve avere un minimo di 4 core (8 vCPU) e 16 GB di RAM.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Memoria di swap consigliata: impostazione predefinita del file di paging di Windows. </td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Implementazioni multi-nodo e aziendali</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">Contatta Tableau per informazioni tecniche.</p><p>I nodi devono soddisfare o superare i suggerimenti hardware minimi, tranne:</p><ul><li><p>Nodi dedicati di Gestione componenti in background che eseguono fino a due istanze del componente in background, mentre 4 core potrebbero essere accettabili.</p></li><li><p>Nodo dedicato per Tableau Conductor Prep: minimo 4 core (8 vCPU) e 16 GB di RAM.</p></li><li><p>Nodo dedicato per gateway indipendente: minimo 2 core (4 vCPU), 8 GB di RAM e 100 GB di spazio libero su disco.</p></li></ul></td></tr></tbody></table>

**Importante:** i requisiti di spazio su disco non possono essere verificati finché non inizializzi TSM.

- Lo spazio libero su disco viene calcolato dopo la rigenerazione del programma di installazione di Tableau Server. Il programma di installazione utilizza circa 1 GB di spazio. Potrebbe essere necessario allocare ulteriore spazio su disco a seconda dei vari fattori, come l’utilizzo o meno di estrazioni.
- **Requisiti di spazio di archiviazione del sistema NAS per l’archivio file esterno:** se prevedi di configurare [Tableau Server con l’archivio file esterno](https://help.tableau.com/current/server/it-it/server_external_filestore_storage.htm), dovrai stimare la quantità di spazio di archiviazione da dedicare al sistema NAS (Network Attached Storage).
    
    Stima delle dimensioni dello spazio di archiviazione: è necessario tenere conto della quantità di spazio di archiviazione necessaria per la pubblicazione e l’aggiornamento delle estrazioni. Devi inoltre tenere conto delle dimensioni del backup del repository, a meno che tu non scelga l’opzione per eseguire il backup del repository separatamente, come descritto nell’argomento [Opzione 2: Eseguire il backup del repository separatamente](https://help.tableau.com/current/server/it-it/server_external_filestore_storage_backup_restore.htm#backup-repository-separately).
    
    - Estrazioni:
        - Prendi in considerazione il numero di estrazioni che verranno pubblicate in Tableau Server e le dimensioni di ognuna. Testa le tue esigenze pubblicando più estrazioni in Tableau Server e quindi controlla lo spazio su disco utilizzato. Puoi utilizzare questa quantità di spazio su disco per determinare il numero di operazioni di estrazione che verranno pubblicate in Tableau Server e il modo in cui aumenterà la dimensione delle estrazioni esistenti.
        - Considera lo spazio necessario nella directory temporanea durante un aggiornamento delle estrazioni. La directory temporanea, in cui è archiviata un’estrazione durante un aggiornamento, può richiedere una dimensione fino al triplo di quella finale dell’estrazione.
    - Backup del repository:
        - Per ottenere una stima dei dati del repository, controlla le dimensioni della directory `<data directory>/pgsql/data/base`.
        - Per ottenere le dimensioni esatte dei dati del repository, apri il file di backup e utilizza le dimensioni del file `workgroup.pg_dump`.
- Il conteggio di base si basa su core "fisici". I core fisici possono rappresentare componenti hardware o core del server effettivi in un computer virtuale (VM). L’hyper-threading viene ignorato ai fini del conteggio dei core.
- La RAM indicata è il minimo consigliato per un’installazione basata su disco. L’installazione può funzionare meglio con più RAM, a seconda dell’attività, del numero di utenti e dei processi in background, ad esempio.

Per visualizzare l’elenco completo delle raccomandazioni e i requisiti minimi, consulta [Requisiti hardware minimi e raccomandazioni per Tableau Server](https://help.tableau.com/current/server/it-it/server_hardware_min.htm). Per le specifiche hardware usate internamente da Tableau per il test della scalabilità, vedi [Raccomandazioni hardware per le installazioni di produzione](https://help.tableau.com/current/server/it-it/server_baseline_config.htm#Hardware).

Per le distribuzioni cloud pubbliche sulle piattaforme Amazon Web Services e Google Cloud, la loro "vCPU" è un hyper-thread della CPU e non un core CPU completo. Nel calcolo delle istanze del cloud, sarà necessario il doppio di vCPU rispetto ai requisiti relativi ai core della CPU di Tableau Server (8 vCPU richieste per un’installazione di prova minima, 16 vCPU consigliate per un’installazione a nodo singolo).

## Requisiti del sistema operativo

Sono supportati i seguenti sistemi operativi Microsoft Windows Server a 64 bit

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Nota:</strong>&nbsp;Windows Server 2022 <em>non</em> è supportato nelle versioni precedenti alla 2023.3.1. A partire da aprile 2023, i programmi di installazione di tutte le versioni di Tableau Server in Windows precedenti alla 2023.3.1 bloccano l’installazione in Windows 2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td></tr></tbody></table>

Tutti i nodi in un cluster multi-nodo devono avere lo stesso tipo di sistema operativo e la stessa versione principale di tale sistema operativo. Ad esempio, tutti i nodi Windows Server 2022.

Non è possibile installare un’istanza multi-nodo di Tableau Server su una combinazione di nodi Linux e Windows.

## Directory di installazione

Per impostazione predefinita, Tableau Server verrà installato nel drive di sistema. Il drive in cui è installato Windows è il drive di sistema. Nella maggior parte dei casi il drive di sistema è C:\\. In questo caso predefinito, Tableau Server verrà installato nelle directory seguenti:

- `C:\Program Files\Tableau\Tableau Server\packages`
- `C:\ProgramData\Tableau\Tableau Server`

Non specificare un collegamento simbolico o un percorso di directory dati in un volume NFS (Network File System).

### Percorsi di installazione non predefiniti

Anziché nel drive di sistema, alcune organizzazioni installano le applicazioni in un drive separato. Durante la configurazione (o con l’installazione automatica) puoi specificare un percorso di installazione diverso. Se selezioni un drive di installazione o un percorso di cartella diverso durante l’installazione, la directory dati per Tableau Server verrà installata nello stesso percorso. Ciò significa che se esegui l’installazione in una posizione non predefinita, il percorso `` `C:\ProgramData\Tableau\Tableau Server` `` predefinito non verrà creato.

Quando esegui l’installazione in una posizione non predefinita, è necessario considerare quanto segue:

- Potrebbe essere necessario configurare manualmente le autorizzazioni dell’account di servizio Esegui come. Se non utilizzi l’account locale predefinito, NetworkServices, come account di servizio Esegui come, dovrai impostare le autorizzazioni per l’account utilizzato. Queste autorizzazioni devono essere impostate dopo l’installazione di Tableau Server. Vedi [Verificare le autorizzazioni delle cartelle](https://help.tableau.com/current/server/it-it/runas_confirm_read_ex.htm).
- I file di registro vengono archiviati in `<installation path or drive>\data\tabsvc\logs`. Il percorso `` `C:\ProgramData\Tableau\Tableau Server`\data\tabsvc\logs `` in un’installazione predefinita viene convertito in `<installation path or drive>\data\tabsvc\logs`.
- Potrebbe essere necessario specificare la stessa posizione quando esegui l’upgrade a versioni più recenti di Tableau Server. Per maggiori informazioni sull’upgrade, consulta [Panoramica dell’aggiornamento di Tableau Server](https://help.tableau.com/current/server/it-it/upgrade.htm).
    
    **Nota:** se esegui Tableau Server su una macchina virtuale, sia localmente che nel cloud, tieni presente le possibili complicanze correlate alla gestione delle licenze. Questo vale sia che si utilizzi Tableau Server come server autonomo o in un cluster. Se stai semplicemente eseguendo l’upgrade di Tableau Server sulla macchina virtuale, non è necessario intraprendere alcuna azione aggiuntiva relativa alla gestione delle licenze. Se pianifichi di clonare la macchina virtuale per creare un nuovo ambiente di produzione o di test per l’upgrade, dovrai disattivare qualsiasi licenza di Tableau Server prima della clonazione. In caso contrario, il nuovo ambiente della macchina virtuale potrebbe avere una licenza non attendibile e qualsiasi tentativo di upgrade avrebbe esito negativo.
    
    Per clonare una macchina virtuale, verifica che Tableau Server sia senza licenza (che tutte le licenze siano disattivate). Dopo aver clonato la macchina virtuale, attiva la licenza Tableau sulla macchina virtuale clonata e procedi con l’aggiornamento.
- Quando si installa un’istanza multi-nodo di Tableau Server, il percorso di installazione deve essere lo stesso in ogni nodo.

## Tableau Prep Conductor

Tableau Prep Conductor è uno dei processi disponibili in Tableau Server. Esegue un flusso, controlla le credenziali di connessione e invia avvisi se un flusso ha esito negativo. Tableau Prep Conductor sfrutta la pianificazione e la funzionalità di registrazione di Tableau Server per consentirti di automatizzare l’esecuzione di flussi per aggiornarne l’output anziché dover accedere a Tableau Prep Builder per eseguire manualmente flussi singoli quando cambiano i dati.

Tableau Prep Conductor prevede una licenza distinta, disponibile tramite la licenza di Data Management. Per maggiori informazioni sulla licenza di Tableau Prep Conductor, consulta [Licenza di Data Management](https://help.tableau.com/current/server/it-it/dm_license.htm).

Ti consigliamo di abilitare Tableau Prep Conductor su un nodo dedicato. Per maggiori informazioni:

- Se installi un nuovo sistema Tableau Server, vedi [Fase 1 (Nuova installazione): Installare Tableau Server con Tableau Prep Conductor](https://help.tableau.com/current/server/it-it/prep_conductor_new_install.htm).
- Se aggiungi Tableau Prep Conductor a un’installazione esistente di Tableau Server, vedi [Fase 1 (Installazione esistente): Attivare Tableau Prep Conductor](https://help.tableau.com/current/server/it-it/prep_conductor_add_to_existing_install.htm).

## Requisiti aggiuntivi

Verifica inoltre che l’ambiente soddisfi i seguenti requisiti aggiuntivi:

**Nome host**

- Tableau Server deve essere in grado di convertire il nome host in un indirizzo IP utilizzando il server dei nomi di dominio (DNS) o un file host locale sul computer che esegue Tableau Server. Per impostazione predefinita, i file di host sono archiviati in `\Windows\System32\Drivers\etc\hosts`
- Il nome host del server non deve cambiare dopo l’avvio di Tableau Services Manager durante il processo di installazione. Ad esempio, questo potrebbe accadere se utilizzi il pacchetto cloud-init per inizializzare una macchina virtuale e installi Tableau Server su quella macchina virtuale.
- I nomi host che includono caratteri di sottolineatura (\_) non sono supportati da Tableau Server.

**Velocità di risposta del DNS**

I server dei nomi di dominio configurati per i nodi di Tableau Server devono rispondere in modo rapido e affidabile alle ricerche di record A e AAAA per i nomi host utilizzati durante la risoluzione in runtime. Questo comprende la restituzione tempestiva di risposte negative (ad esempio, NXDOMAIN) quando un nome host non è registrato. Risposte DNS lente o timeout possono causare ritardi nella connessione e nelle query.

**Indirizzo IP statico**

Il computer in cui installi Tableau Server deve avere un indirizzo statico IPv4 o Ipv6.

Se sono abilitati sia IPv4 che IPv6 o vengono utilizzate più schede di rete (NIC), può verificarsi un comportamento imprevisto. Per ulteriori informazioni, consulta:

- **Per le distribuzioni di Tableau Server in esecuzione su Windows Server 2019:** le modifiche al comportamento della configurazione IPv6 di Windows Server 2019 possono far sì che IPv6 abbia la precedenza su IPv4. Per verificare la precedenza di IPv6, consulta l’articolo [Tableau Server IPs changed and not all TSM services are coming up correctly](https://help.salesforce.com/s/articleView?id=001474911&type=1) nella Knowledge Base di Tableau e aggiorna le impostazioni del computer.
- **Quando si utilizzano più NIC:** nelle distribuzioni in cui vengono utilizzate più NIC consulta [Risoluzione dei problemi relativi a uno stato di processo incoerente](https://help.tableau.com/current/server/it-it/trouble_inconsistent_process_status.htm) per le procedure consigliate.

**Driver del database**

Per connettersi a origini dati specifiche, il computer in cui installare Tableau Server deve avere i corretti driver del database installati. Per maggiori informazioni, consulta [Driver del database](https://help.tableau.com/current/server/it-it/dbdriver.htm).

**Porte disponibili**

Per consentire l’accesso, TSM e Tableau Server devono disporre di una porta TCP disponibile ciascuno. TSM ha come porta predefinita la 8850 e il servizio Tableau Server Gateway la porta 80. Prima di installare Tableau Server, è consigliabile assicurarsi che le porte 8850 e 80 non siano in uso nel sistema. Se queste porte non sono disponibili, le porte TSM e gateway possono essere riassegnate in modo dinamico a porte con numeri diversi e attualmente non è disponibile alcuna interfaccia per la visualizzazione della porta.

Se installi Tableau Server su un computer che esegue IIS (una distribuzione non consigliata), è consigliabile modificare il numero di porta del gateway di Tableau per evitare conflitti con IIS. Durante il processo di installazione puoi specificare un numero di porta del gateway diverso.

Vedi [Porte di Tableau Services Manager](https://help.tableau.com/current/server/it-it/ports.htm).

**Configurazione del firewall locale**

Se esegui un firewall nel computer in cui desideri installare Tableau Server, dovrai aprire le porte predefinite seguenti per il traffico di Tableau Server. È possibile modificare tutti i numeri di porta a eccezione della 443.

<table class="simple-table" style=""><colgroup><col style="width: 10%;"><col style="width: 10%;"><col style="width: 50%;"><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">Porta</th><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">TCP/UDP</th><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">Utilizzata da ...</th><th colspan="2" class="TableStyle-Basic-Border-HeadD-Column1-Header1">TIPO DI INSTALLAZIONE</th></tr><tr class="TableStyle-Basic-Border-Head-Header1"><th style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tutti</th><th style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadD-Column1-Header1"><p>Distribuita/Alta disponibilità</p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">80</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gateway</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">443</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SSL. Quando Tableau Server è configurato per SSL, il server applicazioni reindirizza le richieste a questa porta. Non modificare questa porta.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8850</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Services Manager.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8060</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Database PostgreSQL.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8061</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Porta di verifica del backup PostgreSQL</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><strong>X</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8000-9000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Intervallo di porte riservate per impostazione predefinita per il mapping dinamico dei processi Tableau</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><b>X</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">27000-27009</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Intervallo di porte utilizzate da Tableau Server per il servizio licenze. Questo intervallo deve essere aperto nel nodo che esegue il servizio licenze e accessibile da altri nodi. Per impostazione predefinita, il nodo iniziale esegue il servizio licenze.</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;">&nbsp;</td></tr></tbody></table>

Vedi [Porte di Tableau Services Manager](https://help.tableau.com/current/server/it-it/ports.htm)

Per informazioni sulla configurazione del firewall Windows locale, vedi la documentazione del prodotto Microsoft.

**Amministratore locale**

L’account utilizzato per eseguire il la configurazione deve essere membro del gruppo Amministratori locali nel computer Windows in cui è installato Tableau Server.

Per impostazione predefinita, devi inoltre utilizzare un account con diritti di amministratore locale per eseguire l’interfaccia utente Web e gli strumenti dell’interfaccia della riga di comando di Tableau Services Manager (TMS). Tuttavia, dopo aver installato Tableau Server, puoi specificare un gruppo di Windows per l’amministrazione di TSM. Vedi [Configurare un gruppo di amministrazione di TSM personalizzato](https://help.tableau.com/current/server/it-it/security_tsm_admin_group.htm).

Utilizza TSM per configurare i componenti di Tableau Server che si basano sull’accesso a livello di sistema operativo, come processi, autenticazione, file di registro, licenze e avvisi. Consulta [Autenticazione di TSM](https://help.tableau.com/current/server/it-it/tsm_overview.htm#Authenti).

L’amministrazione specifica di Tableau, come l’importazione di utenti, la creazione di siti, la creazione e la modifica di siti Web, ecc. è eseguita dagli amministratori Tableau Server. Puoi configurare questi account da amministratore assegnando ruoli agli utenti dopo l’installazione. L’account amministratore iniziale di Tableau Server viene creato come parte del processo di installazione. Vedi [Aggiungere un account Amministratore](https://help.tableau.com/current/server/it-it/startup.htm).

**Account servizio Esegui come**

Un account servizio Esegui come per il servizio Tableau Server è utile se utilizzi l’autenticazione NT con origini dati o se prevedi di eseguire la rappresentazione di SQL Server. Per maggiori informazioni, consulta [Account servizio Esegui come](https://help.tableau.com/current/server/it-it/runas.htm) e [Rappresentazione del server SQL](https://help.tableau.com/current/server/it-it/impers.htm).

In alcune organizzazioni vengono utilizzati Criteri di gruppo o altre soluzioni di gestione del sistema per standardizzare le autorizzazioni e gli account sui server applicazioni. Se nella tua organizzazione viene eseguita una soluzione di questo tipo, configura il sistema per adattarlo alle autorizzazioni delle cartelle necessarie all’account di servizio Esegui come. Vedi [Verificare le autorizzazioni delle cartelle](https://help.tableau.com/current/server/it-it/runas_confirm_read_ex.htm).

**Software antivirus**

Il software antivirus che esegue la scansione delle directory utilizzate da Tableau Server può interferire con l’installazione e l’utilizzo continuativo di Tableau Server. In alcuni casi, ciò può causare errori di installazione, problemi di avvio di Tableau Server o un impatto sulle prestazioni. Se prevedi di eseguire il software antivirus nel computer su cui è installato Tableau Server, segui i suggerimenti riportati nella [Knowledge Base](http://kb.tableau.com/articles/howto/improving-performance-by-using-antivirus-exclusions?lang=it-it).

_Continua con la fase successiva: [Installare e configurare Tableau Server](https://help.tableau.com/current/server/it-it/install_config_top.htm)._