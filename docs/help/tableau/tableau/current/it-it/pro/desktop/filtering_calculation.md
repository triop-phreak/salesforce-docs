---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f7f33bcfee66eb481c75469870e10ace4ce5085e78b01d520b3343ae8f1e9a61
title: Creare filtri di affettatura
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/filtering_calculation.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/filtering_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83f703f5e86558c9e3ac9b669be3a77fd36d9f4ebd7ae3d7de93448b18abb78d
description: Create slicing filters for multidimensional data sources in Tableau.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare filtri di affettatura

I filtri di sezionamento, noti anche come filtri di calcolo o sezionatori, sono filtri di dimensione che si comportano in modo diverso per le origini dati multidimensionali rispetto alle origini dati relazionali.

In Tableau, le origini dati multidimensionali sono supportate solo in Windows.

Un filtro di sezionamento esiste quando:

- La dimensione inserita nello spazio Filtri non è utilizzata su nessun altro spazio della vista.
- Il filtro è definito per includere valori multipli. Ad esempio:
    
    ![Finestra di dialogo Filtro di calcolo con la scheda Generale selezionata e le categorie relative a mobili e forniture per ufficio selezionate nell’elenco delle categorie.](/tableau/current/it-it/pro/desktop/it-it/Img/caclfilter_1.png)

Per le origini dati relazionali, il filtro di sezionamento non ha nulla di rilevante. Tableau ricalcola i valori per ogni misurazione nella vista utilizzando le aggregazioni configurate.

Ma poiché le origini dati multidimensionali contengono dati aggregati nell’origine dati, non è possibile definire alcuna aggregazione per la "sezione" che il filtro di dimensione taglia attraverso i valori di misurazioni individuali. Tableau quindi calcola automaticamente una somma. Poiché sono definiti valori multipli, il risultato è la somma di un gruppo di somme.

Prendi in considerazione, ad esempio, la vista seguente, che mostra il profitto per regione e stato.

![Grafico a barre che mostra il profitto per stato e regione.](/tableau/current/it-it/pro/desktop/it-it/Img/hve_calcfilter1.png)

Un filtro di sezionamento che include i membri Q3 e Q4 della dimensione Trimestre viene quindi applicato ai dati.

![Menu di filtro per un foglio di calcolo che visualizza le opzioni “Generale”, “Condizione”, “Primi”, “Tutti”, “0”, “1”, “Trim1”, “Trim2”, “Trim3” e “Trim4”.](/tableau/current/it-it/pro/desktop/it-it/Img/hve_calcfilter2.png)

Nella vista risultante, il profitto per l’Oregon nella regione Ovest è 2.567. Questo numero è stato calcolato sommando i valori di dati per Trim3 e Trim4.

![Grafico a barre che mostra il profitto per stato, in cui il profitto più elevato è stato registrato in Oregon nella regione Ovest.](/tableau/current/it-it/pro/desktop/it-it/Img/hve_calcfilter3.png)

Il simbolo della somma (Σ) visualizzato nello spazio Filtri nella vista precedente indica che si tratta di un filtro di sezionamento. Se l’aggregazione originale per un campo non è di tipo aggiuntivo (ad esempio, Conteggio valori univoci) i valori visualizzati dopo l’applicazione di un filtro di sezionamento potrebbero essere inattesi.