---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e099e69dac23b76b1b778ed614fdf86b1ee44f17af7e7b8f64a521843cb8b4c4
title: Creare una Storia basata sui dati di Tableau (solo in inglese)
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/data_stories.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/data_stories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40481335aca2ded9155829a280ce07be6ce794ecb41bc4e7339f0136d5f39b65
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Creare una Storia basata sui dati di Tableau (solo in inglese)

**Modifiche importanti della funzionalità Storie basate sui dati di Tableau**

La funzionalità Storie basate sui dati di Tableau è stata ritirata in Tableau Desktop, Tableau Cloud e Tableau Server nel gennaio 2025 (2025.1). Con i progressi nelle tecnologie di elaborazione del linguaggio naturale, stiamo sviluppando un’interfaccia migliorata che renderà più semplice porre domande sui dati e rimanere aggiornato sulle modifiche. Per maggiori informazioni, consulta [Come Tableau Pulse basato su Tableau AI sta ridefinendo l’esperienza dei dati](https://www.tableau.com/it-it/blog/tableau-pulse-and-tableau-ai).

Se hai mai redatto un riepilogo esecutivo della dashboard di Tableau, sai che può richiedere molto tempo. Ci vuole tempo per scegliere quali informazioni condividere e devi riscrivere i tuoi riepiloghi ogni volta che i dati vengono aggiornati. Le storie basate sui dati di Tableau generano automaticamente informazioni narrative all’interno della tua dashboard, risparmiando tempo e facendo emergere informazioni dettagliate pertinenti. Mentre esplori le visualizzazioni nella tua dashboard, le storie scritte daStorie basate sui dati si regolano, consentendoti di approfondire i dati e identificare più rapidamente le informazioni chiave.

Dal punto in cui stai già lavorando in Tableau, puoi aggiungere rapidamente l’oggetto Storia basata sui dati alla tua dashboard. E puoi personalizzare i termini e le metriche utilizzate nella storia, in modo che Storie basate sui dati parli la lingua utilizzata dalla tua attività.

Oggi puoi scrivere e visualizzare una storia basata sui dati di Tableau ovunque utilizzi Tableau. Dopo aver creato la tua storia, puoi anche visualizzare la tua storia di dati in Tableau Mobile . Tuttavia, le storie basate sui dati non vengono incluse se esporti la dashboard, ad esempio in un file PDF.

## Comprendi come Storie basate sui dati gestisce i dati

Per scrivere storie basate sui dati, Tableau utilizza un servizio ospitato nel tuo ambiente Tableau Cloud o Tableau Server. Quando [Aggiungere una storia basata sui dati a una dashboard](https://help.tableau.com/current/public/desktop/it-it/data_stories_create.htm) o visualizzi una storia basata sui dati da una dashboard, Tableau invia i dati del foglio di lavoro associato all’ambiente a cui hai effettuato l’accesso (ad esempio, il tuo sito Tableau Cloud o la tua istanza di Tableau Server), utilizzando gli standard di sicurezza descritti in [Sicurezza nel cloud](https://help.tableau.com/current/online/it-it/to_security.htm) E [Sicurezza in Tableau Server](https://help.tableau.com/current/server/it-it/security.htm). Le storie basate sui dati possono essere scritte e visualizzate ovunque utilizzi Tableau.

## Scopri come vengono scritte le storie basate sui dati

La funzionalità Storie basate sui dati di Tableau utilizza la generazione di linguaggio naturale (NLG) basata su modelli e regole. Le storie basate sui dati eseguono analisi automatizzate per determinare fatti pertinenti e accurati sui dati sottostanti, dai calcoli di base alle statistiche più avanzate. Per scrivere una storia, Storie basate sui dati utilizza una libreria di modelli di linguaggio predefiniti per sintetizzare questi fatti in approfondimenti in linguaggio naturale. La funzionalità Storie basate sui dati elabora questi modelli in fase di esecuzione, utilizzando i dati di riepilogo più aggiornati del foglio di lavoro di Tableau a cui è collegata. Puoi sfruttare la [funzionalità per il testo personalizzato](https://help.tableau.com/current/pro/desktop/it-it/data_stories_customize.htm) per generare i tuoi modelli linguistici, aggiungere funzioni e definire regole aziendali, in modo da creare una storia basata sui dati più pertinente e contestuale.

**Nota:** Storie basate sui dati non utilizza l’intelligenza artificiale generativa, i modelli LLM (Large Language Model) o l’apprendimento automatico per scrivere approfondimenti e storie.

## Gestisci le Storie basate sui dati per il tuo sito

Gli amministratori di Tableau possono scegliere se le Storie basate sui dati si Tableau sono disponibili per il loro sito. Storie basate sui dati sono attivati per impostazione predefinita.

1. Accedi al tuo sito Tableau.
2. Dal pannello a sinistra scegli **Impostazioni**.
3. Dalla scheda **Generale** scorri fino alla sezione **Disponibilità delle storie basate sui dati**.
4. Scegli se vuoi **attivare** o **disattivare le** storie basate sui dati.

**Nota:** se le storie basate sui dati sono disattivate, la riattivazione della funzione ripristina le storie basate sui dati che erano già nelle dashboard.

## Altri articoli in questa sezione