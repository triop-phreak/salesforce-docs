---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5646bc12c6f5eac25f729e6068b0a1aca25a48c0d7ab7e8383a66179b95ebdb8
title: Requisiti e considerazioni per l’utilizzo di Interpreta i dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/explain_data_requirements.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/explain_data_requirements.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6d61e3de650032c8ab54633c4503c7fc01132c643fc8489ccb5df2c6bebd8a0
description: Understand requirements and considerations for getting good results from Explain Data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Requisiti e considerazioni per l’utilizzo di Interpreta i dati

Interpreta i dati è sempre disponibile per gli autori in Tableau Desktop.

Per Tableau Cloud e Tableau Server: quando Interpreta i dati è abilitato per un sito, gli utenti Creator ed Explorer con le autorizzazioni appropriate possono eseguire Interpreta i dati durante la modifica di una cartella di lavoro. Tutti gli utenti con le autorizzazioni appropriate possono eseguire Interpreta i dati in modalità di visualizzazione in cartelle di lavoro pubblicate. Per maggiori informazioni, consulta [Controllare l’accesso a Interpreta i dati](https://help.tableau.com/current/pro/desktop/it-it/explain_data_control_access.htm).

## Che cosa rende una visualizzazione un buon candidato per Interpreta i dati?

Interpreta i dati funziona al meglio sulle visualizzazioni che richiedono un’esplorazione e un’analisi più approfondite, anziché sulle visualizzazioni descrittive in stile infografica, che comunicano dati riepilogati.

- I dati a livello di riga sono necessari per Interpreta i dati per creare modelli dei dati e generare spiegazioni. Le visualizzazioni con dati sottostanti a livello di riga, in cui potrebbero esistere relazioni in campi non visualizzati, sono buoni candidati per l’esecuzione di Interpreta i dati.
- Le visualizzazioni basate su dati pre-aggregati senza accesso ai dati a livello di riga non sono ideali per l’analisi statistica eseguita da Interpreta i dati.

## Quali dati sono più adatti per Interpreta i dati

Quando utilizzi Interpreta i dati in un foglio di lavoro, ricorda che questa caratteristica funziona con:

- **Solo indicatori singoli:** Interpreta i dati analizza gli indicatori singoli. L’analisi di indicatori multipli non è supportata.
- **Dati aggregati:** la vista deve contenere una o più misure aggregate utilizzando SUM, AVG, COUNT, o COUNTD. Nella vista deve essere presente almeno una dimensione.
- **Solo origini dati singole:** i dati devono essere recuperati da un’unica origine dati primaria. Interpreta i dati non funziona con origini dati combinate o del cubo.

Quando prepari un’origine dati per una cartella di lavoro, tieni presenti le seguenti considerazioni se prevedi di utilizzare Interpreta i dati durante l’analisi.

- Utilizza un’origine dati con dati sottostanti sufficientemente ampi. Un insieme di dati ideale presenta almeno 10-20 colonne, oltre a una o più misure aggregate da spiegare.
- Assegna alle colonne (campi) nomi facilmente comprensibili.
- Elimina le colonne ridondanti e gli artefatti di preparazione dei dati. Per maggiori informazioni, consulta [Modificare i campi utilizzati per l’analisi statistica](https://help.tableau.com/current/pro/desktop/it-it/explain_data_lm_status.htm#IncludeExcludeFields).
- Non scartare le colonne non visualizzate nell’origine dati. Interpreta i dati considera i campi nei dati sottostanti quando analizza un indicatore.
- Le dimensioni con una cardinalità ridotta funzionano meglio. La spiegazione di una dimensione categorica è più facile da interpretare se la sua cardinalità non è troppo elevata (< 20 categorie). Le dimensioni con più di 500 valori univoci non verranno considerate per l’analisi.
- Come regola generale, non pre-aggregare i dati. Tuttavia, se l’origine dati è molto grande, prendi in considerazione la pre-aggregazione dei dati a un livello di dettaglio appropriato.
- Utilizza le estrazioni anziché le origini dati live. Le estrazioni sono eseguite più velocemente delle origini dati live. Con le origini dati in tempo reale, il processo di creazione delle spiegazioni può creare molte query (all’incirca una query per ogni spiegazione del candidato), il che può portare a spiegazioni che richiedono più tempo per essere generate.

## Situazioni in cui Interpreta i dati non è disponibile

A volte Interpreta i dati non sarà disponibile per un indicatore selezionato, a seconda delle caratteristiche dell’origine dati o della vista. Se Interpreta i dati non è in grado di analizzare l’indicatore selezionato, l’icona di Interpreta i dati e il comando del menu di scelta rapida non saranno disponibili.

<table class="table--stripes"><colgroup><col style="width: 40%;"><col style="width: 60%;"></colgroup><tbody><tr><td>Interpreta i dati non può essere eseguito in viste che utilizzano:</td><td><ul><li>Filtri di coordinate della mappa</li><li>Origini dati unite</li><li>Origini dati con parametri</li><li>Origini dati che non supportano la sintassi COUNTD o COUNT(DISTINCT ...), ad esempio Access.</li><li>Filtri su misure aggregate</li><li>Oggetti di analisi (uno qualsiasi degli elementi elencati nel <a href="https://help.tableau.com/current/pro/desktop/it-it/environ_workspace_analytics_pane.htm" target="_blank">riquadro Analisi</a>)<br></li><li>Misure disaggregate<br></li></ul></td></tr><tr><td><p>Interpreta i dati non può essere eseguito se selezioni:</p></td><td><ul><li>Indicatori multipli</li><li>Assi</li><li>Legenda</li><li>Totale complessivo</li><li>Linea di tendenza o riga di riferimento</li><li>Un indicatore in una vista che contiene un numero molto limitato di indicatori</li></ul></td></tr><tr><td>Interpreta i dati non può essere eseguito quando la misura da utilizzare per una spiegazione:</td><td><ul><li>Non è aggregata utilizzando SUM, AVG, COUNT, COUNTD</li><li>È un calcolo tabella</li><li>Viene utilizzato nei valori di misura</li></ul></td></tr><tr><td><p>Interpreta i dati non può dare spiegazioni per una dimensione quando è:</p></td><td><ul><li>Un campo calcolato</li><li>Un parametro</li><li>Utilizzata in Nomi misure e Valori misure</li><li>Un campo con più di 500 valori univoci. Le dimensioni con più di 500 valori univoci non verranno considerate per l’analisi.</li></ul></td></tr></tbody></table>