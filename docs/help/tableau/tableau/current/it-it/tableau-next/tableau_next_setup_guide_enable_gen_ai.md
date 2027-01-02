---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 92579bcbaebca99e862aa6fc9c746382df725178055f196264f1ef78c6a2edbe
title: Fase 3. Abilitare l’intelligenza artificiale generativa
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/tableau-next/tableau_next_setup_guide_enable_gen_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/it-it/tableau_next_setup_guide_enable_gen_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6427e981a036a9e9670f27db950a40078c1193ef27950615f18ffe1c5c482ca7
description: "Step 3 of Tableau Next setup: enable generative AI and Einstein Trust Layer."
products:
  - Tableau Next
---
[Passa al contenuto principale](#main-content)

# Fase 3. Abilitare l’intelligenza artificiale generativa

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

**Chi esegue questa fase?** Amministratore Salesforce

**Informazioni su questa fase:** sebbene non sia necessario, molte funzionalità fondamentali di Tableau Next utilizzano l’intelligenza artificiale. Questa fase è necessaria se prevedi di utilizzare l’agente Analytics, Data Pro, Concierge o la modellazione con assistenza IA oppure se prevedi di acquisire dati di feedback e di controllo.

**Nota:** questa fase è facoltativa ma altamente consigliata per il funzionamento ottimale di Tableau Next.

## Configurare l’intelligenza artificiale generativa Einstein

**Perché:** attiva Einstein per utilizzare le funzionalità di intelligenza artificiale generativa in Salesforce.

Come fare

1. Da Imposta, nella casella Ricerca veloce, digita Impostazione Einstein e seleziona Impostazione Einstein.
2. Abilita Attiva Einstein.

**Nota:** se non riesci a trovare Impostazione Einstein, assicurati che la tua organizzazione soddisfi i prerequisiti per tutte le funzionalità di intelligenza artificiale generativa che prevedi di utilizzare. Per ulteriore assistenza, contatta il tuo responsabile account Salesforce.

Ulteriori informazioni: [IA generativa Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_enable.htm)

## Configurare Einstein Trust Layer

**Perché:** Einstein Trust Layer garantisce privacy e sicurezza per le funzionalità dell’intelligenza artificiale.

Come fare

1. Da Imposta, nella casella Ricerca veloce, digita `Einstein`, quindi seleziona Einstein Trust Layer. La pagina di configurazione di Trust Layer include due schede, una per il mascheramento dei dati LLM e una per la sicurezza e la protezione dei contenuti.
2. Il mascheramento dei dati è abilitato per impostazione predefinita. Nella scheda Mascheramento dei dati, abilita il mascheramento dei dati, se è disattivato, per consentire a Einstein Trust Layer di rilevare e mascherare i dati sensibili. Per comprendere le diverse opzioni disponibili per il mascheramento dei dati, rivedi il contenuto nella parte superiore della pagina. È possibile attivare e disattivare singole entità o categorie. Perché le modifiche abbiano effetto potrebbero essere necessari alcuni minuti. Il mascheramento dei dati è disabilitato per gli agenti.

## Attivare la raccolta e l’archiviazione dei dati di intelligenza artificiale generativa di Einstein

**Perché:** questa operazione è necessaria per salvare i dati di feedback e controllo.

Come fare

1. Da Imposta, nella casella Ricerca veloce, digita `Einstein Audit`, quindi seleziona Impostazione controllo, analytics e monitoraggio Einstein.
2. Nella pagina Impostazione controllo, analytics e monitoraggio Einstein, attiva Controllo e feedback.
3. Selezionare uno [spazio dati](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm) di destinazione in cui archiviare i dati di controllo e feedback.
4. Se utilizzi la connessione complementare Data Cloud One per connettere le tue organizzazioni a Data Cloud, visualizzerai solo gli spazi dati condivisi con l’organizzazione complementare.
5. Verifica che [i report e le dashboard predefiniti siano installati e disponibili](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm). Il completamento dell’installazione può richiedere alcuni minuti.
6. Se desideri proteggere l’accesso ai dati sensibili raccolti, consulta [Implementare le autorizzazioni di governance dei dati per gli oggetti controllo e feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_data_governance.htm&type=5).

Puoi disattivare la raccolta e l’archiviazione dei dati in qualsiasi momento. Quando disattivi la raccolta e l’archiviazione dei dati, il flusso che raccoglie i dati viene sospeso.

Per maggiori informazioni sull’intelligenza artificiale generativa Einstein, consulta [Attivare la raccolta e l’archiviazione dei dati di intelligenza artificiale generativa Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm).

## Abilitare Agentforce

**Perché:** per iniziare a creare, personalizzare, verificare e avviare agenti IA.

Come fare

1. Da Imposta, nella casella Ricerca veloce, digita Agente, quindi seleziona Agenti Agentforce. Se in Imposta non visualizzi agenti, verifica che l’intelligenza artificiale generativa Einstein sia abilitata per la tua organizzazione.

1. Per abilitare Agentforce, attiva Agentforce.

## Il gioco è fatto!

Congratulazioni! Hai preparato il terreno per la configurazione delle funzionalità di intelligenza artificiale in Tableau Next.

_Passa a_ [Fase 4. Abilitare le funzionalità IA di Tableau Next](https://help.tableau.com/current/tableau-next/it-it/tableau_next_setup_guide_enable_tua_ai.htm)

## Risorse

- [Abilitare l’intelligenza artificiale generativa Einstein per Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_ai.htm&type=5)
- [Configurare l’intelligenza artificiale generativa Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5)
- [Configurare Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_setup.htm&type=5)
- [Configurare controllo e feedback dell’intelligenza artificiale generativa Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5)
- [Abilitare Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5)