---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f82d9c5417cf1cfbe05443b00be509d8c858364e511a4aaae8a038bc93428ed8
title: Requisiti hardware minimi e raccomandazioni per Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/server_hardware_min.md
canonical_url: https://help.tableau.com/current/server/it-it/server_hardware_min.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 65ff615b009be157ce65340325cd03ce8f588d45dac830eb0fbb88965b9acd8d
description: Minimum hardware requirements and recommendations for Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Requisiti hardware minimi e raccomandazioni per Tableau Server

I requisiti hardware minimi e i suggerimenti seguenti si applicano a tutti i computer che eseguono Tableau Server, compresi hardware fisici e computer virtuali (VM):

- I **requisiti minimi per l’installazione** riflettono l’hardware minimo di cui il computer deve disporre per poter installare Tableau Server. Non è consigliabile provare a eseguire Tableau Server su server con queste caratteristiche, anche se solo a scopo di test. A seconda delle funzionalità che hai ottenuto in licenza e che utilizzi, potresti riscontrare prestazioni scadenti e un’esperienza non realistica. In alcuni casi, Tableau Server potrebbe non avviarsi in mancanza di almeno 20 GB di memoria.
    
    Per la prototipazione e i test proof-of-concept (PoC), è consigliabile utilizzare Tableau Cloud. Questo ti offrirà l’opportunità di provare Tableau Server su hardware di dimensioni adeguate.
