---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8072c31641941bbd2f10be646635d7e5a3b6e5f45c4cf491e2019115625c1dec
title: Risolvere i problemi relativi ai join
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/joins_troubleshoot.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/joins_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f24545a5c51cadaa207a1a60de3bef70aed37bc2f354ed33baa11018034a0957
description: Troubleshoot join issues like over-counting, duplicated data, and broken joins.
---
[Passa al contenuto principale](#main-content)

# Risolvere i problemi relativi ai join

**Nota:** se il join comporta errori nel conteggio dei dati, ciò potrebbe indicare che è preferibile utilizzare una relazione.Per maggiori informazioni sulle relazioni, consulta [Correlare i dati](https://help.tableau.com/current/pro/desktop/it-it/relate_tables.htm).Per informazioni sul modo in cui Tableau gestisce la combinazione di dati con diversi livelli di dettaglio (ad esempio, le relazioni molti-a-molti), consulta [Cardinalità e integrità referenziale](https://help.tableau.com/current/pro/desktop/it-it/cardinality_and_ri.htm).

## Over-counting dei valori o dati duplicati

Quando esegui la connessione a più a tabelle, imposti una versione _denormalizzata_ dei dati.In alcuni casi, Tableau gestisce le tabelle multiple come una tabella.Quando più tabelle vengono gestite come una tabella, dopo la creazione del join delle tabelle, _tutte_ le tabelle vengono sottoposte a query.Questo può causare un over-counting dei valori.

Ad esempio, supponi di avere due tabelle. La prima tabella contiene le informazioni sui dipendenti, ad esempio l’ID dipendente e lo stipendio.La seconda tabella contiene informazioni aziendali, ad esempio i nomi dei reparti.

<table><colgroup></colgroup><tbody><tr><td><p><b>Tabella 1</b></p><table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">ID dipendente</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Nome</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Stipendio</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20106</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kim, Michelle</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">63.000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20107</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rossi, Mario</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">61.000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">20108</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Smith, John</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">65.000</td></tr></tbody></table></td><td><p><b>Tabella 2</b></p><table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Reparto</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Data di noleggio</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">ID dipendente</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Organizzazione</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sviluppo</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">16/06/2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20289</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Strategia</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Assistenza</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28/07/2015</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20107</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Operazioni</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Assistenza</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">05/08/2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20299</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Operazioni</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Vendite</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">25/08/2016</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">20107</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Operazioni</td></tr></tbody></table></td></tr></tbody></table>

Se crei il join di queste tabelle in base all’**ID dipendente**, lo stipendio di un dipendente viene contato più di una volta perché il dipendente è associato a più reparti.

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">ID dipendente</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Nome</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Stipendio</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Reparto</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Data di noleggio</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Organizzazione</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20107</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rossi, Mario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">61.000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Assistenza</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28/07/2015</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Operazioni</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">20107</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Rossi, Mario</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">61.000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Vendite</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">25/08/2016</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Operazioni</td></tr></tbody></table>

Questo è un esempio di cardinalità uno-a-molti (un ID dipendente nella tabella 1 ha più risultati nella tabella 2).Per maggiori informazioni sulla cardinalità tra le tabelle, consulta [Ottimizzare le query di relazione utilizzando le opzioni per le prestazioni](https://help.tableau.com/current/pro/desktop/it-it/datasource_relationships_perfoptions.htm).

Per risolvere il problema, puoi eseguire una delle operazioni seguenti:

- **Correlare i dati:** invece di creare un join, che potrebbe duplicare i dati, puoi utilizzare le relazioni.Per maggiori informazioni, consulta [Correlare i dati](https://help.tableau.com/current/pro/desktop/it-it/relate_tables.htm).
    
    **Modificare l’aggregazione:** a seconda dell’analisi, puoi utilizzare l’aggregazione MIN o **AVG** per rimuovere l’over-counting.
    
    Ad esempio, modifichi l’aggregazione di **Stipendio** da SUM a MIN o da SUM a AVG.
- **Creare un campo calcolato che rimuove i valori duplicati:** puoi creare un calcolo che divida la somma del campo duplicato per il numero di istanze del campo che causa la duplicazione.
    
    Ad esempio, i valori Stipendio sono duplicati dal numero di istanze dell’ID dipendente di Mario Rossi.In questo caso, nella vista sostituire Stipendio con un campo calcolato che utilizza la formula seguente: `SUM ([Salary])/ COUNT ([Employee ID])`.
    
    Inoltre, puoi utilizzare un’espressione di Livello di dettaglio per eliminare i dati duplicati.Per maggiori informazioni, consulta [Rimozione dei dati duplicati con calcoli LOD](http://kb.tableau.com/articles/howto/removing-duplicate-data-with-lod-calculations?lang=it-it) nel Knowledge Base Tableau.
- **Utilizzare SQL personalizzato:** Tableau supporta l’utilizzo di SQL personalizzato per la connessione a più tabelle in un’origine dati.Puoi pre-aggregare le tabelle prima di eseguire il join con una clausola GROUP BY.Questa opzione richiede alcune conoscenze della scrittura di query SQL e l’assistenza di un esperto di database, se possibile.Per maggiori informazioni su come connettersi a una query SQL personalizzata da Tableau, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/pro/desktop/it-it/customsql.htm).

## Join delle tabelle interrotti e join tra database

Prima di creare un join tra le tabelle (dalla stessa origine dati o utilizzando un join tra database), verifica che i tipi di dati delle chiavi di join corrispondano.Se i tipi di dati delle chiavi di join non corrispondono, il join viene interrotto. Tale interruzione viene indicata da un punto esclamativo rosso e dal testo di errore "type mismatch between join fields" (mancata corrispondenza dei tipi di campi join).Per correggere un join interrotto, utilizza uno dei suggerimenti seguenti:

- Puoi modificare il formato di un campo (incluso il relativo tipo di dati) nella finestra di dialogo del join per far corrispondere le chiavi di join creando un calcolo di join.Un calcolo di join supporta un sottoinsieme di calcoli che consente di modificare il formato della chiave di join in una o più tabelle da combinare.Per creare un calcolo di join, fai clic sull’icona di join tra le tabelle con un join interrotto, fai clic sul campo con il formato da modificare e quindi seleziona Crea calcolo di join.Per maggiori informazioni, consulta [Risolvere i problemi relativi ai join](#joinoncalcs).
- Per i dati di testo o basati su Excel, modifica il tipo di dati di uno dei campi di testo o di Excel nella chiave di join utilizzando il menu di tipo di dati nella griglia di dati.
- **Solo per Tableau Desktop**: per la maggior parte delle connessioni, puoi utilizzare l’opzione Converti in SQL personalizzato per modificare il tipo di dati di uno dei campi della chiave di join, utilizzando una funzione come CAST ().L’opzione Converti in SQL personalizzato è disponibile solo quando l’origine dati contiene una sola connessione.In questo caso, rimuovere la seconda connessione e quindi selezionare Dati > Converti in SQL personalizzato.