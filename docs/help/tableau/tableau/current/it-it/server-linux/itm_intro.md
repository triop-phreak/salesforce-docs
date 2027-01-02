---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f6da9b6a687e087055f6407ad6f30c5a34fe5849267da71eaad546f1c8158e43
title: Informazioni su Advanced Management
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/itm_intro.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c42e1fec5624f4f4b99abaceac58bbee07d38778ca95c132c11c5b99a79b2f5
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Informazioni su Tableau Advanced Management su Tableau Server

**Importante:** a partire dal 16 settembre 2024, Advanced Management non sarà più disponibile come opzione aggiuntiva indipendente. Le funzionalità di Advanced Management sono disponibili solo se tale componente è stato acquistato in precedenza oppure se si acquistano determinate edizioni in licenza: Tableau Enterprise, Tableau Cloud+ o Tableau+ Bundle (disponibile per Tableau Cloud) oppure Tableau Enterprise o Tableau Server+ (disponibile per Tableau Server).

Tableau Advanced Management è una raccolta di funzioni che fornisce funzionalità avanzate di sicurezza, gestibilità e scalabilità per Tableau Server. Le funzionalità di Advanced Management sono disponibili con Tableau Enterprise.

Nota: il Advanced Management di Tableau include diverse funzionalità di Tableau Server e due strumenti installati separatamente: lo Tableau Content Migration Tool e lo Tableau Resource Monitoring Tool. Per maggiori informazioni, consulta la [tabella delle funzionalità](#feature_table) più avanti in questo argomento.

## Requisiti per la concessione in licenza di Advanced Management

Advanced Management è concesso in licenza in Tableau Server per distribuzione, in base agli utenti o ai core. In una distribuzione è inclusa un’installazione di Tableau Server di produzione concessa in licenza e due installazioni di Tableau Server non di produzione, sempre concesse in licenza, che supportano l’installazione di produzione. Per ulteriori informazioni sulla distribuzione, consulta la [Documentazione EULA](https://mkt.tableau.com/files/Documentation.pdf?_ga=2.77356117.133433043.1563398594-1734029830.1510592172) (in inglese).

- Advanced Management può essere attivato solo in una distribuzione Tableau Server concessa in licenza. Questo significa che Tableau Server deve essere attivato con un codice valido basato su utenti o su core prima di applicare il codice prodotto di Advanced Management. Per maggiori informazioni su come acquisire le funzionalità di Advanced Management e ottenere il codice prodotto, contatta il responsabile del tuo account.
- Quando il codice prodotto è attivo e abilitato, puoi utilizzare tutte le funzionalità incluse in Advanced Management.
- Quando il codice Product Key di Advanced Management viene rimosso o disattivato, non sarà più possibile utilizzare le funzionalità che richiedono una licenza di Advanced Management valida. Eventuali dati associati non saranno eliminati. Ogni funzionalità potrebbe comportarsi in modo leggermente diverso quando la licenza scade. Per maggiori informazioni sulle singole funzionalità, visita il collegamento nella tabella sottostante.

La seguente tabella elenca le funzionalità incluse che richiedono una licenza di Advanced Management valida:

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Funzionalità</th><th>Descrizione</th><th>Requisiti per l’utilizzo della funzionalità</th><th>Versione</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/it-it/rmt-intro.htm" class="xref">Informazioni su Tableau Resource Monitoring Tool</a></td><td>Offre un’analisi completa dello stato di salute di <span class="mc-variable Variables.ProductName variable">Tableau Server</span>. Con <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> puoi identificare le cause di tempi di caricamento lenti, errori di estrazione e altri problemi critici e affrontare in modo proattivo quelli che influiscono sull’esperienza dell’utente finale.</td><td>L’installazione di <span class="mc-variable Variables.ProductName variable">Tableau Server</span> che stai monitorando deve disporre di una licenza di <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>.</td><td><p>Disponibile nella versione 2019.3 e successive.</p><p>Il supporto per Linux è stato introdotto nella versione 2020.4.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/it-it/cmt-intro.htm" class="xref">Informazioni su Tableau Content Migration Tool</a></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> offre una soluzione semplice per copiare o eseguire la migrazione del contenuto tra i progetti, i siti e le distribuzioni di Tableau Server, Puoi effettuare l’operazione tra progetti su installazioni separate di Tableau Server (ad esempio, tra un’istanza di sviluppo e un’istanza di produzione di Tableau Server) o su una singola installazione di Tableau Server.</td><td><ul><li>Sia l’istanza di Tableau Server di origine (quella da cui sposti il contenuto) che l’istanza di Tableau Server di destinazione (quella in cui sposti il contenuto) devono disporre di una licenza di <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> valida.</li><li>Content Migration Tool deve essere installato in una versione di Microsoft Windows che supporta .NET 4.6.1 (Windows 7 o successivo, Windows Server 2008R2 o successivo).</li></ul></td><td>Disponibile nella versione 2019.3 e successive.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/it-it/activity_log_overview.htm" class="xref">Log attività</a></td><td>Gli eventi del log vengono scritti dal log attività nella cartella dei log di vizportal sul disco rigido locale per ulteriori analisi e controlli.</td><td><p>Tableau Server deve disporre di una licenza di <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> valida.</p></td><td>Disponibile nella versione 2022.3 e successive.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/it-it/server_external_repo.htm" class="xref">Repository esterno di Tableau Server</a></td><td>Consente di distribuire un repository di Tableau Server esterno a Tableau Server. Il repository di Tableau Server è un database PostgreSQL in cui vengono archiviati i dati relativi a tutte le interazioni degli utenti, agli aggiornamenti delle estrazioni e altro ancora.</td><td>L’istanza di Tableau Server che utilizza un repository esterno deve disporre di una licenza di <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>.</td><td><p>Disponibile nella versione 2019.3 e successive.</p><p>- AWS supportato in Tableau Server versione 2019.3 e successive.</p><p>- Azure supportato in Tableau Server versione 2020.4 e successive.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/it-it/server_node_roles.htm" class="xref">Gestione del carico di lavoro attraverso i ruoli dei nodi</a></td><td>Utilizzando i ruoli dei nodi si può configurare la posizione in cui determinati tipi di carichi di lavoro vengono elaborati nell’installazione di Tableau Server. Le funzionalità dei ruoli dei nodi ti consentono di dedicare e scalare le risorse a carichi di lavoro specifici. (ad es. aggiornamenti delle estrazioni, sottoscrizioni).</td><td>Tableau Server deve disporre di una licenza di <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> valida.</td><td>Disponibile nella versione 2019.3 e successive.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/it-it/security_kms.htm" class="xref">Sistema di gestione delle chiavi di Tableau Server</a></td><td>Offre funzionalità aggiuntive per configurare Tableau Server per l’utilizzo di AWS come KMS per la crittografia delle estrazioni.</td><td>Tableau Server deve disporre di una licenza di <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> valida.</td><td><p>Disponibile nella versione 2019.3 e successive.</p><p>- AWS supportato in Tableau Server versione 2019.3 e successive.</p><p>- Azure supportato in Tableau Server versione 2021.1 e successive.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/it-it/server_external_filestore_storage.htm" class="xref">Archivio file esterno di Tableau Server</a></td><td>Consente di utilizzare un sistema NAS (Network Attached Storage) come archivio file. Questo elimina la necessità di eseguire l’archivio file in locale sul sistema Tableau Server</td><td>Tableau Server deve disporre di una licenza di <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> valida.</td><td>Disponibile nella versione 2020.1 e successive.</td></tr><tr><td>Limiti delle risorse di Gestione componenti in background di Tableau</td><td>Tableau Server Resource Limits Manager tiene traccia dell’utilizzo delle risorse in background in relazione ai limiti delle risorse impostati per assicurarsi che i limiti delle risorse vengano applicati correttamente.</td><td>Tableau Server deve disporre di una licenza di <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> valida.</td><td>Disponibile nella versione 2022.1 e successive.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/it-it/server_tsig_overview.htm" class="xref">Gateway indipendente Tableau Server</a></td><td>Gateway indipendente di Tableau Server ti consente di installare un proxy inverso gestito da Tableau Server su un computer distinto. Installa Gateway indipendente nella tua DMZ per garantire la sicurezza dell’installazione del server e di tutti i dati. Gateway indipendente è utilizzabile in un’ampia varietà di configurazioni e può essere ridimensionato per soddisfare le specifiche esigenze di connessione dei client.</td><td>Tableau Server deve disporre di una licenza di <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> valida.</td><td>Disponibile nella versione 2022.1 e successive.</td></tr></tbody></table>

## Attivazione del codice prodotto di Advanced Management

La licenza di Advanced Management viene applicata a un’installazione di Tableau Server e può essere utilizzata per installazioni basate sia su utenti che su core.

Segue una rapida panoramica su come attivare Advanced Management per l’installazione di Tableau Server.

Utilizza l’interfaccia Web di TSM

1. Apri TSM in un browser:
    
    https://<nome-computer-tsm>:8850
2. Fai clic su **Gestione licenze** nella scheda **Configurazione**. Fai clic su **Attiva licenza**.
3. Immetti o incolla il codice prodotto di Advanced Management e fai clic su **Attiva**.
4. Nella pagina di **Registrazione**, immetti i dati nei campi e fai clic su **Registrati**.
5. Segui le istruzioni e riavvia Tableau Server dopo il completamento della registrazione.
    
    **Nota:** se si tratta di una nuova installazione di Tableau Server e applichi una chiave di Advanced Management prima di applicare il codice prodotto di Tableau Server, verrà visualizzato un errore. Tuttavia, puoi continuare l’installazione e applicare il codice prodotto di Tableau Server seguendo la stessa procedura descritta sopra.

Utilizzare la CLI di TSM

1. Apri un prompt dei comandi come amministratore su un nodo del cluster di Tableau Server.
2. Esegui il seguente comando con il codice prodotto di Advanced Management per attivare la licenza:
    
    `tsm licenses activate -k <server-management-add-on-product key>`
    
    **Nota:** se si tratta di una nuova installazione di Tableau Server, esegui il comando due volte: la prima con il codice prodotto di Tableau Server, quindi con il codice prodotto di Advanced Management.
3. Applica le modifiche e riavvia il server:
    
    `tsm pending-changes apply`

### Chi può farlo

Solo gli amministratori del server possono attivare i codici di licenza del Advanced Management.

## Altri articoli in questa sezione