- I **requisiti minimi consigliati per la produzione** sono superiori ai requisiti minimi per l’installazione e rappresentano la configurazione hardware minima da utilizzare per l’installazione nella maggior parte dei nodi di produzione. Se il computer soddisfa i requisiti minimi per l’installazione, ma non soddisfa queste raccomandazioni, il programma di installazione ti avviserà, ma potrai continuare l’installazione. Per alcuni nodi dedicati ad attività e processi specifici come Gestione componenti in background o Prep, potresti essere in grado di utilizzare server che non soddisfano questa raccomandazione minima.
    
    I requisiti minimi consigliati qui elencati sono intesi come un’indicazione generale. Le raccomandazioni per il tuo ambiente possono essere diverse. Per maggiori informazioni, consulta la sezione [Raccomandazioni per l’hardware](https://help.tableau.com/current/server/it-it/server_baseline_config.htm#hardware-recommendations) nell’argomento [Configurazioni di base consigliate](https://help.tableau.com/current/server/it-it/server_baseline_config.htm).

Inoltre, Tableau Server non dovrebbe essere installato su un computer fisico o su un’istanza di macchina virtuale che esegue anche applicazioni ad alta intensità di risorse come database o server applicazioni oppure in un’istanza di macchina virtuale che utilizza risorse condivise.

**Nota**: se installi Tableau Server su un computer che soddisfa i requisiti minimi, ma non disponi di almeno 8 processori core e 16 GB di memoria di sistema, il numero predefinito di tutti i processi installati viene ridotto a uno di questi processi. Per maggiori informazioni sui processi, consulta [Limiti processo del server](https://help.tableau.com/current/server/it-it/distrib_process.htm)

Stai cercando Tableau Server su Linux? Vedi [Requisiti hardware minimi e raccomandazioni per Tableau Server](https://help.tableau.com/current/server-linux/it-it/server_hardware_min.htm "Apre l’argomento in una nuova scheda del browser").

## Requisiti hardware minimi per l’installazione

È vivamente consigliabile eseguire qualsiasi test proof-of-concept (PoC) o prototipazione utilizzando Tableau Cloud. Ciò garantisce l’esecuzione su sistemi con risorse adeguate.

Il computer sul quale stai installando o eseguendo l’upgrade di Tableau Server deve soddisfare i requisiti hardware minimi per l’installazione. Se il programma di installazione determina che il computer non soddisfa i seguenti requisiti, non potrai installare Tableau Server. Soddisfare questi requisiti non garantisce una buona esperienza durante i test di Tableau Server

Per maggiori informazioni su come il programma di Setup determina l’hardware, consulta [Determinare l’hardware del computer](#Determin).

**Requisiti hardware minimi**

Nota: questi requisiti minimi riguardano l’installazione di Tableau Server. Non garantiscono che i test o l’utilizzo abbiano esito positivo. Per i requisiti minimi consigliati per la produzione, consulta [Raccomandazioni relative all’hardware minimo per l’utilizzo in produzione](#MinRecs).

<table class="table--plain"><colgroup><col style="width: 20%;"><col style="width: 8%;"><col style="width: 10%;"><col style="width: 6%;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><em>Processore</em></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Spazio libero su disco</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td><ul><li>64 bit (chipset x64)</li><li>È necessario il supporto per i set di istruzioni SSE4.2 e POPCNT</li><li>I processori basati su ARM non sono supportati</li></ul></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>4 core (8 vCPU)</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Versione 2022.3 e successive:</p><ul><li>64 GB - nodo iniziale</li><li>16 GB - nodi aggiuntivi</li></ul><p>Versione 2022.1 e precedenti:</p><ul><li>16 GB - tutti i nodi</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>15 GB</p></td></tr></tbody></table>

- Lo spazio libero su disco viene calcolato dopo la rigenerazione del programma di installazione di Tableau Server. Il programma di installazione utilizza circa 1 GB di spazio. Potrebbe essere necessario allocare ulteriore spazio su disco a seconda dei vari fattori, come l’utilizzo o meno di estrazioni.
- Il conteggio di base si basa su core "fisici". I core fisici possono rappresentare componenti hardware o core del server effettivi in un computer virtuale (VM). L’hyper-threading viene ignorato ai fini del conteggio dei core.

## Raccomandazioni relative all’hardware minimo per l’utilizzo in produzione

Per l’utilizzo in produzione, i computer in cui stai effettuando l’installazione o l’upgrade di Tableau Server nella maggior parte dei casi devono soddisfare o superare i requisiti hardware minimi. Queste raccomandazioni sono generali. Le effettive esigenze di sistema per le installazioni di Tableau Server possono variare in base a molti fattori, tra cui il numero di utenti e il numero e la dimensione delle estrazioni, nonché le funzionalità ottenute in licenza. Se il programma di installazione determina che il computer non soddisfa i suggerimenti seguenti, verrà visualizzato un avviso, ma potrai continuare il processo di installazione. Per maggiori informazioni, consulta [Raccomandazioni hardware per le installazioni di produzione](https://help.tableau.com/current/server/it-it/server_baseline_config.htm#Hardware).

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

Per visualizzare l’elenco completo delle raccomandazioni e i requisiti minimi, consulta [Requisiti hardware minimi e raccomandazioni per Tableau Server](#). Per le specifiche hardware usate internamente da Tableau per il test della scalabilità, vedi [Raccomandazioni hardware per le installazioni di produzione](https://help.tableau.com/current/server/it-it/server_baseline_config.htm#Hardware).

Per le raccomandazioni hardware per Tableau Server nel cloud, vedi quanto segue:

- [Selezionare tipo e dimensione di un’istanza AWS](https://help.tableau.com/current/server/it-it/ts_aws_virtual_machine_selection.htm)
- [Selezionare tipo e dimensione della macchina virtuale di Google Compute Engine](https://help.tableau.com/current/server/it-it/ts_gcp_virtual_machine_selection.htm)
- [Selezionare tipo e dimensione di macchina virtuale di Microsoft Azure](https://help.tableau.com/current/server/it-it/ts_azure_virtual_machine_selection.htm)

## Determinare l’hardware del computer

Per determinare il numero di core fisici che un computer dispone, Tableau Server imposta un programma di query per il sistema operativo. Per visualizzare le informazioni relative all’hardware rilevato dal programma di installazione sul computer, apri il file `app-install.log` nella cartella seguente sul computer in cui stai installando Tableau Server:

<install directory>\\ProgramData\\Tableau\\Tableau Server\\logs\\app-install.log

Nel file `app-install.log`, cerca le righe simili alle seguenti. Queste righe forniscono informazioni sui core fisici che il programma di installazione ha rilevato e che ha utilizzato per determinare il numero di core che viene utilizzato per la licenza, nonché sulla quantità di memoria di sistema rilevata.

2020-11-24 17:40:43.842 +0000 main : DEBUG com.tableausoftware.tabadmin.configuration.builder.BootstrapConfigurationBuilder - System processor count = 8

2020-11-24 17:40:43.842 +0000 main : DEBUG com.tableausoftware.tabadmin.configuration.builder.BootstrapConfigurationBuilder - System memory = 64383MB

### Determinare manualmente il numero di core del computer

**Nota:** questa procedura sostituisce un processo precedente per la determinazione del numero di core tramite WMIC che è stato deprecato da Microsoft.

Per determinare manualmente il numero di core fisici disponibili nel server, puoi utilizzare Powershell. Questa operazione è utile se il computer non soddisfa i requisiti hardware minimi per l’installazione di Tableau Server.

1. Apri PowerShell.
2. Immetti il comando seguente, che consente di elencare i processori logici e i core fisici:
    
    Get-CimInstance -ClassName Win32\_Processor | Select-Object DeviceID, NumberOfCores, NumberOfLogicalProcessors
    
    ![Finestra del prompt dei comandi che visualizza l’ID del dispositivo e il numero di core della CPU di un computer.](/tableau/current/it-it/server/it-it/Img/server_hardware_cores-powershell.jpg)
    
    Nell’esempio precedente, il server dispone in totale di 18 core fisici e quindi di 36 core logici.