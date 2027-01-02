---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ae902d3db6f3175b8e08ede4d42890a98c81399df32b7a8da929b40ed3a90a7
title: Cos’è un sito
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/sites.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/sites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ee34e0305297c691360d7827b8d08ba83436820ede7d207a6356497c72204ff
description: Understand what a site is and multi-tenancy in Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Cos’è un sito

Probabilmente hai l’abitudine di usare il termine _sito_ per indicare "un insieme di computer collegati" o come forma breve di "sito Web". In Tableau-speak, usiamo "sito" per indicare una serie di utenti, gruppi e contenuti (cartelle di lavoro, origini dati) isolati da qualsiasi altro gruppo e contenuto sulla stessa istanza di Tableau Server. Un altro modo per spiegarlo è dire che Tableau Server supporta la multi-tenancy, consentendo agli amministratori dei server di crearvi siti per più insiemi di utenti e contenuti.

Tutti i contenuti del server sono pubblicati, accessibili e gestiti a seconda del server. Ogni sito ha il proprio URL e il proprio insieme di utenti (anche se ogni utente del server può essere aggiunto a più siti). Il contenuto di ogni sito (progetti, cartelle di lavoro e origini dati) è completamente separato da quello di altri siti.

Se sei un amministratore del server nella distribuzione Tableau Server, puoi ottenere maggiori informazioni sui siti, quando utilizzarli (al posto dei progetti) e molto altro consultando la pagina [Panoramica dei siti](https://help.tableau.com/current/server/it-it/sites_intro.htm "Apre l’argomento in una nuova scheda del browser") nella sezione **Gestisci il server**.

**Nota:** questo articolo è relativo alla configurazione dei siti nelle distribuzioni Tableau Server. Per Tableau Cloud, consulta [Attività e ruolo dell’amministratore del sito](https://help.tableau.com/current/online/it-it/to_site_startup.htm "In questo modo viene aperta la Guida di Tableau Cloud in una nuova scheda del browser.").

## Attività dell’amministratore del sito

Se il ruolo del sito dell’amministrazione del server fornisce un accesso illimitato all’intera distribuzione Tableau Server, i ruoli del sito dell’amministratore del sito forniscono un accesso illimitato o con lievi limitazioni a livello del sito. Le differenze tra creator amministratore del sito ed explorer amministratore del sito sono presenti a livello di connessione dei dati e di accesso alle pubblicazioni. Entrambi i ruoli del sito consentono l’amministrazione del sito stesso e la gestione degli utenti del sito. Per maggiori informazioni, consulta [Impostare i ruoli sul sito degli utenti](https://help.tableau.com/current/server-linux/it-it/users_site_roles.htm).

Sebbene un amministratore del server possa lavorare sia a livello di server che di sito, è bene distinguere i due livelli di attività. L’amministratore del sito in genere è responsabile della creazione e gestione del contesto che consente agli utenti Tableau di pubblicare, condividere, gestire e connettersi alle origini dei dati e alla cartelle di lavoro nell’organizzazione. Inoltre, le attività dell’amministratore del sito includono una delle seguenti (ed entrambi i ruoli del sito consentono di accedere a questo livello):

- Creazione di gerarchie di progetti per organizzare le origini dati e le cartelle di lavoro del sito.
    
    Può includere la delega della gestione a livello del progetto per i responsabili del progetto.
- Creazione di gruppi e assegnazione di autorizzazioni che consentono agli utenti di accedere esclusivamente al contenuto di cui hanno bisogno.
- Aggiunta e rimozione di utenti, assegnazione dei ruoli del sito.
    
    Questa impostazione è consentita per impostazione predefinita in un sito. Un amministratore del server può tuttavia limitare l’accesso al solo livello di server.
- Gestione delle pianificazioni di estrazione e sottoscrizione del sito.
- Monitoraggio dell’attività del sito.

Per maggiori informazioni sulla distinzione tra l’amministratore del server e l’amministratore del sito, consulta [Accesso a livello di amministratore ai siti](https://help.tableau.com/current/server-linux/it-it/sites_intro.htm#admin-access-sites) nella sezione **Gestisci il server**.

## Passaggi per la creazione del tuo sito

Nella tabella seguente viene mostrata una sequenza di passaggi per creare un sito, insieme ai collegamenti agli argomenti in cui puoi ottenere maggiori informazioni. È possibile completare i passaggi in qualsiasi ordine sensato secondo le tue necessità.

Prima di eseguire i passaggi per configurare il sito, tuttavia, ti consigliamo di investire un po' di tempo per leggere gli articoli presenti in questa sezione, conoscere l’autenticazione dei siti, i ruoli del sito, i progetti e le autorizzazioni. L’ideale sarebbe stilare un piano per i progetti, i gruppi e la strategia complessiva per le autorizzazioni. Configura quindi alcuni progetti e aggiungi un insieme di utenti preliminare per testare il piano e risolvere i problemi prima di aggiungere gli altri utenti. Puoi cambiare molte impostazioni del sito dopo che i tuoi utenti hanno iniziato a lavorare con il sito, ma prova ad entrare con l’intenzione di ridurre al minimo le modifiche di post-produzione.

<table class="simple-table" style="width: 90%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 33%;"><col style="width: 67%;"></colgroup><tbody><tr><td><p><strong>Pianificare</strong></p></td><td><p>Per integrare i consigli illustrati al di sopra della tabella, fai una panoramica del funzionamento dei componenti del sito consultando la pagina <a href="https://help.tableau.com/current/server-linux/it-it/site_admin_planning.htm" class="xref">Pianificazione di un sito</a>.</p></td></tr><tr><td><strong>Configurare l’accesso</strong></td><td><p>Collabora con l’amministratore del server per determinare il modo in cui gli utenti accedono al sito e configura il sito in modo appropriato.</p><p>Se, ad esempio, il server è configurato per l’accesso Single Sign-On tramite SAML, puoi configurare l’autenticazione SAML anche a livello del sito.</p></td></tr><tr><td><strong>Creare progetti e la struttura delle autorizzazioni</strong></td><td><p>I progetti consentono di organizzare il contenuto, delegare la gestione del contenuto a livello di progetto e gestire le autorizzazioni in modo efficace. Per iniziare, consulta <a href="https://help.tableau.com/current/server-linux/it-it/projects.htm" class="xref">Utilizzare i progetti per gestire l’accesso ai contenuti</a>.</p></td></tr><tr><td><strong>Aggiungere utenti</strong><p>&nbsp;</p></td><td><p>Determina gli utenti autorizzati ad accedere al sito. Vedi <a href="https://help.tableau.com/current/server-linux/it-it/sites_addusers.htm" class="xref">Aggiungere utenti a un sito</a>.</p></td></tr><tr><td><strong>Portare i dati in <span class="mc-variable Variables.ProductName variable">Tableau Server</span></strong></td><td><p>Dopo aver creato i progetti e la struttura delle autorizzazioni, designa gli utenti approvati per la pubblicazione e la gestione delle origini dati esaminate nei progetti appropriati del sito.</p><p>In alcune organizzazioni, gli individui utilizzano molteplici ruoli di Tableau. Gli amministratori dei siti in genere sono gli amministratori dei dati. Ciò significa che creano, pubblicano e gestiscono le connessioni dati di Tableau. In qualità di amministratore del sito, assicurati di disporre del ruolo di creator amministratore del sito.</p><p>Dopo la pubblicazione del contenuto nel sito, puoi mantenere le informazioni di connessione (credenziali, token di accesso) e pianificare gli aggiornamenti. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/schedule_add.htm" class="xref">Aggiornare i dati in base a una pianificazione</a>.</p></td></tr><tr><td><strong>Analizzare l’utilizzo e le prestazioni del sito</strong><p>&nbsp;</p></td><td><p>Monitora l’utilizzo, le prestazioni e altre metriche. Consulta <a href="https://help.tableau.com/current/server-linux/it-it/adminview.htm" class="xref">Viste amministrative </a>.</p></td></tr></tbody></table>