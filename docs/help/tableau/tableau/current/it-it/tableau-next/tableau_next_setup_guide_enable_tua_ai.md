---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8403c4712e6fc9411bebd3ceccc94fda2712a8f94089b1caf3eb4ffde1ffbf83
title: Fase 4. Abilitare le funzionalità IA di Tableau Next
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/tableau-next/tableau_next_setup_guide_enable_tua_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/it-it/tableau_next_setup_guide_enable_tua_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d2460a8c10224a79d6e722b889b193c3c39915ee14a361fad5c98ae452e5e087
description: "Step 4 of Tableau Next setup: enable Tableau Next AI features and Agentforce for Analytics."
products:
  - Tableau Next
---
[Passa al contenuto principale](#main-content)

# Fase 4. Abilitare le funzionalità IA di Tableau Next

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

**Chi esegue questa fase?** Amministratore Tableau Next, Amministratore Slack

**Informazioni su questa fase:** sebbene siano facoltative, queste funzionalità sono parte integrante di Tableau Next.

## Configurare Agentforce for Analytics

**Perché:** Agentforce for Analytics include diverse funzioni utili. Data Pro ti aiuta a creare e perfezionare campi calcolati in Tableau Next. Semantic Model Curation rende più semplice ottenere suggerimenti sulle relazioni e creare relazioni in Semantica Tableau. Concierge: Analytics Q&A ti consente di porre domande per esplorare i tuoi dati nel riquadro Agentforce, nella pagina dei dettagli di una metrica o in una vista dashboard. Per una panoramica più approfondita di Agentforce for Analytics e della sua configurazione, consulta [Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_ai.htm) nella Guida di Tableau Next.

Questa fase è composta da quattro parti.

Come fare

### Attivare Agentforce for Analytics

1. Da Imposta, nella casella Ricerca veloce, digita `Tableau Next` e seleziona Funzioni Tableau Next.
2. Attiva Agentforce for Analytics.
3. Attivare le funzionalità degli agenti:
    
    1. Concierge: Analytics Q&A: include l’agente secondario Analisi dei dati
    2. Data Pro - Creazione di modelli semantici: include l’agente secondario Data Pro - Preparazione e modellazione
    3. Ispettore: avvisi proattivi: include l’agente secondario Gestione avvisi basati sui dati

### Creare un agente con il modello di Analytics e visualizzazione

Per l’amministratore Tableau Next è sufficiente creare questo agente una sola volta.

1. Aggiungi l’insieme di autorizzazioni all’utente amministratore Tableau Next.
    
    1. Da Imposta, nella casella Ricerca veloce, digita e seleziona Utenti.
    2. Seleziona un utente e fai clic su Assegnazioni dell’insieme di autorizzazioni.
    3. Fai clic su Modifica assegnazioni.
    4. Seleziona un insieme di autorizzazioni di Tableau Next per tale utente. Per informazioni sugli insiemi di autorizzazioni di Tableau Next, consulta [Assegnare insiemi di autorizzazioni Data 360 e Tableau Next agli utenti](https://help.tableau.com/current/tableau-next/it-it/tableau_next_setup_guide_configure_data_cloud.htm#Assign).
    5. Seleziona l’insieme di autorizzazioni Architetto Data Cloud e fai clic su Aggiungi.
    6. Seleziona l’insieme di autorizzazioni Amministratore Tableau Next e fai clic su Aggiungi.
    7. Salva.
2. Crea un agente di Analytics e visualizzazione e aggiungi gli agenti secondari Analisi dei dati e Cura del modello semantico.
    
    1. Da Imposta, nella casella Ricerca veloce, digita Agente e seleziona Agenti Agentforce.
    2. Fai clic su Nuovo agente.
    3. Seleziona Crea da un modello, seleziona il modello Analytics e visualizzazione, quindi fai clic su Avanti.
    4. Esamina gli agenti secondari e le azioni dell’agente forniti con il modello.
    5. Aggiungi agenti secondari:
        
        1. Analisi dei dati: include l’azione Analizza dati
        2. Data Pro - Preparazione e modellazione: include le azioni Crea campo calcolato e Crea modello di dati semantico
        3. Gestione avvisi dati: include l’azione Crea avviso dati
        
        Gli agenti secondari che hai aggiunto saranno assegnati all’agente e verranno visualizzati nel riquadro Subagents (Agenti secondari) del Generatore Agentforce.
    6. Fai clic su Avanti.
    7. Definisci le impostazioni dell’agente, ad esempio i [messaggi di sistema](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm) e [le impostazioni della lingua](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm). Queste impostazioni determinano il comportamento degli agenti e il modo in cui si presentano nelle conversazioni.
    8. Seleziona un’origine dati per verificare le risposte dell’agente con l’azione Rispondi alle domande con Knowledge, quindi fai clic su Crea. Per maggiori informazioni, consulta [Assegnare una libreria di dati all’agente](https://help.salesforce.com/s/articleView?id=ai.agent_setup_data_sources.htm).
    9. Verifica l’agente nel Generatore Agentforce per confermare che funzioni come previsto e [soddisfi gli standard di sicurezza](https://help.salesforce.com/s/articleView?id=ai.service_agent_secure_actions.htm).
    10. Quando è tutto pronto, [attiva l’agente](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm).
3. Crea un nuovo insieme di autorizzazioni o un nuovo profilo per l’accesso all’agente.
    
    Puoi creare insiemi di autorizzazioni o profili per controllare quali utenti possono accedere al nuovo agente di Analytics e visualizzazione. Se disponi già di un insieme di autorizzazioni adatto all’agente di Analytics e visualizzazione, non è necessario crearne uno nuovo.
    
    Per creare un nuovo insieme di autorizzazioni:
    
    1. Da Imposta, nella casella Ricerca veloce, digita e quindi seleziona Insiemi di autorizzazioni.
    2. Fai clic su Nuovo.
    3. Immetti le informazioni dell’insieme di autorizzazioni.
    4. Aggiungi le autorizzazioni e le impostazioni necessarie all’insieme di autorizzazioni. Per maggiori informazioni, consulta [Creare insiemi di autorizzazioni](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm) e [Configurare le autorizzazioni e l’accesso negli insiemi di autorizzazioni](https://help.salesforce.com/s/articleView?id=platform.perm_sets_permissions_access.htm) nella Guida di Salesforce.
4. Concedi l’accesso all’agente.
    
    1. Da Imposta, nella casella Ricerca veloce, digita `Agents`, quindi seleziona Agenti Agentforce.
    2. Nella pagina di configurazione degli agenti Agentforce, fai clic sul nome del tuo agente per aprire la relativa pagina Dettagli.
    3. Nella pagina Dettagli agente, seleziona la scheda Accesso agente.
    4. La scheda Accesso agente viene visualizzata solo per gli agenti dipendente Agentforce.
    5. In Insiemi di autorizzazioni con accesso agente, fai clic su Aggiungi.
    6. Cerca l’insieme di autorizzazioni che hai creato nella fase precedente.
    7. Fai clic su Aggiungi.

L’agente verrà assegnato agli insiemi di autorizzazioni selezionati. Ora puoi visualizzare l’accesso aggiornato nella scheda Accesso agente.

Per maggiori informazioni, consulta [Gestire l’accesso agli agenti dipendente](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm). Per l’elenco completo delle funzionalità agentiche, incluse le funzionalità facoltative di livello semantico, consulta la sezione Attivare Agentforce for Analytics in [Configurare Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm).

Una volta completate queste fasi, gli utenti possono selezionare un agente e scegliere il nuovo agente Agentforce in Tableau Next.

![Il menu a discesa Einstein Copilot è aperto e nel menu Seleziona agente la voce Analytics e visualizzazione è evidenziata.](/tableau/current/it-it/tableau-next/it-it/Img/tabnext_select_agent.png)

Ulteriori informazioni: [Configurare Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)

## Abilitare l’intelligenza artificiale semantica

Perché: è necessaria per la modellazione con assistenza IA in Semantica Tableau, che include l’azione Creare un campo calcolato con Agentforce.

Come fare

1. In Tableau Next, fai clic su Amministrazione, quindi su Impostazioni.
2. Nella pagina Generale abilita una o più delle seguenti funzionalità:
    
    - AI integrata semantica: accelera e semplifica la creazione e la manutenzione del modello semantico.
    - Ottimizzazione AI modello semantico (beta): consente controlli automatici sui modelli di dati semantici per rilevare le opportunità di ottimizzazione. Questo strumento evidenzia i problemi con risoluzioni guidate per migliorare la qualità e l’affidabilità del modello per gli agenti e l’analisi basati sull’IA.
    - Generatore descrizioni semantiche AI (beta): crea bozze di descrizioni per le entità del modello semantico con l’IA. Descrizioni accurate migliorano l’accuratezza delle risposte degli agenti. Assicurati di esaminare e modificare i suggerimenti prima di salvare.
    - Calibrazione domande e risposte (beta): puoi accedere a questo strumento nel menu di Tableau Next per testare le domande in Concierge e quindi verificare e calibrare i risultati.

## Il gioco è fatto!

Congratulazioni! Hai configurato Tableau Next con funzionalità agentiche avanzate per l’analisi nel flusso di lavoro.

_Passa a_ [Fase 5. Configurare e gestire Slack e i riepiloghi delle informazioni dettagliate sulle metriche](https://help.tableau.com/current/tableau-next/it-it/tableau_next_setup_guide_slack_insights.htm)

## Risorse

- [Configurare Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)
- [Creare un agente da un modello di agente dipendente Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm)
- [Creare un campo calcolato con Einstein](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_calc_fields_create_ai.htm)
- [Suggerimenti di relazioni](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- Concierge: Analytics Q&A in Tableau Next: [limitazioni](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_limitations.htm) e [procedure consigliate](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_bp.htm)
- [Gestire l’accesso agli agenti dipendente](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm)