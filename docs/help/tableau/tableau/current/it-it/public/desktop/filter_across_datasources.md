---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2dfdce4cb29fbd8d5b6f3806686eee67117c00a807f68eac3261e33120671f32
title: Filtrare dati in più origini dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/filter_across_datasources.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/filter_across_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cedc574bb2ff50544e029ca91bae8694423339bb507dd8701d738168eaae4018
description: Filter data across multiple data sources using a common field and relationships.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Filtrare dati in più origini dati

Durante l’utilizzo di più origini dati in una cartella di lavoro, puoi scegliere di confrontare i dati tra loro utilizzando un campo in comune. Per farlo, puoi applicare un filtro in più origini dati primarie.

Ad esempio, la dashboard seguente mostra la quantità di ordini, le vendite medie e il profitto medio per i clienti. Sono disponibili tre viste. Ogni vista utilizza un’origine dati diversa come origine dati primaria e queste origini dati presentano un campo in comune: nome cliente. Nella vista è presente anche una scheda filtro per Nome cliente.

![Un grafico a barre, un grafico a colonne e un elenco di nomi di clienti con caselle di controllo.](/tableau/current/it-it/public/desktop/it-it/Img/cross_datasource1.png)

Si tratta di una dashboard interessante con numerose informazioni utili, ma potresti voler aggiornare contemporaneamente tutte le viste della dashboard per il cliente che stai analizzando. Ad esempio, potresti voler vedere le vendite medie, il profitto e il numero di ordini ricevuti da uno dei clienti, Aaron Riggs.

Per farlo, puoi filtrare tutte e tre le origini dati nel campo Nome cliente.

Per informazioni su come filtrare dati in più origini dati, segui la procedura seguente.

### Prima di iniziare, potresti voler sapere quanto segue:

A partire dalla versione 10.0, puoi filtrare dati solo su più origini dati primarie. Non puoi filtrare dati in origini dati secondarie. Tableau Desktop attualmente non supporta il filtraggio dati in un’origine dati secondaria di un foglio di lavoro.

Se vuoi filtrare dati in origini dati secondarie, prendi in considerazione le alternative seguenti:

