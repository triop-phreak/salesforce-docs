---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6295f6e9307c75c4c7264f5a59dd3d6fe6cabde89b53de37f74727398b04bc81
title: Attivare IA in Tableau per il tuo sito
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/setup_tabAI_site_setting.md
canonical_url: https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 86224f64943c7d3446192c305802baded2bdb1d5d303424712d23c47eff3bc53
description: Turn on AI in Tableau for your Tableau Cloud site.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Attivare l'intelligenza artificiale nel tuo sito Tableau Cloud

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

IA in Tableau rende disponibili affidabili funzionalità di intelligenza artificiale generativa nell’intera piattaforma Tableau.IA in Tableau può migliorare la tua analisi dei dati suggerendoti le fasi per pulire i dati nei flussi di Tableau Prep, creando i calcoli per i flussi di Tableau Prep o durante la generazione di visualizzazioni, consigliandoti domande interessanti per esplorare i tuoi dati, riassumendo le metriche chiave, creando visualizzazioni convincenti direttamente dai tuoi insiemi di dati e aiutandoti a esplorare e raccogliere informazioni dettagliate nelle dashboard.

IA in Tableau si basa sull’intelligenza artificiale generativa ed eredita [Einstein Trust Layer](https://help.tableau.com/current/tableau/it-it/tableau_gai_einstein_trust_layer.htm) e i controlli di sicurezza.Per maggiori informazioni su IA in Tableau, consulta [AI in Tableau](https://help.tableau.com/current/tableau/it-it/about_tableau_gai.htm).Per informazioni di carattere generale sull’intelligenza artificiale generativa di Einstein, consulta [Informazioni sull’intelligenza artificiale generativa di Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5) nella Guida di Salesforce.

Questo argomento include procedure per quattro scenari diversi e illustra i passaggi necessari per configurare l’intelligenza artificiale per l’utilizzo in Tableau Cloud in ciascuno di questi scenari.I passaggi da seguire dipendono da cosa stai cercando di fare:

- **Prova l’IA gratuitamente**: se sei già un cliente Tableau Cloud, ma non disponi di Tableau+, puoi avviare una versione di prova di 60 giorni che include alcune funzionalità di Tableau Agent.Per maggiori informazioni, consulta [Provare Tableau Agent in un sito esistente](#Try-AI-Discover).
- **Clienti della versione di prova:** se stai provando l'intelligenza artificiale in Tableau con una versione di prova, consulta le istruzioni riportate più avanti in questo argomento: [Attivare IA in Tableau con una versione di prova in un nuovo sito Tableau Cloud](#GenAI_trial).
- **Clienti di Tableau Pulse:** gli amministratori di Tableau Cloud possono attivare riepiloghi di approfondimenti e una migliore corrispondenza semantica per Domande e risposte della funzione Chiedi in Tableau Pulse.Per maggiori dettagli, consulta [IA in Tableau per Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#tableau-ai-in-tableau-pulse).
- **Tableau Cloud+ e clienti di Tableau+:** i clienti di Tableau Cloud+ e di Tableau+ possono configurare Tableau Agent in Pulse, nonché altre funzionalità di intelligenza artificiale generativa e Tableau Agent.Queste funzionalità richiedono ulteriori fasi di configurazione in Salesforce e sono descritte in [Configurare i siti Tableau Cloud per l'intelligenza artificiale](#GenAI_config_SF_Tab).

**Accesso a Tableau Agent in altre applicazioni**

- **Tableau Desktop** (versione 2025.1 e successive): gli utenti che effettuano l’accesso a un sito Tableau Cloud con Tableau Cloud+ o Tableau+ con IA abilitata potranno accedere a Tableau Agent e configurare le impostazioni per Tableau Agent nelle dashboard (versione 2026.2.4 e successive).Per maggiori dettagli, consulta [Creare viste ed esplorare i dati con Tableau Agent](https://help.tableau.com/current/pro/desktop/it-it/desktop_einstein.htm) nella Guida di Tableau Desktop e Web authoring.
- **Tableau Prep** (versione 2025.2 e successive): gli utenti connessi a un sito Tableau Cloud con Tableau+ e con l’intelligenza artificiale abilitata potranno pulire e trasformare i dati con il Web authoring di Tableau Prep accedendo a Tableau Agent in Tableau Prep Builder e in Tableau Cloud.Per maggiori dettagli su questa funzionalità, consulta [Creare flussi di Tableau Prep con Tableau Agent](https://help.tableau.com/current/prep/it-it/prep_einstein.htm) nella Guida di Tableau Prep.
- **Tableau Server** (versione 2025.3 e successive): utilizza Tableau Agent quando ti connetti a Tableau Server con l’intelligenza artificiale abilitata.Per ulteriori informazioni sulla configurazione sull'uso di Tableau Agent con Tableau Server, consulta [Attivare AI nel sito Tableau Server](https://help.tableau.com/current/server/it-it/sites_gai_server.htm).

## Prerequisiti per abilitare l'intelligenza artificiale in Tableau Cloud

**Nota**: IA in Tableau non è disponibile per gli utenti di Government Cloud.

I clienti di Tableau Cloud hanno a disposizione alcune opzioni per configurare l'intelligenza artificiale generativa nei loro siti.Le fasi necessarie dipendono dalle funzionalità a cui hai accesso e che desideri utilizzare.

- Le funzionalità di Tableau Pulse, come i riepiloghi delle informazioni dettagliate e una corrispondenza semantica migliore per Domande e risposte della funzione Chiedi, devono essere attivate nelle impostazioni del sito di Tableau Cloud, ma non richiedono l'accesso a un'organizzazione Salesforce.
- Tableau Agent in Pulse deve essere attivato nelle impostazioni del sito Tableau Cloud e richiede anche una connessione a un’organizzazione Salesforce.Per maggiori informazioni, consulta [Configurare i siti Tableau Cloud per l'intelligenza artificiale](#GenAI_config_SF_Tab) e [IA in Tableau per Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#tableau-ai).
- Per utilizzare l’IA generativa con altre funzionalità, come il Web authoring di Tableau Cloud, Tableau Prep e Tableau Catalog, è necessario disporre di Tableau Cloud+ o di Tableau+ ed è richiesta la configurazione sia in Tableau che in Salesforce.Per istruzioni, consulta [Configurare i siti Tableau Cloud per l'intelligenza artificiale](#GenAI_config_SF_Tab).Per attivare IA in Tableau per queste funzionalità, è necessario quanto segue:
    
    - Un sito Tableau Cloud con Tableau Cloud+ o Tableau+.Per maggiori informazioni, consulta [Informazioni sull’edizione Tableau Cloud+](https://help.tableau.com/current/online/it-it/to_tab_cloud_plus_features.htm) o [Informazioni su Tableau+ Bundle](https://help.tableau.com/current/online/it-it/to_tab_plus_features.htm)
    - Un'organizzazione Salesforce con configurazione dell'intelligenza artificiale generativa Einstein.Quando acquisti Tableau Cloud+ o Tableau+, ti viene fornita un’organizzazione Salesforce se non ne possiedi già una, ma sarà necessario configurarla per l’intelligenza artificiale generativa di Einstein.Le istruzioni riportate di seguito ti guideranno in questa operazione.
    - Un'istanza Data Cloud.Quando acquisti Tableau Cloud+ o Tableau+ ti viene fornita un’istanza di Data Cloud, se non ne possiedi già una.
    - Le autorizzazioni e le credenziali appropriate per Tableau e Salesforce.Sono spiegate di seguito.
    
    Per istruzioni complete consulta [Configurare i siti Tableau Cloud per l'intelligenza artificiale](#GenAI_config_SF_Tab) riportato di seguito.

### Autorizzazioni e credenziali per la connessione a Tableau e Salesforce

Per connettere la tua organizzazione Salesforce al tuo sito Tableau, ti serviranno le credenziali utente con i seguenti ruoli e autorizzazioni:

- **Tableau**: _ruolo amministratore del sito Tableau Cloud (Explorer o Creator)._.Per maggiori informazioni sull'impostazione di questo ruolo e le relative autorizzazioni, consulta [Impostare i ruoli sul sito degli utenti](https://help.tableau.com/current/online/it-it/users_site_roles.htm).
- **Salesforce**: _autorizzazione del profilo Personalizza applicazione_.Per maggiori informazioni su questa autorizzazione, consulta [User capabilities with 'Customize Application' Profile permission](https://help.salesforce.com/s/articleView?id=000386451&type=1) nella Guida online di Salesforce.
    
    Se quando tenti di connetterti alla tua organizzazione Salesforce viene visualizzato l’errore “API\_CURRENTLY\_DISABLED: L’API è disabilitata per questo utente”, controlla il profilo utente in Sistema > Autorizzazioni di sistema e assicurati che la casella di controllo API abilitata sia selezionata.

**Nota**: quando l’organizzazione Salesforce viene predisposta per i clienti di Tableau Cloud+ o Tableau+, all’utente amministratore creato dovrebbe già essere assegnata l’autorizzazione Personalizza applicazione.Per maggiori informazioni su questa autorizzazione, consulta [Custom Permissions](https://help.salesforce.com/s/articleView?id=sf.custom_perms_overview.htm&type=5) e [Grant Permissions on Custom Settings](https://help.salesforce.com/s/articleView?id=sf.cs_grant_permission.htm&type=5) nella Guida online di Salesforce.

## Configurare i siti Tableau Cloud per l'intelligenza artificiale

Per sfruttare appieno l'intelligenza artificiale generativa in Tableau, devi apportare modifiche alla configurazione sia in Salesforce che nel sito Tableau Cloud.Si tratta di un processo che prevede più fasi e di seguito viene spiegato come farlo.Queste opzioni sono disponibili per i clienti Tableau.

In breve, la configurazione comprende due parti principali: l'impostazione dell'intelligenza artificiale generativa di Einstein in Salesforce e quindi la sua configurazione nel sito Tableau Cloud.

**Nota**: se esiste già un'istanza di Salesforce con Tableau+, dovrai collaborare con l'amministratore Salesforce per garantire la corretta configurazione dell'organizzazione Salesforce.Dopo che l'amministratore di Salesforce ha completato la configurazione dell'organizzazione Salesforce, può fornire un set di credenziali per un utente Salesforce con le autorizzazioni richieste all'amministratore di Tableau.L'amministratore di Tableau può quindi utilizzare tali credenziali per abilitare la connessione per IA in Tableau e l'organizzazione Salesforce.

Ecco uno schema di queste fasi, seguito da istruzioni dettagliate:

- Configurare l'intelligenza artificiale generativa di Einstein in Salesforce:
    
    [Fase 1. Attivare l’organizzazione Salesforce](#GenAI_activate_SForg).
    
    [Fase 2. Impostare un utente architect di Data Cloud](#setup_dc_permissions).
    
    [Fase 3. Attivare Data Cloud](#GenAI_enable_DC).
    
    [Fase 4. Configurare l'organizzazione Salesforce](#configure_SF_org).

- [Configurare IA in Tableau](#GenAI_config_Tab)

### Configurare l'intelligenza artificiale generativa di Einstein in Salesforce

Per configurare l'intelligenza artificiale generativa Einstein per la tua organizzazione Salesforce, procedi come segue.

#### Fase 1. Attivare l’organizzazione Salesforce

Una volta completato l'acquisto, Salesforce invierà un invito via e-mail per attivare la nuova organizzazione Salesforce se non ne possiedi già una.L'attivazione eseguirà il provisioning della tua organizzazione Salesforce e finalizzerà la creazione dell'utente dell'organizzazione Salesforce.

**Nota**: se hai fornito un’organizzazione Salesforce esistente, collabora con l’amministratore Salesforce per attivare Data Cloud e l’intelligenza artificiale generativa Einstein.Se la tua organizzazione è configurata come organizzazione complementare Data Cloud One, dovrai eseguire le fasi di configurazione dell’intelligenza artificiale generativa nell’organizzazione a cui è connessa.Per maggiori informazioni, consulta il contenuto di [Data Cloud One](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one.htm&type=5) nella Guida di Salesforce.

#### Fase 2. Impostare un utente architect di Data Cloud

Per attivare Data Cloud, è necessario disporre dell'insieme di autorizzazioni Architect Data Cloud.Se non vedi Configurazione di Data Cloud nel menu di configurazione, completa i passaggi descritti in questa sezione.In caso contrario, passa alla sezione successiva per attivare Data Cloud.

Per ulteriori informazioni sugli insiemi di autorizzazioni di Data Cloud, consulta [Insiemi di autorizzazioni standard di Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5) (in inglese) nella Guida di Salesforce.

![Il menu di configurazione di Salesforce.](/tableau/current/it-it/online/it-it/Img/tab_gai_data_cloud_setup2.png)

##### Aggiungere l'insieme di autorizzazioni Architect Data Cloud a un utente

1. Nell'angolo in alto a destra, seleziona l'icona Configura![Icona dell'ingranaggio di configurazione di Salesforce](/tableau/current/it-it/online/it-it/Img/tab_gai_sf_setup_icon_19x20.png).
2. Seleziona Configura dal menu a discesa.
    
    ![Opzione del menu di configurazione di Salesforce.](/tableau/current/it-it/online/it-it/Img/tab_gai_data_cloud_setup3.png)
3. Nella casella Ricerca rapida, digita Utenti, quindi seleziona **Utenti** dai risultati.
    
    ![Il menu di configurazione Utenti](/tableau/current/it-it/online/it-it/Img/tab_gai_sf_setup_users.png)
4. Nella pagina Utenti, seleziona l'utente che deve disporre delle autorizzazioni Data Cloud.Fai clic sul Nome utente, Alias o Nome utente per aprire e modificare il profilo utente.
    
    ![Pagina con l'elenco di utenti amministratori in Salesforce.](/tableau/current/it-it/online/it-it/Img/tab_gai_sf_setup_user_list.png)
5. Per visualizzare gli insiemi di autorizzazioni assegnati all'utente, nella pagina del Profilo utente passa il mouse su Assegnazioni degli insiemi di autorizzazioni, quindi seleziona Modifica assegnazioni.Se all'utente è già assegnato l'insieme di autorizzazioni Atchitect Data Cloud o Amministrazione del marketing Data Cloud, viene visualizzato nei primi cinque insiemi di autorizzazioni.
    
    ![](/tableau/current/it-it/online/it-it/Img/tab_gai_sf_setup_user_permissions.png)
6. Nella pagina Insiemi di autorizzazioni, seleziona l'autorizzazione Architect Data Cloud in Insiemi di autorizzazioni disponibili quindi seleziona la freccia Aggiungi per aggiungerlo agli Insiemi di autorizzazioni abilitate.Quindi seleziona Salva.
    
    ![La pagina Insiemi di autorizzazioni in Salesforce.](/tableau/current/it-it/online/it-it/Img/tab_gai_sf_setup_add_permissions.png)

Ora dovresti visualizzare Configurazione di Data Cloud nel menu Configurazione.

![Menu Configurazione di Salesforce con l'opzione di menu Configurazione di Data Cloud evidenziata](/tableau/current/it-it/online/it-it/Img/tab_gai_data_cloud_setup.png)

#### Fase 3. Attivare Data Cloud

Abilita Data Cloud nell'organizzazione Salesforce di cui è stato effettuato il provisioning.Gli utenti devono avere l'insieme di autorizzazioni Architect Data Cloud assegnato per abilitare Data Cloud.Per ulteriori informazioni sulla configurazione di Data Cloud in Salesforce, consulta [Impostare e attivare Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5) (in inglese) nella Guida di Salesforce.

1. Accedi alla tua organizzazione Salesforce in Salesforce.
2. Nell'angolo in alto a destra, seleziona l'icona Configura![Icona dell'ingranaggio di configurazione di Salesforce](/tableau/current/it-it/online/it-it/Img/tab_gai_sf_setup_icon.png).
3. Seleziona Configurazione di Data Cloud nel menu a discesa.Se non visualizzi questa opzione, i tuoi utenti potrebbero non avere le autorizzazioni Data Cloud configurate.In tal caso, segui i passaggi in [Fase 2. Impostare un utente architect di Data Cloud](#setup_dc_permissions).
    
    ![Menu Configurazione di Salesforce con l'opzione di menu Configurazione di Data Cloud evidenziata](/tableau/current/it-it/online/it-it/Img/tab_gai_data_cloud_setup.png)
4. Nella pagina Configurazione di Data Cloud, nell'angolo in basso a destra, seleziona Inizia per iniziare il provisioning del Data Cloud della tua organizzazione.L'operazione può richiedere alcuni minuti.
    
    ![Pagina di configurazione di Data Cloud nell'organizzazione Salesforce.](/tableau/current/it-it/online/it-it/Img/tab_gai_sf_setup_datacloud.png)

Il processo avviene automaticamente.Una volta completato, la tua pagina sarà simile a quella riportata di seguito.

![Schermata di benvenuto in Data Cloud una volta completata la configurazione iniziale.](/tableau/current/it-it/online/it-it/Img/tab_gai_sf_setup_datacloud2.png)

#### Fase 4. Configurare l'organizzazione Salesforce

Configura la tua organizzazione Salesforce per attivare l'intelligenza artificiale generativa Einstein.La configurazione di Data Cloud deve essere completata prima di poter attivare Einstein Trust Layer, configurare il mascheramento dei dati e attivare la raccolta e l'archiviazione dei dati di intelligenza artificiale generativa di Einstein.

Devi eseguire le seguenti operazioni:

- Attiva l'intelligenza artificiale generativa di Einstein per sincronizzare Einstein e Data Cloud e utilizzare le funzionalità di intelligenza artificiale generativa.
- Imposta Einstein Trust e configurare il mascheramento dei dati per le informazioni di identificazione personale (PII).
- (facoltativo) Attiva la raccolta e l'archiviazione dei dati di Einstein per archiviare i dati di feedback e controllo dell'intelligenza artificiale generativa di Einstein in Data Cloud.

Per maggiori informazioni, consulta [Impostazione di AI generativa Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5) nella Guida di Salesforce.

##### Attivare Einstein

1. Nella tua organizzazione Salesforce, se non ti trovi già nelle pagine di Configurazione, seleziona l'icona Configurazione![Icona dell'ingranaggio di configurazione di Salesforce](/tableau/current/it-it/online/it-it/Img/tab_gai_sf_setup_icon.png) nell'angolo in alto a destra della pagina.Quindi seleziona Configura dal menu a discesa.
2. Nella casella Ricerca rapida della configurazione, digita Configurazione di Einstein, quindi seleziona Configurazione di Einstein dai risultati.
    
    ![](/tableau/current/it-it/online/it-it/Img/tab_gai_sf_setup_einstein.png)
3. Abilita Attiva Einstein.

![Finestra di dialogo Configurazione di Einstein con opzioni per abilitare l'intelligenza artificiale generativa di Einstein, Trust e Auditing](/tableau/current/it-it/online/it-it/Img/tab_gai_sf_einstein_setup.png)

##### Attivare Einstein Trust Layer

Einstein Trust Layer identifica e maschera le informazioni sensibili nei prompt prima di inviarle al modello linguistico di grandi dimensioni (LLM).Einstein Trust Layer utilizza il mascheramento dei dati per proteggere i dati sensibili, come le informazioni di identificazione personale (PII), dall’esposizione a LLM esterni.Completa questa fase per rafforzare la fiducia nella tua intelligenza artificiale generativa e personalizzare i controlli sulla privacy dei dati integrati nell’esperienza utente finale.

**Nota**: la configurazione di Data Cloud deve essere completata prima di poter attivare Einstein Trust Layer e configurare il mascheramento dei dati.

1. Nella pagina Impostazione Einstein, nella sezione Configura impostazioni di Einstein Trust Layer, seleziona Vai ad Einstein Trust Layer.
2. Nella pagina Einstein Trust Layer attiva Mascheramento dei dati agli LLM e imposta le opzioni di mascheramento per la tua organizzazione.
    
    ![Pagina delle impostazioni di Einstein Trust Layer e mascheramento PII.](/tableau/current/it-it/online/it-it/Img/tab_gai_sf_setup_trust_pii.png)
    
    ![](/tableau/current/it-it/online/it-it/Img/tab_gai_sf_setup_trust_pii_2.png "Impostazioni del mascheramento PII di Einstein Trust Layer.")

##### Attivare la raccolta e l’archiviazione dei dati di intelligenza artificiale generativa di Einstein

Monitora l'uso dell'intelligenza artificiale generativa nella tua organizzazione Salesforce e assicurati che l'uso dell'intelligenza artificiale sia conforme alle tue policy di sicurezza, privacy, governance e normative relative all'intelligenza artificiale.Questa funzionalità può consumare crediti di Data Cloud.Per maggiori informazioni consulta [Utilizzo di IA in Tableau](https://help.tableau.com/current/tableau/it-it/tableau_gai_usage.htm).

**Nota**: la configurazione di Data Cloud deve essere completata prima di poter attivare la raccolta e l'archiviazione dei dati di intelligenza artificiale generativa di Einstein.

1. Nella casella Ricerca rapida della configurazione, digita Audit di Einstein, quindi seleziona Configurazione di audit, analisi e monitoraggio di Einstein dai risultati.
    
    ![Casella di ricerca rapida della configurazione dell'organizzazione di Salesforce per la ricerca della pagina di feedback di Einstein.](/tableau/current/it-it/online/it-it/Img/tab_gai_sf_setup_feedback.png)
2. Nella pagina Configurazione di audit, analisi e monitoraggio di Einstein, attiva Controllo e feedback.Potrebbero essere necessarie alcune ore prima che i dati di controllo dell'intelligenza artificiale generativa di Einstein siano disponibili in Data Cloud.
    
    ![Pagina di feedback di Einstein nell'organizzazione Salesforce.](/tableau/current/it-it/online/it-it/Img/tab_gai_sf_setup_feedback2.png)

### Configurare IA in Tableau

Per attivare la funzionalità di intelligenza artificiale generativa per funzionalità specifiche in Tableau Cloud, segui le procedure riportate di seguito.Per alcune funzionalità, puoi scegliere di attivarlo per un singolo gruppo di utenti o per tutti gli utenti del sito.Per maggiori informazioni, consulta [Attivare IA in Tableau per gli utenti in un gruppo](#AI_user_groups).

**Nota:** questa funzionalità utilizza l’intelligenza artificiale generativa, basata su Einstein Trust Layer. I tuoi dati rimangono protetti e al sicuro grazie ai controlli dei dati e della privacy perfettamente integrati nell’esperienza utente. Per maggiori informazioni, consulta [Einstein Trust Layer](https://help.tableau.com/current/tableau/it-it/tableau_gai_einstein_trust_layer.htm).

1. Accedi a Tableau Cloud come amministratore del sito.
2. Nel sito in cui desideri attivare le funzioni di intelligenza artificiale generativa seleziona Impostazioni.
3. (Facoltativo) Nella sezione Impostazioni IA per funzionalità seleziona il menu Azioni![Menu Azioni.](/tableau/current/it-it/online/it-it/Img/tab_gai_site_setting_actions_menu_24x13.png), quindi seleziona Attiva accanto a Tableau Pulse: riepiloga informazioni dettagliate sulle metriche chiave e Tableau Pulse: corrispondenze semantiche più precise per le informazioni dettagliate in qualsiasi lingua quando si pongono domande.Queste funzionalità non richiedono un'organizzazione Salesforce.
4. Accedi alla tua organizzazione Salesforce.
    
    - Seleziona Connettiti a Salesforce.
    - Nella pagina Login |Salesforce (Accesso | Salesforce) immetti le credenziali utente Salesforce per la tua organizzazione Salesforce.
        
        - All’ID utente deve essere assegnata l'autorizzazione Profilo Personalizza applicazione.Per maggiori informazioni, consulta [User capabilities with 'Customize Application' Profile permission](https://help.salesforce.com/s/articleView?id=000386451&type=1) nella Guida online di Salesforce.
        - Nella tua organizzazione Salesforce deve essere attivata l'intelligenza artificiale generativa Einstein.
        
        ![Pagina di accesso di Salesforce con i campi per nome utente e password e un pulsante blu di accesso.](/tableau/current/it-it/online/it-it/Img/tab_gai_site_login_sf.png)
    - Nella pagina Consenti l’accesso, seleziona Consenti.
    - Dopo esserti connesso correttamente all'organizzazione Salesforce, puoi anche modificare, testare o eliminare la connessione secondo necessità.
        
        ![Impostazione del sito IA in Tableau che mostra la sezione di connessione.](/tableau/current/it-it/online/it-it/Img/tab_gai_site_setting_agent_cloud_connect.png)
5. Per ogni funzionalità di IA in Tableau che desideri attivare, seleziona il menu Azioni, quindi seleziona Attiva![Menu Azioni](/tableau/current/it-it/online/it-it/Img/tab_gai_site_setting_actions_menu.png).Seleziona una delle seguenti funzionalità:
    
    - Tableau Agent in Pulse: scopri informazioni dettagliate più approfondite grazie all’analisi conversazionale: consente agli utenti di esplorare gruppi di metriche utilizzando Tableau Agent in Pulse.Tableau Agent in Pulse utilizza algoritmi statistici per esaminare le metriche raggruppate e trovare informazioni dettagliate pertinenti, interessanti e adatte per l’analisi.Per maggiori informazioni su questa funzionalità, consulta [Configurare il sito per Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau).
        
        **Nota:** Domande e risposte avanzate (Scopri) è stato rinominato in Tableau Agent in Pulse.La funzionalità rimane la stessa.È cambiato solo il nome.
    - Tableau Agent nell’ambiente di creazione: consente di creare visualizzazioni o di completare attività per tuo conto tramite un’interfaccia utente conversazionale: consente agli utenti di creare visualizzazioni e di elaborare e comprendere calcoli con l’aiuto di Tableau Agent nel Web authoring di Tableau Cloud e in Tableau Desktop (versione 2025.1 e successive).Per maggiori informazioni su Tableau Agent, consulta [Esplorare i dati con Tableau Agent](https://help.tableau.com/current/online/it-it/web_author_einstein.htm).
    - Tableau Agent nelle dashboard: fornisce riepiloghi e informazioni dettagliate sulla dashboard e consente agli utenti di porre domande sui loro dati mediante linguaggio naturale: consente agli utilizzatori delle dashboard di ottenere rapidamente una panoramica o informazioni dettagliate sulle proprie dashboard, nonché di eseguire query sull’origine dati sottostante per porre domande sui propri dati.Gli autori delle dashboard possono controllare l’accesso a queste funzionalità e configurare i fogli di lavoro e le informazioni dettagliate da includere.Per maggiori informazioni, consulta [Tableau Agent nelle dashboard](https://help.tableau.com/current/pro/desktop/it-it/dashboard_narratives_overview.htm).
        
        **Nota**: Tableau Agent nelle dashboard richiede che gli utenti dispongano delle funzionalità delle autorizzazioni Accesso all’IA e Query sui dati completi per tutte le cartelle di lavoro in cui desiderano utilizzare Tableau Agent.L’autorizzazione Query sui dati completi garantisce che l’agente abbia accesso ai dati sottostanti necessari per il suo funzionamento.In qualità di amministratore, puoi anche configurare un’opzione per consentire agli utenti di richiedere le autorizzazioni di accesso direttamente in Tableau Agent.Per maggiori informazioni, consulta [Consentire agli utenti di richiedere le autorizzazioni per accedere a Tableau Agent nelle dashboard](#request_permissions) e [Autorizzazioni](https://help.tableau.com/current/online/it-it/permissions.htm#DashboardAgent).
    - Tableau Agent in Tableau Prep: suggerisce fasi per la pulizia e la trasformazione dei tuoi dati: consente agli utenti di pulire i propri dati, creare campi calcolati e generare flussi con l’aiuto di Tableau Agent.Questa funzionalità è disponibile nel Web authoring di Tableau Prep, in Tableau Cloud e in Tableau Prep Builder (versione 2025.2 e successive).Per maggiori informazioni su Tableau Agent in Tableau Prep, consulta [Creare flussi di Tableau Prep con Tableau Agent](https://help.tableau.com/current/prep/it-it/prep_einstein.htm).
    - Tableau Agent in Tableau Catalog: consente di creare bozze di descrizioni delle risorse: consente agli utenti di generare automaticamente descrizioni per origini dati, cartelle di lavoro e tabelle.Per ulteriori informazioni sull’intelligenza artificiale generativa in Tableau Catalog, consulta [Gestire i contenuti Web](https://help.tableau.com/current/pro/desktop/it-it/qs_content_page.htm).
    - Tableau Knowledge: gestisci e ottimizza le informazioni aziendali per migliorare l’accuratezza degli agenti IA: usa Tableau Knowledge per creare grafici delle conoscenze connessi che combinano contenuti attendibili di Tableau Cloud (cartelle di lavoro, origini dati, fogli) con il contesto e le preferenze di business dell’organizzazione.Per maggiori informazioni, consulta Informazioni su Tableau Knowledge.
        
        ![Sezione delle impostazioni del sito IA in Tableau con l’elenco delle funzionalità IA disponibili.](/tableau/current/it-it/online/it-it/Img/tab_gai_site_setting_agent_264.1.png)

#### Attivare IA in Tableau per gli utenti in un gruppo

Puoi attivare le funzionalità di IA in Tableau per un singolo gruppo di utenti o per tutti gli utenti del sito.Attualmente questa opzione è disponibile per alcune funzionalità selezionate di Tableau Agent in Pulse e per le funzionalità di Tableau Agent nell’ambiente di creazione e Tableau Agent in Tableau Prep.Per informazioni su come creare un gruppo di utenti per queste funzionalità IA in Tableau, consulta [Creare un gruppo e aggiungere gli utenti](https://help.tableau.com/current/online/it-it/to_add_users_groups.htm).

1. In IA in Tableau seleziona il menu Azioni![Menu Azioni.](/tableau/current/it-it/online/it-it/Img/tab_gai_site_setting_actions_menu_24x13.png)per la funzionalità in cui desideri impostare l’accesso di gruppo.
2. Se la funzionalità non è attivata, seleziona Attiva.
3. Seleziona di nuovo il menu Azioni![Menu Azioni.](/tableau/current/it-it/online/it-it/Img/tab_gai_site_setting_actions_menu_24x13.png), quindi seleziona Seleziona gruppo di utenti.
    
    ![Seleziona il menu Azioni gruppo utenti.](/tableau/current/it-it/online/it-it/Img/tab_gai_site_setting_actions_group_menu.png)
4. Nella finestra di dialogo Seleziona gruppo di utenti, seleziona un singolo gruppo di utenti, quindi fai clic su Applica.Solo gli utenti di questo gruppo di utenti potranno accedere a Tableau Agent per l'area di funzionalità selezionata.Tutti gli altri utenti potrebbero essere in grado di fare clic sull'icona di Tableau Agent, ma riceveranno un errore di autorizzazione.
    
    ![Finestra di dialogo Seleziona gruppo di utenti.](/tableau/current/it-it/online/it-it/Img/tab_gai_site_setting_select_user_groups.png)
5. Fai clic su Salva nella parte superiore della pagina per salvare le impostazioni del sito.

#### Consentire agli utenti di richiedere le autorizzazioni per accedere a Tableau Agent nelle dashboard

Per utilizzare Tableau Agent nelle dashboard, gli utenti devono disporre di entrambe le autorizzazioni Accesso all’IA e Query sui dati completi concesse per la cartella di lavoro.Puoi consentire agli utenti che aprono Tableau Agent senza queste autorizzazioni di richiederle direttamente dalla vista dashboard.Se la funzionalità è abilitata, l’utente visualizzerà un’opzione Richiedi accesso quando apre Tableau Agent in una dashboard.Un’e-mail di richiesta di accesso viene inviata al proprietario del contenuto o al proprietario del progetto, che può quindi concedere le autorizzazioni necessarie.

1. Accedi al tuo sito Tableau Cloud come amministratore del sito.
2. Nel riquadro di navigazione, seleziona Impostazioni.
3. Nella scheda Generale scorri fino alla sezione Richiedi l’accesso per le funzionalità IA.
4. Seleziona la casella di controllo per Consenti agli utenti di richiedere le autorizzazioni Accesso all’IA e Query sui dati completi.
    
    ![Finestra di dialogo Impostazioni sito per abilitare l’opzione Richiedi accesso per le funzionalità IA.](/tableau/current/it-it/online/it-it/Img/tab_gai_dashboard_site_settings_request_access.png)
5. Nella parte superiore o inferiore della pagina Impostazioni, seleziona Salva.

## Attivare IA in Tableau con una versione di prova in un nuovo sito Tableau Cloud

Puoi testare IA in Tableau in un nuovo sito Tableau registrandoti per una versione di prova gratuita di Tableau Cloud.Per iniziare la tua prova, [compila il modulo di registrazione](https://www.tableau.com/it-it/products/trial) oppure contatta il tuo account executive.Dopo la registrazione, avrai accesso al nuovo sito Tableau Cloud.

Come utente della versione di prova, la maggior parte della configurazione viene impostata automaticamente.Sebbene le richieste siano gratuite durante la versione di prova, potrebbero essere applicati dei limiti al numero di richieste che puoi effettuare all'ora.

La versione di prova del nuovo sito Tableau Cloud include le seguenti funzionalità di IA in Tableau.

- Tableau Agent in Pulse.I riepiloghi delle informazioni dettagliate di Tableau Pulse e la corrispondenza semantica di Tableau Pulse quando si pongono domande non richiedono Tableau+, quindi non è necessario un sito di prova per attivare tali funzionalità.
- Funzioni di Tableau Agent in Web authoring, Tableau Desktop (versione 2025.1 e successive) e Tableau Prep Builder (versione 2025.2 e successive).
- Tableau Agent nelle dashboard.

Le seguenti funzioni e opzioni non sono disponibili durante l’utilizzo dell’esperienza della versione di prova:

- Tableau Agent in Tableau Catalog
- Tableau Knowledge
- Mascheramento dei dati personalizzato
- Audit trail in Data Cloud

> [!TIP]
> 
> **Suggerimento:** non puoi aggiungere una versione di prova di tutte le funzionalità di IA in Tableau a in sito Tableau esistente.Tuttavia, puoi provare Tableau Agent in Pulse in un sito esistente.Per maggiori informazioni, consulta [Provare Tableau Agent in un sito esistente](#Try-AI-Discover).

Per iniziare a utilizzare l'IA in Tableau, completa le seguenti fasi:

1. Accedi alla versione di prova del tuo sito Tableau Cloud come amministratore del sito.
2. Seleziona Impostazioni.
3. Nella sezione IA in Tableau, Impostazioni IA per funzionalità, seleziona il menu Azioni, quindi seleziona Attiva![Menu Azioni](/tableau/current/it-it/online/it-it/Img/tab_gai_site_setting_actions_menu.png).
    
    **Nota**: per alcune funzionalità, puoi scegliere di attivarlo per un singolo gruppo di utenti o per tutti gli utenti del sito.Per maggiori informazioni, consulta [Attivare IA in Tableau per gli utenti in un gruppo](#AI_user_groups).
    
    ![Pagina delle impostazioni del sito IA in Tableau in cui è possibile attivare le funzionalità IA per il sito di prova.](/tableau/current/it-it/online/it-it/Img/tab_gai_admin_trials_264.1.png)
4. Seleziona una delle seguenti funzionalità:
    
    - Riepiloghi informazioni dettagliate di Tableau Pulse: riepiloga le informazioni chiave per le metriche seguite dagli utenti: consente agli utenti di visualizzare riepiloghi personalizzati delle proprie informazioni dettagliate e ottenere una rapida panoramica dei cambiamenti più significativi delle metriche.Per maggiori informazioni sull’intelligenza artificiale generativa in Tableau Pulse, consulta [AI in Tableau AI per Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#tableau-ai-in-tableau-pulse).
    - Corrispondenza semantica di Tableau Pulse: ottieni corrispondenze più precise per le informazioni dettagliate in qualsiasi lingua per Domande e risposte: consente agli utenti di ottenere i migliori risultati semantici quando utilizzano Domande e risposte per esplorare una singola metrica, in qualsiasi lingua.Per maggiori informazioni su questa funzionalità, consulta [Attivare corrispondenze semantiche migliori per Domande e risposte in Tableau](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#turn-on-better-semantic-matches-for-ask-qa-in-tableau).
    - Tableau Agent in Pulse: scopri informazioni dettagliate più approfondite grazie all’analisi conversazionale: consente agli utenti di esplorare gruppi di metriche utilizzando Tableau Agent in Pulse e di trovare informazioni dettagliate pertinenti, interessanti e che vale la pena approfondire.Per maggiori informazioni su questa funzionalità, consulta [Configurare il sito per Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau).
    - Tableau Agent nell’ambiente di creazione: consente di creare visualizzazioni o di completare attività per tuo conto tramite un’interfaccia utente conversazionale: consente agli utenti di creare visualizzazioni e di elaborare e comprendere calcoli con l’aiuto di Tableau Agent.Per ulteriori informazioni su Tableau Agent nel Web authoring di Tableau Cloud, consulta [Esplorare i dati con Tableau Agent](https://help.tableau.com/current/online/it-it/web_author_einstein.htm).
    - Tableau Agent nelle dashboard: fornisce riepiloghi e informazioni dettagliate sulla dashboard e consente agli utenti di porre domande sui loro dati mediante linguaggio naturale: consente agli utilizzatori delle dashboard di ottenere rapidamente una panoramica o informazioni dettagliate sulle proprie dashboard, nonché di eseguire query sull’origine dati sottostante per porre domande sui propri dati.Gli autori delle dashboard possono controllare l’accesso a queste funzionalità e configurare i fogli di lavoro e le informazioni dettagliate da includere.Per maggiori informazioni, consulta [Tableau Agent nelle dashboard](https://help.tableau.com/current/pro/desktop/it-it/dashboard_narratives_overview.htm).Devi prima consentire l’attivazione di questa funzionalità.
        
        **Nota**: Tableau Agent nelle dashboard richiede che gli utenti dispongano delle funzionalità delle autorizzazioni Accesso all’IA e Query sui dati completi per tutte le cartelle di lavoro in cui desiderano utilizzare Tableau Agent.L’autorizzazione Query sui dati completi garantisce che l’agente abbia accesso ai dati sottostanti necessari per il suo funzionamento.Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/online/it-it/permissions.htm#DashboardAgent).
    - Tableau Agent in Tableau Prep: suggerisce fasi per la pulizia e la trasformazione dei tuoi dati: consente agli utenti di utilizzare Tableau Agent per pulire i dati, creare campi calcolati e generare flussi.Questa funzionalità è disponibile nel Web authoring di Tableau Prep, in Tableau Cloud e in Tableau Prep Builder (versione 2025.2 e successive).Per maggiori informazioni su Tableau Agent in Tableau Prep, consulta [Creare flussi di Tableau Prep con Tableau Agent](https://help.tableau.com/current/prep/it-it/prep_einstein.htm).
5. Passa a una cartella di lavoro o a una dashboard di Tableau o a un flusso di Tableau Prep e seleziona l’icona ![Icona di Tableau Agent.](/tableau/current/it-it/online/it-it/Img/tab_gai_desktop_agent_icon.png) di Tableau Agent per aprire il riquadro Tableau Agent e digitare una richiesta.In Tableau Prep Builder, per visualizzare l’icona gli utenti devono aver effettuato l’accesso al sito Cloud dopo aver attivato IA in Tableau.

**Importante**: per utilizzare IA in Tableau nel sito di produzione dopo la scadenza della versione di prova, dovrai acquistare Tableau Cloud+ o Tableau+, connetterti a un’organizzazione Salesforce in cui sia configurata l’IA generativa Einstein e completare le fasi di configurazione descritte in precedenza in questo argomento.

## Provare Tableau Agent in un sito esistente

Puoi provare Tableau Agent in Pulse in un tuo sito Tableau esistente con l’impostazione del sito Prova l’IA.Questa versione di prova gratuita ha una durata di 60 giorni ed è limitata a Tableau Agent in Pulse.Per maggiori informazioni, consulta [Provare Tableau Agent in Pulse](https://help.tableau.com/current/online/it-it/tableau_gai_trial.htm).Tableau Agent in Pulse era noto in precedenza come Domande e risposte avanzate (Scopri).

> [!TIP]
> 
> **Suggerimento:** provare l’IA per siti Tableau esistenti non fornisce l’accesso a Tableau Agent per il Web authoring o le dashboard.Per provare altre funzionalità di IA in Tableau, devi registrarti per una nuova versione di prova di Tableau Cloud.Per maggiori informazioni, consulta [Attivare IA in Tableau con una versione di prova in un nuovo sito Tableau Cloud](#GenAI_trial).

Se non disponi di Tableau+, ma hai un sito Tableau Cloud esistente, puoi provare Tableau Agent con l’impostazione del sito Prova l’IA.

Puoi provare le seguenti funzionalità di IA in Tableau:

- Tableau Agent in Pulse
- Tableau Agent in Tableau Prep (versione 2026.3.1 e successive)

Questa versione di prova gratuita ha una durata di 60 giorni ed è limitata solo a queste funzionalità di Tableau Agent.Tableau Agent in Pulse era noto in precedenza come Domande e risposte avanzate (Scopri).Per maggiori informazioni, consulta [Provare Tableau Agent in Pulse](https://help.tableau.com/current/online/it-it/tableau_gai_trial.htm).Per maggiori informazioni su Tableau Agent in Tableau Prep, consulta [Provare Tableau Agent in Prep gratuitamente](https://help.tableau.com/current/prep/it-it/prep_einstein.htm#try-tableau-agent-in-prep-for-free).

### Avviare la versione di prova

**Nota**: prima di avviare la versione di prova di Tableau Pulse, assicurati che sia già configurato nel tuo sito.Per informazioni su come attivare Tableau Pulse, consulta [Configurare il sito per Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_set_up.htm).

Non è possibile sospendere la versione di prova dopo l’avvio.L’avvio della versione di prova attiva automaticamente Tableau Agent in Pulse e Tableau Agent in Tableau Prep per il tuo sito.Puoi disattivare singole funzionalità una volta avviata la versione di prova.Tuttavia, la versione di prova continuerà a essere attiva per l’intera durata di 60 giorni.

1. Nel riquadro di navigazione di Tableau Cloud, seleziona Impostazioni.
2. In IA in Tableau > Prova l’IA seleziona Avvia la versione di prova gratuita.
3. Nella parte superiore della pagina delle impostazioni, seleziona Salva.
    
    ![Impostazione del sito IA in Tableau per provare l’IA gratuitamente.](/tableau/current/it-it/online/it-it/Img/tab_gai_admin_try_AI.png "tab_gai_admin")

Non è necessaria alcuna ulteriore configurazione per la versione di prova.IA in Tableau si basa sull’intelligenza artificiale generativa di Einstein in Salesforce, ma non hai bisogno di connettere il sito Tableau a Salesforce per la durata della versione di prova.La versione di prova si connette automaticamente a un’organizzazione Salesforce condivisa.

### Limitare la versione di prova a utenti specifici

Per impostazione predefinita, Tableau Agent in Tableau Pulse e Tableau Prep è disponibile per tutti gli utenti del tuo sito.Se desideri che solo un sottoinsieme degli utenti possa testare Tableau Agent in Tableau Prep, puoi limitare l’accesso a gruppi di utenti specifici.

1. Nel riquadro di navigazione di Tableau Cloud, seleziona Impostazioni.
2. In IA in Tableau > Impostazioni IA per funzionalità, seleziona il menu Azioni (...) per la tua funzionalità.
3. Seleziona Accesso utente.
4. Seleziona i gruppi di utenti di cui limitare l’accesso, quindi seleziona Applica.
    
    ![Finestra di dialogo Seleziona gruppo di utenti.](/tableau/current/it-it/online/it-it/Img/tab_gai_site_setting_select_user_groups.png)
5. Nella parte superiore della pagina delle impostazioni, seleziona **Salva**.