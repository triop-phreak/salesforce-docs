---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2c794bd8c36540fee4bb48ceab9fdea42fc9aa869543ebd16ad3e438b6e940e
title: Risoluzione dei problemi di previsione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/forecast_troubleshoot.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/forecast_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 11c50e1632129698ee96ec037b6065cfca51c4dbf16876455d7ec7651a550b1e
description: Troubleshoot forecasting issues, including null forecasts.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Risoluzione dei problemi di previsione

Questa sezione illustra alcuni problemi che potrebbero sorgere durante l’utilizzo di previsioni in Tableau.

## Previsioni nulle

Una previsione nulla si produce quando utilizzi una previsione e modifichi la vista in modo incompatibile con la previsione. Il segnale più ovvio di previsione nulla consiste nella visualizzazione del testo Nessuna previsione e nessun dato di previsione contenuto nella vista. Posiziona il cursore su questo messaggio per scoprire il motivo per cui Tableau non è in grado di creare una previsione:

![Non è possibile calcolare una previsione perché l'opzione “Compila i valori mancanti con gli zeri” non è stata selezionata.](/tableau/current/it-it/public/desktop/it-it/Img/forecast_null_indicator2.png)

Un altro segnale è che il campo Indicatore previsione nella scheda Indicatori mostra i valori effettivi, ma nessun valore di stima:

![Un quadrato blu rappresenta i dati effettivi in un indicatore di previsione.](/tableau/current/it-it/public/desktop/it-it/Img/forecast_null_indicator.png)

Per diagnosticare una previsione nulla, apri la finestra di dialogo Descrivi previsione dal menu Analisi (**Analisi >** **Previsione >** Descrivi previsione) per visualizzare il messaggio di errore. Quindi consulta [Risoluzione degli errori di previsione](https://help.tableau.com/current/public/desktop/it-it/forecast_resolve_errors.htm) per vedere una risoluzione suggerita.

Tableau inoltre visualizza il messaggio di errore nella finestra di dialogo Opzioni di previsione (**Analisi >** **Previsione >** Opzioni di previsione).

Poiché non è possibile calcolare una previsione per una serie temporale con valori di data nulli in mezzo, le azioni che filtrano i dati, in modo esplicito o implicito, possono generare una previsione nulla. I comandi Mantieni solo ed Escludi nelle informazioni sono esempi di azioni che possono filtrare i dati in modo implicito (in alcuni casi questi comandi vengono rimossi quando appare una previsione). Ad esempio, se disponi di una serie temporale di vendite per ogni trimestre dal 2008 fino al 2012 ed escludi il valore Vendite del secondo trimestre del 2010, otterrai una previsione nulla perché la serie temporale è irregolare. Se, invece, escludi il primo trimestre del 2008, la serie temporale risulterà più breve mantenendo la sua regolarità. In questo caso, è possibile ottenere una previsione valida.