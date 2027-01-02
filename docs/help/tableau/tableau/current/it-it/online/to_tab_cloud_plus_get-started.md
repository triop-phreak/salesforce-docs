---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7aba02cfa25e68e5335a75cbc85f9aa24c7f6cdb3117386a46698038b5a79826
title: Primi passi con Tableau Cloud+
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_tab_cloud_plus_get-started.md
canonical_url: https://help.tableau.com/current/online/it-it/to_tab_cloud_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16f0154a6ebf4729f75d05dd2e92766df8c99d5de9333870ab9f5d375e5c469f
description: Get started with Tableau Cloud+ edition features.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Primi passi con l’edizione Tableau Cloud+

L’edizione Tableau Cloud+ è disponibile per Tableau Cloud. È su misura per l’adozione completa dell’analisi self-service basata sull’intelligenza artificiale. Comprende funzionalità premium su misura per distribuzioni più estese o complesse, come funzionalità di intelligenza artificiale Premium con Tableau Agent, un limite di 50 siti, Release Preview e Premier Success per Tableau Cloud.

L’edizione Tableau Cloud+ include alcune funzionalità da configurare e questo argomento descrive le operazioni da eseguire per ognuna di esse. Alcune sono esclusive di Tableau Cloud+, mentre altre sono condivise con altre edizioni di Tableau Cloud. Per alcune è necessaria la configurazione in Salesforce.

I passaggi iniziali dipendono dal tipo di cliente:

- Nuovi clienti di Tableau
    
    I nuovi clienti di Tableau Cloud devono acquisire familiarità con Tableau Cloud prima di esplorare le funzionalità esclusive dell’edizione Tableau Cloud+. Consulta [Introduzione](https://help.tableau.com/current/online/it-it/to_get_started.htm) e [Informazioni sull’edizione Tableau Cloud+](https://help.tableau.com/current/online/it-it/to_tab_cloud_plus_features.htm) per iniziare, quindi segui la procedura di configurazione descritta di seguito.
- Clienti esistenti di Tableau Cloud
    
    Ai clienti esistenti di Tableau Cloud che eseguono l’aggiornamento a Tableau Cloud+ non sono richieste operazioni particolari per quanto riguarda la “migrazione”. I tuoi siti esistenti vengono mantenuti e non è necessario eseguirne la migrazione, mentre le funzionalità esclusive di Tableau Cloud+ devono essere configurate.

## Configurare Tableau Cloud e Salesforce per le funzionalità di Tableau Cloud+

Per poter utilizzare le seguenti funzionalità di Tableau Cloud+ è necessario configurarle:

- **Tableau Pulse**: [Configurare il sito per Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_set_up.htm) (**Nota:** assicurati di abilitare i riepiloghi delle metriche chiave in Tableau Pulse, descritti nello stesso argomento: [IA in Tableau per Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_set_up.htm#tableau-ai).)
- **Tableau Agent** in Prep, Catalog, e Web authoring: [Attivare l'intelligenza artificiale nel tuo sito Tableau Cloud](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm) per abilitare Tableau Agent.
    
    Per questa funzionalità è richiesta la configurazione su ogni sito Tableau Cloud _e_ in un’organizzazione Salesforce in cui è configurata l’intelligenza artificiale generativa di Einstein. Richiede anche un’istanza di Data 360.
    
    - Ai clienti Tableau Cloud+ che non ne possiedono una viene fornita un’istanza di Data 360.
    - Per coloro che non dispongono di un’edizione Enterprise o di un’organizzazione Salesforce di livello superiore, ne verrà fornita una come parte della licenza di Tableau Cloud+.
- **Data 360**: configura Data 360 impostando un utente amministratore e attivando Data 360 come descritto in [Fase 2. Impostare un utente architect di Data Cloud](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm#setup_dc_permissions).

Le seguenti funzionalità non sono esclusive di Tableau Cloud+, ma forniscono importanti funzionalità aggiuntive nella tua istanza di Tableau Cloud:

- **Data Management**: [Informazioni su Data Management](https://help.tableau.com/current/online/it-it/dm_overview.htm) (fornito con un blocco di risorse. Per maggiori informazioni, consulta [Blocchi di risorse](https://help.tableau.com/current/online/it-it/to_resource_blocks.htm)).
- **Advanced Management**: [Informazioni su Tableau Advanced Management su Tableau Cloud](https://help.tableau.com/current/online/it-it/itm_intro.htm)
- **Tableau Cloud Manager**: consente di gestire più siti di Tableau Cloud tramite TCM. I clienti di Tableau Cloud+ ottengono fino a 50 siti. Per informazioni dettagliate su TCM, consulta [Utilizzare Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/cloud_manager_intro.htm).
- [Premier Success](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/): sfrutta al massimo Tableau con la guida di esperti e una rapida assistenza.
- [eLearning](https://www.tableau.com/it-it/learn/training/elearning): impara a utilizzare Tableau secondo i tuoi ritmi, seguendo corsi online autogestiti.