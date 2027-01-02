---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4590e62365f869453b4c655c4f3bd638e49a6a5abe63a4811db07c1c7774d8bd
title: Disabilitare o abilitare Interpreta i dati per un sito
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/explain_data_enable.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea86c68b7a344a19f27d2dbb59063673f5f362ade6565f26b087aa00e94e39fe
description: Disable or enable Explain Data availability for a Tableau site.
products:
  - Tableau Server
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Disabilitare o abilitare Interpreta i dati per un sito

Interpreta i dati è abilitato per i siti per impostazione predefinita, ma gli amministratori di Tableau possono disabilitarlo.

1. Vai alle impostazioni del sito Generale.
2. (Solo Tableau Server) Nella sezione Web authoring seleziona Consenti agli utenti di modificare le cartelle di lavoro dal proprio browser.
3. Nella sezione Disponibilità di Interpreta i dati seleziona una delle seguenti opzioni:
    
    - Abilita consente agli utenti Creator ed Explorer con le autorizzazioni appropriate di eseguire Interpreta i dati in modalità di modifica. Consente a tutti gli utenti con le autorizzazioni appropriate di eseguire Interpreta i dati quando è abilitato per la modalità di visualizzazione.
    - Disabilita impedisce a tutti gli utenti di eseguire Interpreta i dati o di accedere alle impostazioni di Interpreta i dati nelle cartelle di lavoro.
4. In Tableau Cloud e Tableau Server 2023.3 o versioni successive, per utilizzare Interpreta i dati:
    
    - Nella sezione Disponibilità della Guida ai dati seleziona Mostra. Per maggiori informazioni su Guida ai dati, consulta [Esplorare le dashboard con Guida ai dati](https://help.tableau.com/current/server-linux/it-it/data_guide.htm).