---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 31e05230af03cfd858d9ce6659c5df97766efb6cdffd5baea6b249696485631c
title: IA in Tableau e Einstein Trust Layer
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/tableau/tableau_gai_einstein_trust_layer.md
canonical_url: https://help.tableau.com/current/tableau/it-it/tableau_gai_einstein_trust_layer.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 561bea49aaa3fffdb593126262d9d12bd5424af5282eb8c9bc54eccb569114cb
description: Details the six Einstein Trust Layer security controls protecting customer data in Tableau Cloud AI features.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# IA in Tableau e Einstein Trust Layer

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

Affidare all’intelligenza artificiale generativa i segreti della tua azienda e i dati dei tuoi clienti, bilanciando al tempo stesso i vantaggi di questa tecnologia, è ancora oggi una sfida. Einstein Trust Layer è un’architettura sicura per l’intelligenza artificiale, integrata nella piattaforma Salesforce. Si tratta di un insieme di accordi, tecnologie di sicurezza e controlli sui dati e sulla privacy utilizzati per proteggere la tua azienda mentre esplori le soluzioni di intelligenza artificiale generativa.

IA in Tableau si basa su Einstein Trust Layer e ne eredita tutte le funzionalità di sicurezza, governance e attendibilità.

<table style="width: auto;" class="table--stripes"><colgroup><col style="width: 158px;"><col></colgroup><tbody><tr><td><p><img src="https://help.tableau.com/current/tableau/it-it/Img/trust_layer_zero_data_retention_GAI.png" alt="Nessuna conservazione dei dati"></p></td><td><p><b>Criteri di nessuna conservazione dei dati</b></p><p>I tuoi dati non vengono conservati da LLM di terze parti. Collaboriamo con Open AI e Azure Open AI per applicare criteri di nessuna conservazione dei dati.</p><ul><li><p>Nessun dato viene utilizzato per l’addestramento del modello LLM o per il miglioramento del prodotto.</p></li><li><p>Nessun dato viene conservato all’esterno di Tableau.</p></li><li><p>Nessun essere umano esamina i dati inviati al modello LLM.</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/it-it/Img/trust_layer_secure_data_retrieval_GAI.png" alt="Recupero sicuro dei dati"></td><td><p><b>Grounding dinamico con recupero sicuro dei dati</b></p><ul><li><p>Le informazioni rilevanti dei dati di Tableau vengono unite al prompt per fornire contesto.</p></li><li><p>Recupero sicuro dei dati di Tableau per il grounding del prompt in base alle autorizzazioni dell’utente che esegue il prompt.</p></li><li><p>Il recupero sicuro dei dati mantiene tutti i controlli standard basati sui ruoli di Tableau per le autorizzazioni utente e la sicurezza a livello di campo durante l’unione dei dati di grounding dall’origine dati di Tableau.</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/it-it/Img/trust_layer_prompt_defense_GAI.png" alt="Protezione dei prompt"></td><td><p><b>Protezione dei prompt</b></p><ul><li><p>I criteri del sistema contribuiscono a limitare le allucinazioni e a ridurre la probabilità di output imprevisti o dannosi da parte del modello LLM.</p></li><li><p>Il modello LLM non esegue alcun calcolo per generare una risposta analitica.</p></li><li><p>I criteri di sistema possono variare a seconda delle funzionalità e dei casi di utilizzo dell’intelligenza artificiale generativa.</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/it-it/Img/trust_layer_data_masking_GAI.png" alt="Mascheramento dei dati"></td><td><p><b>Mascheramento dei dati basato su modello</b></p><ul><li><p>I dati sensibili possono essere rilevati e mascherati prima di inviare il prompt al modello LLM.</p></li><li><p>Il mascheramento dei dati supporta più aree geografiche e lingue.</p></li></ul><p>Per maggiori informazioni sul mascheramento dei dati, consulta <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_lang_region.htm&amp;type=5" target="_blank">Supporto linguistico per la regione Einstein Trust Layer</a> e <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_mask_select.htm&amp;type=5" target="_blank">Selezionare quali dati mascherare</a> nella guida di Salesforce.</p></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/it-it/Img/trust_layer_toxicity_GAI.png" alt="Punteggio di tossicità"></td><td><p><b>Punteggio di tossicità</b></p><ul><li><p>Einstein Trust Layer assegna un punteggio ai contenuti in termini di tossicità.</p></li><li><p>I punteggi di tossicità vengono registrati e archiviati in Data Cloud come parte dell’audit trail.</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/it-it/Img/trust_layer_auditing_GAI.png" alt="Controlli"></td><td><b>Controllo</b><p>Disponibile solo con Tableau+</p><ul><li><p>Prompt, risposte e segnali di fiducia vengono registrati e archiviati in Data Cloud.</p></li><li><p>Il feedback può essere utilizzato per migliorare i modelli di prompt.</p></li><li><p>Fornisce dashboard e report predefiniti per l’analisi.</p></li></ul><p>Per maggiori informazioni sull'audit trail, consulta <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback.htm&amp;type=5" target="_blank">Dati di audit e di feedback Einstein</a> nella guida di Salesforce.</p></td></tr></tbody></table>