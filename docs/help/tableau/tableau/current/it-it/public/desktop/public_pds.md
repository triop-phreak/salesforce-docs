---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d991dc6cd6f94267c9311abae94b039d57cb9340bcdfd4d27e588c2beeb5635
title: Utilizzare origini dati pubblicate in Tableau Public
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/public_pds.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/public_pds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f2abaf0dfd9358da6be462785dfb350f02d2798a571132e2d437ed20eb3a88af
description: Per creare una visualizzazione in Tableau Public, prima di tutto devi connetterti ai dati che desideri visualizzare
products:
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Utilizzare origini dati pubblicate in Tableau Public

Per creare una visualizzazione in Tableau Public, prima di tutto devi connetterti ai dati che desideri visualizzare.Puoi connetterti a un file, utilizzare un connettore a dati nel cloud o connetterti a un’origine dati pubblicata.Per maggiori informazioni sulla connessione ai dati in Tableau Public, consulta [Creator: connettersi ai dati sul Web](https://help.tableau.com/current/public/desktop/it-it/creator_connect.htm).

Se ti connetti a un file o utilizzi un connettore, le informazioni sull’estrazione dati e sulla connessione vengono incorporate nella visualizzazione. Per utilizzare lo stesso file come origine dati per più visualizzazioni, devi caricare il file separatamente per ogni visualizzazione. Un’origine dati pubblicata separa i dati dalla visualizzazione in modo che più visualizzazioni possano connettersi alla stessa origine dati e tale origine dati sia gestita come entità a sé stante.Ciò significa che, se l’origine dati pubblicata viene aggiornata, le modifiche sono disponibili per tutte le visualizzazioni connesse.

## Creare una visualizzazione da un’origine dati pubblicata

La connessione a un’origine dati pubblicata rende più facile sperimentare su Tableau Public.Con un’origine dati pubblicata, non devi preoccuparti di trovare i dati appropriati e di recuperarli nella forma corretta per l’utilizzo con Tableau.Le origini dati pubblicate sono elencate sul sito Web di Tableau Public e sono pronte per la connessione.

**Nota:** non puoi connetterti a origini dati pubblicate da Tableau Public Desktop Edition.

1. Nel sito Web di Tableau Public, vai a [Origini dati pubblicate](https://public.tableau.com/app/published-data-sources).Assicurati di utilizzare un computer desktop per accedere a questa pagina.Non puoi creare visualizzazioni su un dispositivo mobile.
2. Leggi le descrizioni delle origini dati per trovarne una interessante.
3. In Azioni per un’origine dati seleziona Crea visualizzazione. Passerai direttamente al canvas di Web authoring di Tableau Public, dove puoi iniziare a visualizzare i dati.

Puoi anche connetterti a un’origine dati pubblicata quando crei una visualizzazione da zero con il Web authoring di Tableau Public.Nella finestra di dialogo Connetti ai dati che appare quando crei una visualizzazione, seleziona In Tableau Public per sfogliare le origini dati pubblicate.

## Creare un’origine dati pubblicata

Per riutilizzare la stessa origine dati in più visualizzazioni, crea un’origine dati pubblicata.Quando pubblichi un’origine dati su Tableau Public, anche altri utenti possono creare visualizzazioni basate su tale origine dati.Se non vedi l’opzione per creare un’origine dati pubblicata nel tuo profilo, non disponi dell’autorizzazione per crearne una.

1. Nel tuo profilo di Tableau Public seleziona Crea > Origine dati.
2. Nella finestra di dialogo Connetti ai dati, seleziona il file o il connettore da utilizzare per i dati.
3. Nella scheda Origine dati, trascina i dati sul canvas, quindi configura eventuali relazioni o join.Per informazioni sulla configurazione di un’origine dati, consulta [Impostare le origini dati](https://help.tableau.com/current/public/desktop/it-it/datasource_prepare.htm).
4. Al termine della configurazione dei dati, seleziona Pubblica come...
5. Immetti un nome per la tua origine dati, quindi seleziona Pubblica.
6. Aggiungi la descrizione e il tag per l’origine dati.Come Descrizione, immetti informazioni sul contenuto dell’origine dati, sulla provenienza dei dati o altri dettagli.La descrizione consente ad altri utenti di decidere se utilizzare l’origine dati.Come Tag, immetti un singolo tag per classificare l’origine dati.

Verrà visualizzata la scheda Origini dati nel tuo profilo.Dalla colonna Azioni puoi modificare l’origine dati.

## Modificare o eliminare un’origine dati pubblicata

Le origini dati che hai pubblicato sono elencate nel tuo profilo di Tableau Public.Dopo aver pubblicato un’origine dati, puoi modificare i metadati o l’origine dati stessa con le opzioni nella colonna Azioni.Tutte le modifiche apportate a un’origine dati pubblicata si rifletteranno in tutte le visualizzazioni connesse all’origine dati.Se elimini un’origine dati pubblicata e altri utenti hanno creato visualizzazioni basate su questa origine dati, tali visualizzazioni smetteranno di funzionare.

1. Nel tuo profilo di Tableau Public seleziona la scheda **Origini dati**.
2. Nella colonna Azioni, seleziona il menu Altre azioni (⋮).
3. Seleziona l’azione da eseguire.Puoi modificare l’origine dati, rinominarla ed eliminarla, nonché modificare il tag e la descrizione per l’origine dati.