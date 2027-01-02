---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad85503f9d5ba9de8c1f9fa205eaeb759ecf522402d7141597434023a598e843
title: Ruoli e responsabilità per le misurazioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/blueprint/bp_tableau_admin_roles_responsibilities.md
canonical_url: https://help.tableau.com/current/blueprint/it-it/bp_tableau_admin_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3a4b5adcd94b2697da1ddf75614105b27374ad1d76a879ba4cc6ec5d85e43c1
description: Blueprint guidance on assigning measurement and monitoring responsibilities to admin roles.
---
[Passa al contenuto principale](#main-content)

# Ruoli e responsabilità per le misurazioni

> [!TIP]
> 
> Questo contenuto fa parte di Tableau Blueprint, un framework di valutazione della maturità che ti consente di approfondire e migliorare l’utilizzo dei dati nella tua organizzazione per aumentarne un impatto. Per iniziare il tuo percorso, esegui la [valutazione](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment) (in inglese).

Nella fase di pianificazione iniziale sono stati definiti e assegnati [Ruoli e responsabilità del team di progetto di Tableau](https://help.tableau.com/current/blueprint/it-it/bp_project_team_roles_responsibilities.htm). In base alle dimensioni dell’organizzazione e di quelle della distribuzione, le responsabilità relative alle misurazioni e al monitoraggio possono essere suddivise tra diversi team.

È necessario avere almeno un amministratore di Tableau Server o un amministratore del sito Tableau Cloud. Se la tua organizzazione ha iniziato da poco a usare Tableau o se la distribuzione è piccola, anche una sola persona può occuparsi del monitoraggio e della misurazione, nonché delle attività necessarie per le operazioni quotidiane di organizzazione dei contenuti, delle autorizzazioni e della gestione di utenti e gruppi. Nelle distribuzioni più grandi questi ruoli si concentrano in genere solo sulla piattaforma tecnica e sul monitoraggio delle applicazioni di Tableau Server o Tableau Cloud. Per ulteriori informazioni, consulta la sezione dedicata a [Ruoli e responsabilità per il monitoraggio](https://help.tableau.com/current/blueprint/it-it/bp_administrative_roles_responsibilities.htm).

Quando inizierai a espandere la distribuzione di Tableau sarà necessario delegare la responsabilità di misurare l’utilizzo dei contenuti, il coinvolgimento degli utenti e l’adozione ad altri utenti che comprendono meglio gli obiettivi aziendali, le metriche fondamentali e il traffico e i comportamenti previsti per le rispettive aree. I ruoli di amministratore del sito Tableau e di responsabile di progetto hanno responsabilità amministrative definite. Le responsabilità degli amministratori dei siti riguardano Tableau Server o Tableau Cloud a livello di sito, mentre quelle dei responsabili di progetto sono a livello dei progetti.

<table class="table--plain"><thead><tr><th><p>Ruolo di Tableau</p></th><th><p>Responsabilità di misurazione</p></th></tr></thead><tbody><tr><td><p>Amministratore del sito Tableau</p></td><td><p>Quando i siti hanno l’esigenza di isolare un sottoinsieme di utenti, gruppi e contenuti in Tableau Server, gli amministratori del sito Tableau Server ricorrono a viste amministratore predefinite e personalizzate a livello di sito per misurare il traffico dei contenuti e delle origini dati, le prestazioni e le dimensioni dei contenuti, lo stato del lavoro, il coinvolgimento diretto e indiretto degli utenti e altri comportamenti come ad esempio la frequenza di accesso e i giorni trascorsi dall’ultimo accesso.</p><p>In Tableau Cloud gli amministratori del sito rappresentano il ruolo di amministratore più alto. Gli amministratori del sito Tableau Cloud ricorrono alle viste amministrative predefinite a livello di sito e ad Admin Insights di Tableau Cloud per misurare il traffico relativo ai contenuti e alle origini dati, le prestazioni e le dimensioni dei contenuti, lo stato del lavoro, il coinvolgimento diretto e indiretto degli utenti e altri comportamenti come ad esempio la frequenza di accesso e i giorni trascorsi dall’ultimo accesso.</p></td></tr><tr><td>Responsabile progetto</td><td>Il livello del responsabile di progetto consente a più utenti di accedere a un progetto, ai progetti secondari e a tutte le cartelle di lavoro e alle origini dati di tali progetti. Un responsabile di progetto non deve essere necessariamente un proprietario del progetto o un amministratore. I responsabili di progetto utilizzeranno i contenuti creati con Tableau Server Insights o Tableau Cloud Insights per misurare l’utilizzo dei contenuti e il coinvolgimento degli utenti nei rispettivi progetti.</td></tr></tbody></table>