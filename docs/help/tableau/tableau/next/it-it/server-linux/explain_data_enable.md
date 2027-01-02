---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b1b1eebce7e01f6498e5e106bd4641c1124e6117d36a19fa5884c3b43fff3ee
title: Disabilitare o abilitare Interpreta i dati per un sito
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/explain_data_enable.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f3f2f3141f17174c52662fb96de0c02205db7a7e3b71e40dde0a1f462a10857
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
    
    - Nella sezione Disponibilità della Guida ai dati seleziona Mostra. Per maggiori informazioni su Guida ai dati, consulta [Esplorare le dashboard con Guida ai dati](https://help.tableau.com/v0.0/server-linux/it-it/data_guide.htm).