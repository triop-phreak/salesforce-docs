---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c116d7284ff6e78ecbd23d2516bbf90979792907e190502ab0579a02c1baeff4
title: Creare filtri per la data relativa
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/qs_relative_dates.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/qs_relative_dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a78ee2a34239498b8d096b560557efdaeaa50d94f4e1f2f59aca63458e8bea8
description: Create relative date filters that dynamically show recent time periods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Creare filtri per la data relativa

I filtri date relative vengono aggiornati dinamicamente per visualizzare un periodo di tempo relativo all’apertura della vista, ad esempio la settimana corrente, l’anno fino alla data corrente o gli ultimi 10 giorni. I filtri date relative semplificano la creazione di viste che mostrano sempre i dati più recenti.

### Fase 1: trascinare un campo data nello spazio Filtro

Trascina un campo data dal riquadro Dati nello spazio Filtri. Nella finestra di dialogo Campo filtro, seleziona Data relativa, quindi seleziona Avanti.

![Finestra di dialogo Campo filtro con opzioni per filtrare in base alla data relativa o all’intervallo di date.](/tableau/current/it-it/public/desktop/it-it/Img/qs_relative_dates1.png)

### Fase 2: selezionare un’unità di tempo

Nella finestra di dialogo Filtro, seleziona Date relative e seleziona l’unità di tempo per il filtro. Ad esempio, per mostrare solo le ultime tre settimane, seleziona Settimane.

![Finestra di dialogo con opzioni per filtrare le date. È possibile filtrare per date specifiche o date relative, ad esempio questa settimana, scorsa settimana o prossima settimana.](/tableau/current/it-it/public/desktop/it-it/Img/qs_relative_dates2.png)

### Fase 3: definire il periodo di date

Utilizza le opzioni nella parte inferiore della finestra di dialogo Filtro per specificare il periodo di date da includere nella vista. Ad esempio, per visualizzare le ultime tre settimane, seleziona Ultimo e quindi immetti il numero 3.

![Menu a discesa con opzioni per filtrare in base alle date relative, tra cui precedente, imminente o settimana corrente.](/tableau/current/it-it/public/desktop/it-it/Img/qs_relative_dates3.png)

Lo specifico intervallo di tempo selezionato viene visualizzato nell’angolo superiore destro della finestra di dialogo Filtro.

![Visualizzazione filtrata in base alle date relative comprese tra il 26 aprile 2015 e il 2 maggio 2015.](/tableau/current/it-it/public/desktop/it-it/Img/qs_relative_dates4.png)

**Nota:** i periodi di date "Ultimo" includono l’unità di tempo corrente completa, anche se alcune date non sono ancora trascorse. Ad esempio, se selezioni l’ultimo mese e la data corrente è il 7 gennaio, Tableau mostrerà le date dall’1 gennaio al 31 gennaio.

### Fase 4: guardare l’aggiornamento della vista

La vista verrà aggiornata in modo da mostrare sempre l’intervallo di date relative scelto.

![Grafico a linee che mostra l’andamento dei profitti in base alla data dell’ordine.](/tableau/current/it-it/public/desktop/it-it/Img/qs_relative_dates5.png)

Una volta creati, puoi visualizzare i filtri date relative nella vista come schede. Consulta [Visualizzare i filtri interattivi nella vista](https://help.tableau.com/current/public/desktop/it-it/filtering.htm#ShowFilter). Per confermare l’intervallo di date specifico, gli utenti possono fare selezionare il menu nella scheda filtro:

![Visualizzazione filtrata in base alle date relative comprese tra il 1 gennaio 2018 e il 31 dicembre 2020.](/tableau/current/it-it/public/desktop/it-it/Img/qs_relative_dates6.png)