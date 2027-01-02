---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 000731e5a5421c1e4b5536e5bddf91d2fbb91d9f68a6fb7edaf996b9f69b4705
title: Ruoli e responsabilità per il monitoraggio
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/blueprint/bp_administrative_roles_responsibilities.md
canonical_url: https://help.tableau.com/current/blueprint/it-it/bp_administrative_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fcd386d84370b49661802cac63d5c6d9331ef77498aa9bd931ff869908f2e76c
description: Blueprint guidance on assigning monitoring roles and responsibilities across the Tableau project team.
---
[Passa al contenuto principale](#main-content)

# Ruoli e responsabilità per il monitoraggio

> [!TIP]
> 
> Questo contenuto fa parte di Tableau Blueprint, un framework di valutazione della maturità che ti consente di approfondire e migliorare l’utilizzo dei dati nella tua organizzazione per aumentarne un impatto. Per iniziare il tuo percorso, esegui la [valutazione](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment) (in inglese).

Nella fase di pianificazione iniziale sono stati definiti e assegnati [Ruoli e responsabilità del team di progetto di Tableau](https://help.tableau.com/current/blueprint/it-it/bp_project_team_roles_responsibilities.htm). Questi stessi ruoli avranno responsabilità di monitoraggio specifiche nelle rispettive aree tecnologiche. È necessario avere almeno un amministratore di Tableau Server o un amministratore del sito Tableau Cloud.

<table class="table--plain"><thead><tr><th><p>Ruolo degli amministratori di Tableau</p></th><th><p>Responsabilità di monitoraggio</p></th></tr></thead><tbody><tr><td><p>Amministratore di Tableau Server</p></td><td><p>L’amministratore di Tableau Server si occupa del monitoraggio dello stato generale del server, compresi i modelli di utilizzo, lo stato dei processi (attivo/inattivo/in failover), lo stato dei lavori (riuscito/non riuscito), lo spazio su disco e i contenuti inutilizzati. <br></p></td></tr><tr><td><p>Amministratore del sito Tableau Cloud</p></td><td><p>Gli amministratori del sito Tableau Cloud curano il monitoraggio del provisioning delle licenze, dei modelli di utilizzo, dell’attività di Tableau Bridge, dello stato dei lavori (riuscito/non riuscito), l’utilizzo dello spazio e i contenuti inutilizzati.</p></td></tr></tbody></table>

In base alle dimensioni dell’organizzazione e al grado di specializzazione dei ruoli, le responsabilità relative al monitoraggio di Tableau dall’esterno possono essere centralizzate o suddivise tra diversi team. In una grande organizzazione ciascuno dei ruoli elencati qui di seguito può essere ricoperto da una persona, mentre nelle organizzazioni più piccole una singola persona può ricoprire più ruoli. L’importante non è il numero di persone, ma il fatto che ciascun ruolo si occupi del monitoraggio della propria area.

<table class="table--plain"><colgroup><col style="width: 130px;"><col></colgroup><thead><tr><th><p>Nome del ruolo</p></th><th><p>Responsabilità di monitoraggio</p></th></tr></thead><tbody><tr><td><p>Amministratore di sistema</p></td><td><p>L’amministratore di sistema monitora l’infrastruttura di Tableau Server e l’utilizzo delle risorse (processore, memoria, disco) o la disponibilità e l’attività del pool di Tableau Bridge. <br></p></td></tr><tr><td><p>Amministratore dei database</p></td><td><p>L’amministratore del database si occupa dell’infrastruttura del database monitorando l’utilizzo delle risorse e fornisce assistenza nella modellizzazione, nella strutturazione e nell’ottimizzazione delle origini dati che si connettono a Tableau.<br></p></td></tr><tr><td><p>Amministratore della sicurezza e della conformità</p></td><td><p>Il responsabile della sicurezza e della conformità verifica il rispetto delle politiche di sicurezza e protezione dei dati dell’azienda e dei requisiti normativi esterni, come quelli relativi agli account, alle password e alle informazioni personali.</p></td></tr><tr><td><p>Amministratore di rete</p></td><td><p>L’amministratore di rete monitora la comunicazione e la connettività di rete, anche per quanto riguarda SSL, VPN, Tableau Bridge e le reti mobili per accedere a Tableau.</p></td></tr><tr><td><p>Amministratore dei client</p></td><td><p>L’amministratore dei client monitora l’installazione del software client, anche per quanto riguarda le versioni, i driver dei database, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Prep Builder, Tableau Mobile e Tableau Bridge.</p></td></tr><tr><td><p>Amministratore delle soluzioni mobili</p></td><td><p>L’amministratore delle soluzioni mobili monitora l’installazione, l’utilizzo e le versioni dell’app Tableau Mobile.</p></td></tr></tbody></table>

Indipendentemente dalle dimensioni della distribuzione, la responsabilità relativa alle prestazioni è condivisa tra amministratori e utenti, quindi il monitoraggio e la misurazione sono ugualmente importanti per il successo di tutti.

- Per quanto riguarda Tableau Server, un amministratore di sistema può occuparsi dell’hardware e del sistema operativo solo utilizzando piattaforme di monitoraggio aziendali, mentre gli amministratori di Tableau Server potranno monitorare le condizioni di Tableau Server e seguire le metriche fondamentali delle applicazioni. Gli amministratori del sito Tableau Server o i responsabili di progetto misureranno le metriche dei contenuti nei siti o progetti, con potenziali conseguenze significative sulle prestazioni del sistema e sulla sua stabilità. Fino al momento in cui le responsabilità di misurazione dei contenuti e del coinvolgimento vengono delegate agli amministratori del sito o ai responsabili di progetto, queste metriche devono essere monitorate e misurate dall’amministratore di Tableau Server.
- Per quanto riguarda Tableau Cloud, l’amministratore del sito di Tableau Cloud monitorerà le metriche a livello di applicazione. Gli amministratori del sito o i responsabili di progetto misureranno le metriche relative ai contenuti nei rispettivi siti o progetti, avvalendosi di Admin Insights e delegando le responsabilità. Fino a quando le responsabilità relative alla misurazione dei contenuti e al coinvolgimento vengono delegate ai responsabili di progetto, queste metriche devono essere monitorate e misurate dall’amministratore del sito Tableau Cloud.

Per ulteriori informazioni sulle metriche relative ai contenuti e al coinvolgimento, consulta la sezione [Misurazione del coinvolgimento e dell’adozione degli utenti di Tableau](https://help.tableau.com/current/blueprint/it-it/bp_measure_user_engagement.htm).