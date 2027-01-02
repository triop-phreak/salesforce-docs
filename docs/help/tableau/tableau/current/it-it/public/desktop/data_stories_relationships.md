---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9852f39b542820d8e617cf2f2a43a32376417761ef78a4b2e6e988abf78ea717
title: Configurare le impostazioni della Storia basata sui dati di Tableau. Relazioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/data_stories_relationships.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/data_stories_relationships.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a749f2a2d24274d771282d47fb65abc0371b95e8d96bebaa7420b80459a871d
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Configurare le impostazioni della Storia basata sui dati di Tableau. Relazioni

**Modifiche importanti della funzionalità Storie basate sui dati di Tableau**

La funzionalità Storie basate sui dati di Tableau è stata ritirata in Tableau Desktop, Tableau Cloud e Tableau Server nel gennaio 2025 (2025.1). Con i progressi nelle tecnologie di elaborazione del linguaggio naturale, stiamo sviluppando un’interfaccia migliorata che renderà più semplice porre domande sui dati e rimanere aggiornato sulle modifiche. Per maggiori informazioni, consulta [Come Tableau Pulse basato su Tableau AI sta ridefinendo l’esperienza dei dati](https://www.tableau.com/it-it/blog/tableau-pulse-and-tableau-ai).

L’impostazione Relazioni ti consente di assegnare relazioni tra le misure nelle Storie basata sui dati di Tableau che hanno più misure. Per configurare le Relazioni, la tua storia deve avere una dimensione e più misure. Per ulteriori informazioni, consulta [Crea relazioni di misura personalizzate nella tua storia basata sui dati di Tableau](https://help.tableau.com/current/public/desktop/it-it/data_stories_relationship_story.htm) .

Sono disponibili due tipi di relazioni:

- effettivo rispetto a benchmark
- Periodo corrente/più recente rispetto a periodo precedente

Utilizza Effettivo rispetto a benchmark quando vuoi sapere se stai ottenendo prestazioni superiori o inferiori ai tuoi benchmark di prestazioni, ad esempio, quando esegui i report sulle quote. Questo tipo di relazione è utile anche per identificare i punti dati che richiedono un’analisi aggiuntiva perché sono significativamente al di sopra o al di sotto del benchmark. Per utilizzare Effettivo rispetto a benchmark, le misure che stai confrontando devono avere lo stesso tipo di valore.

Utilizza Periodo corrente/più recente rispetto a periodo precedente quando vuoi vedere se i tuoi indicatori chiave di prestazione (KPI) stanno aumentando, diminuendo o rimangono coerenti nel tempo. Per utilizzare Periodo corrente/più recente rispetto a periodo precedente, è necessario utilizzare un tipo di storia distinta. Per ulteriori informazioni, consulta [Scegliere il tipo di storie più adatto per la Storia basata sui dati di Tableau Desktop](https://help.tableau.com/current/public/desktop/it-it/data_stories_story_types.htm) .

Inoltre, puoi utilizzare contemporaneamente le relazioni Effettivo rispetto a benchmark e Periodo corrente/più recente rispetto a periodo precedente . Le misure nella tua visualizzazione che non fanno parte delle relazioni configurate sono scritte in paragrafi separati.

## Creare una relazione Effettivo rispetto a benchmark per storie continue o distinte

Utilizzare la relazione Effettivo rispetto a benchmark quando una misura è un benchmark per altre misure. Ad esempio, puoi confrontare le vendite effettive con un obiettivo di vendita, in modo che la tua storia scriva informazioni sul fatto che tu abbia avuto prestazioni superiori o inferiori al tuo obiettivo. Quando utilizzi questo tipo di relazione, la storia rimuove i contenuti non necessari e si concentra su ciò che è più importante: confrontare una metrica con il benchmark associato.

1. [Aggiungere una storia basata sui dati a una dashboard](https://help.tableau.com/current/public/desktop/it-it/data_stories_create.htm).
2. Dalla dashboard, fai clic sull’icona Impostazioni nell’angolo in alto a sinistra dell’oggetto Storia basata sui dati.
3. Nella finestra di dialogo Storia basata sui dati fai clic sulla scheda Relazioni.
4. Seleziona la casella per Effettivo rispetto a benchmark .
5. Innanzitutto, seleziona la misura che è il benchmark.
6. Quindi, seleziona la misura che desideri confrontare rispetto con il benchmark.
7. Fai clic su Salva.

## Creare una relazione Periodo corrente/più recente rispetto a periodo precedente

Utilizza la relazione Periodo corrente/più recente rispetto a periodo precedente per confrontare le prestazioni di due misure in un periodo. Ad esempio, puoi confrontare due prodotti per vedere quale prodotto ha generato le maggiori entrate nell’ultimo anno.

1. [Aggiungere una storia basata sui dati a una dashboard](https://help.tableau.com/current/public/desktop/it-it/data_stories_create.htm).
2. Dalla dashboard, fai clic sull’icona Impostazioni nell’angolo in alto a sinistra dell’oggetto Storia basata sui dati.
3. Nella finestra di dialogo Storia basata sui dati fai clic sulla scheda Relazioni.
4. Seleziona la casella per Periodo corrente/più recente rispetto a periodo precedente.
5. Seleziona prima la misura per il periodo precedente.
6. Quindi, seleziona la misura per il periodo corrente.
7. Inserisci l’etichetta per il periodo che stai misurando, ad esempio l’anno.
8. Scegli il numero di periodi da misurare.
9. Fai clic su Salva.