- Unisci le tabelle che si trovano nella stessa origine dati, invece di combinarle. Per maggiori informazioni, consulta [Creare un join dei dati](https://help.tableau.com/current/public/desktop/it-it/joining_tables.htm).
- Crea join tra database se le tabelle si trovano in origini dati diverse. Per maggiori informazioni, consulta [Creare un join dei dati](https://help.tableau.com/current/public/desktop/it-it/joining_tables.htm).
- Converti l’origine dati primaria in origine dati secondaria e viceversa. **Nota:** questa operazione potrebbe non essere sempre fattibile dato il livello di dettaglio desiderato nella vista finale.

**Nota**: per garantire che le stringhe di dati con una combinazione di maiuscole e minuscole vengano trattate senza distinzione maiuscole/minuscole nel filtro, crea un campo calcolato utilizzando la funzione stringa UPPER() e quindi crea il rapporto di filtro utilizzando quel campo calcolato.

Per le domande frequenti sui filtri tra origini dati, consulta il post [Cross data-source filtering FAQs](https://community.tableau.com/docs/DOC-9111) nel forum della Community di Tableau.

### Definire relazioni tra origini dati

Prima di poter creare relazioni tra origini dati, verifica che esista un campo comune tra le origini dati di cui vuoi eseguire il mapping. Non è necessario assegnare lo stesso nome ai campi in ogni origine dati, ma devono avere alcuni dati in comune.

Dopo aver identificato i campi comuni, devi creare relazioni oppure _eseguire il mapping di campi_ tra loro.

Se i campi hanno lo stesso nome, è possibile che Tableau riconosca questa relazione automaticamente. Per modificare una relazione esistente creata automaticamente da Tableau oppure per creare una nuova relazione tra due campi in origini dati diverse, segui la procedura seguente.

Per definire una relazione tra due origini dati:

1. Seleziona Dati > Modifica relazioni.
2. Nella finestra di dialogo di Modifica relazioni, procedi come segue:

- Seleziona un’origine dati come Origine dati primariae seleziona un’origine dati come Origine dati secondaria.
- Seleziona Personalizzato.
- Per definire una relazione tra campi con nomi diversi, fai clic su Aggiungi.

Per modificare una relazione esistente, seleziona i campi a destra, quindi fai clic su Modifica.

4. Nella finestra di dialogo Aggiungi/Modifica mapping campo, procedi come segue, quindi fai clic su OK:

- Nel campo Origine dati primaria, seleziona un campo.
- Nel campo Origine dati secondaria, seleziona un campo con dati simili al campo selezionato per l’origine dati primaria.

Per maggiori informazioni sulla modifica di relazioni, consulta [Combinare i dati](https://help.tableau.com/current/public/desktop/it-it/multiple_connections.htm#step4relationships).

**Nota:** dopo aver definito le relazioni, non è necessario abilitare le combinazioni (ovvero non è necessario fare clic sull’icona del collegamento nel riquadro Dati) per filtrare le origini dati.

Per maggiori informazioni sulla differenza tra origini dati primarie e secondarie, consulta [Combinare i dati](https://help.tableau.com/current/public/desktop/it-it/multiple_connections.htm#primarysecondary).

### Aggiungere un filtro alla vista

Dopo aver definito le relazioni tra origini dati, passa a uno dei fogli di lavoro e trascina una dimensione nello spazio Filtri. Seleziona quindi per includere o escludere i dati dalla vista. Per maggiori informazioni sul filtraggio dati, consulta [Filtrare i dati dalle viste](https://help.tableau.com/current/public/desktop/it-it/filtering.htm).

**Passaggio facoltativo**: visualizzare una scheda filtro nella vista. Fai clic con il tasto destro del mouse nello spazio Filtri e seleziona Mostra filtro. Nella vista viene visualizzata una scheda filtro.

Per maggiori informazioni sulle schede filtro (note in precedenza come filtri rapidi), consulta [Visualizzare i filtri interattivi nella vista](https://help.tableau.com/current/public/desktop/it-it/filtering.htm#ShowFilter).

### Applicare il filtro ai fogli di lavoro

Dopo aver configurato il filtro, puoi applicarlo a tutti i fogli di lavoro della cartella di lavoro che utilizzano origini dati correlate oppure puoi applicarlo ai fogli di lavoro selezionati.

- Per applicare il filtro a tutti i fogli di lavoro che utilizzano origini dati correlate, fai clic con il pulsante destro del mouse nel campo dello spazio Filtri e seleziona Applica a fogli di lavoro > Tutti quelli che usano le origini dati correlate.

Il campo Nome cliente viene aggiunto allo spazio Filtri in ogni foglio di lavoro che utilizza un’origine dati correlata. Un’icona viene aggiunta accanto al campo dello spazio Filtri , a indicare che il filtro si applica a più origini dati.

![Icona accanto al campo dello spazio Filtri a indicare che il filtro si applica a più origini dati.](/tableau/current/it-it/public/desktop/it-it/Img/cross_datasource2.png)

Se passi il puntatore del mouse sul campo nello spazio Filtri in qualsiasi foglio di lavoro, potrai trovare dettagli sul tipo di filtro, il campo di origine del filtro e altri fogli a cui si applica il filtro.

![Il passaggio del puntatore del mouse sul campo nello spazio Filtri consente di visualizzare dettagli sul tipo di filtro, il campo di origine del filtro e altri fogli a cui si applica il filtro.](/tableau/current/it-it/public/desktop/it-it/Img/cross_datasource3.png)

- Per applicare il filtro ai fogli di lavoro selezionati, fai clic con il pulsante destro del mouse sul campo nello spazio Filtri e seleziona Applica a fogli di lavoro > Fogli di lavoro selezionati.

Il campo Nome cliente viene aggiunto allo spazio Filtri nei fogli di lavoro selezionati. Un’icona viene aggiunta accanto al campo nello spazio Filtri a indicare che il filtro viene applicato ai fogli di lavoro selezionati.

![Icona accanto al campo nello spazio Filtri a indicare che il filtro viene applicato ai fogli di lavoro selezionati.](/tableau/current/it-it/public/desktop/it-it/Img/cross_datasource12.png)

Adesso, nella dashboard, quando filtri la vista in base ad Aaron Riggs, tutte e tre le viste risultano aggiornate e puoi vedere che Aaron ha effettuato degli ordini nel 2010, 2011 e 2013, spendendo una media di 3.700 USD. Il profitto medio per questi ordini era di circa 1.000 USD.

![Tre grafici a barre illustrano la quantità di ordini, vendite e profitti.](/tableau/current/it-it/public/desktop/it-it/Img/cross_datasource5.png)

## Campi di origine e campi target

Quando applichi un filtro a più origini dati, crei un campo di origine e uno o più campi target. Sia i campi di origine sia i campi target vengono visualizzati nello spazio Filtro nei rispettivi fogli di lavoro.

Il campo di origine è il campo con cui stai filtrando.

Il campo target in ogni dato foglio di lavoro è un campo proveniente da un’altra origine dati correlata al campo di origine. Si tratta del campo che viene effettivamente filtrato su tale foglio di lavoro.

Il campo di origine determina i dati inclusi o esclusi dai campi target. Si supponga, ad esempio, di disporre di tre fogli di lavoro che utilizzano tre origini dati distinte (A, B e C) come origine dati primaria. Ogni origine dati dispone di un campo in comune (Frutta) e i dati sono i seguenti:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td style="font-weight: bold;" class="BodyE-Column1-Body1">Frutta da origine dati A</td><td style="font-weight: bold;" class="BodyE-Column1-Body1">Frutta da origine dati B</td><td style="font-weight: bold;" class="BodyD-Column1-Body1">Frutta da origine dati C</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Mele</td><td class="BodyE-Column1-Body2">Mele</td><td class="BodyD-Column1-Body2">Mele</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Arance</td><td class="BodyE-Column1-Body1">Pompelmo</td><td class="BodyD-Column1-Body1">Pompelmo</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Banane</td><td class="BodyE-Column1-Body2">Arance</td><td class="BodyD-Column1-Body2">Arance</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">&nbsp;</td><td class="BodyE-Column1-Body1">Pere</td><td class="BodyD-Column1-Body1">Pomodori</td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">&nbsp;</td><td class="BodyB-Column1-Body2">&nbsp;</td><td class="BodyA-Column1-Body2">Banane</td></tr></tbody></table>

Se il campo Frutta da origine dati A è il campo di origine per il filtro di origine dati incrociata, i dati che vengono visualizzati per i campi target sono i seguenti:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td style="font-weight: bold;" class="BodyE-Column1-Body1">Frutta da origine dati A - Campo di origine</td><td style="font-weight: bold;" class="BodyE-Column1-Body1">Frutta da origine dati B - Campo target</td><td style="font-weight: bold;" class="BodyD-Column1-Body1">Frutta da origine dati C - Campo target</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Mele</td><td class="BodyE-Column1-Body2">Mele</td><td class="BodyD-Column1-Body2">Mele</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Arance</td><td class="BodyE-Column1-Body1">Arance</td><td class="BodyD-Column1-Body1">Arance</td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">Banane</td><td class="BodyB-Column1-Body2">&nbsp;</td><td class="BodyA-Column1-Body2">Banane</td></tr></tbody></table>

I dati che non corrispondono ai dati nel campo di origine vengono esclusi dai campi target e non verranno visualizzati nei fogli di lavoro o nelle schede filtro.

Nello spazio Filtri, i campi di origine sono indicati con un’icona ![Icona che indica che il filtro viene applicato a più origini dati.](/tableau/current/it-it/public/desktop/it-it/Img/cross_datasource7.png) quando il campo di origine si applica a tutti i fogli di lavoro con un’origine dati correlata o un’icona ![Icona che indica che il campo di origine si applica ai fogli di lavoro selezionati.](/tableau/current/it-it/public/desktop/it-it/Img/cross_datasource10.png) quando si applica a fogli di lavoro selezionati. I campi target sono indicati con un’icona ![Icona dei campi di destinazione che appare sulla scheda Filtro.](/tableau/current/it-it/public/desktop/it-it/Img/cross_datasource8.png) nel campo dello spazio Filtro. Sono inoltre indicati con un’icona ![Icona che indica che il filtro viene applicato a più origini dati.](/tableau/current/it-it/public/desktop/it-it/Img/cross_datasource9.png) '![Icona che indica che il campo di destinazione è applicato ai fogli di lavoro selezionati.](/tableau/current/it-it/public/desktop/it-it/Img/cross_datasource11.png) accanto al campo nello spazio Filtri.